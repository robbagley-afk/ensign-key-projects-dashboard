'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');
const { DatabaseSync } = require('node:sqlite');

const { TOOLS, executeTool, handleRequest } = require('./index');
const store = require('./readonly-store');

function createFixtureDb(dir) {
  const dbPath = path.join(dir, 'fixture.sqlite');
  const db = new DatabaseSync(dbPath);
  db.exec('CREATE TABLE projects (id TEXT PRIMARY KEY, body TEXT NOT NULL, updated_at TEXT NOT NULL, seq INTEGER)');
  const rows = [
    {
      id: 'proj-alpha',
      title: 'Alpha Portal Refresh',
      description: 'Refresh employer intake flow',
      owner: 'Rob Bagley',
      teamLeader: 'Karla Groom',
      delegatedLead: 'Rodrigo Moll (Victor Mendoza)',
      assisting: 'Gregory Fox',
      quadrant: 'Q2',
      ownerQuadrant: 'Q3',
      delegatedQuadrant: 'Q1',
      assistingQuadrant: 'Q2',
      status: 'In Progress',
      progress: 65,
      pillar: 'Capable',
      department: 'Career Services',
      dueDate: '2026-12-20',
      inMikesReport: true,
      isRemoved: false,
      attachments: [{ name: 'Design Spec', url: 'https://example.invalid/spec', type: 'doc' }]
    },
    {
      id: 'proj-beta',
      title: 'Beta Employer Outreach',
      description: 'Q1 employer workshop series',
      owner: 'Rob Bagley',
      delegatedOwner: 'Gregory Fox',
      quadrant: 'Q1',
      ownerQuadrant: 'Q1',
      delegatedQuadrant: 'Q1',
      status: 'Blocked',
      progress: 30,
      pillar: 'Community',
      department: 'Employer Relations',
      dueDate: '2026-12-15',
      inMikesReport: true,
      isRemoved: false
    },
    {
      id: 'proj-gamma',
      title: 'Gamma Archived Idea',
      description: 'Removed item',
      owner: 'Rob Bagley',
      quadrant: 'Q4',
      status: 'Completed',
      progress: 100,
      pillar: 'Trusted',
      department: 'Operations',
      inMikesReport: true,
      isRemoved: true
    }
  ];
  const stmt = db.prepare('INSERT INTO projects (id, body, updated_at, seq) VALUES (?, ?, ?, ?)');
  rows.forEach((r, idx) => stmt.run(r.id, JSON.stringify(r), `2026-12-08T10:0${idx}:00.000Z`, rows.length - idx));
  db.close();

  const reportingPath = path.join(dir, 'reporting.json');
  fs.writeFileSync(
    reportingPath,
    JSON.stringify([{ manager: 'Rob Bagley', report: 'Rodrigo Moll (Victor Mendoza)' }]),
    'utf8'
  );
  return { dbPath, reportingPath };
}

test('tools/list exposes only read-only tools and zero mutation tools', () => {
  const resp = handleRequest({ jsonrpc: '2.0', id: 1, method: 'tools/list' });
  const names = resp.result.tools.map(t => t.name);
  assert.equal(names.length, 7);
  for (const forbidden of ['create_key_project', 'update_key_project', 'add_card_attachment', 'delete_key_project']) {
    assert.ok(!names.includes(forbidden), `Forbidden mutation tool exposed: ${forbidden}`);
  }
});

test('mutation tool calls fail closed and SQLite connection rejects writes', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kp-ro-mut-'));
  try {
    const { dbPath } = createFixtureDb(tmp);
    const env = { ...process.env, KEY_PROJECTS_DB: dbPath };
    for (const bad of ['create_key_project', 'update_key_project', 'add_card_attachment']) {
      const res = executeTool(bad, { title: 'Injected' }, env);
      assert.equal(res.isError, true);
      assert.match(res.content[0].text, /not available|prohibited/i);
    }
    const db = store.openReadOnlyDb(dbPath);
    try {
      assert.throws(() => {
        db.exec("INSERT INTO projects VALUES ('x','{}','2026-12-08',99)");
      });
    } finally {
      db.close();
    }
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('role hierarchy, per-person quadrants, search, and Mike report parity', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kp-ro-parity-'));
  const origReporting = process.env.KEY_PROJECTS_REPORTING_FILE;
  try {
    const { dbPath, reportingPath } = createFixtureDb(tmp);
    process.env.KEY_PROJECTS_REPORTING_FILE = reportingPath;
    const env = { ...process.env, KEY_PROJECTS_DB: dbPath, KEY_PROJECTS_REPORTING_FILE: reportingPath };

    // Manager role with reporting lines
    const mgr = JSON.parse(executeTool('list_key_projects', { user: 'rob', role: 'manager' }, env).content[0].text);
    assert.equal(mgr.count, 2);
    assert.equal(mgr.reportingLinesAvailable, true);

    // Team Leader role
    const tl = JSON.parse(executeTool('list_key_projects', { user: 'karla', role: 'teamLeader' }, env).content[0].text);
    assert.equal(tl.count, 1);
    assert.equal(tl.projects[0].id, 'proj-alpha');

    // Task Owner role + effective quadrant (delegatedQuadrant = Q1 for rodrigo, ownerQuadrant = Q3 for rob)
    const rodQ = JSON.parse(executeTool('get_user_quadrants', { user: 'rodrigo', role: 'taskOwner' }, env).content[0].text);
    assert.equal(rodQ.counts.Q1, 1);
    assert.equal(rodQ.quadrants.Q1[0].id, 'proj-alpha');

    const robQ = JSON.parse(executeTool('get_user_quadrants', { user: 'rob', role: 'manager' }, env).content[0].text);
    assert.equal(robQ.counts.Q3, 1); // proj-alpha ownerQuadrant is Q3
    assert.equal(robQ.counts.Q1, 1); // proj-beta ownerQuadrant is Q1

    // Assisting role
    const asst = JSON.parse(executeTool('get_role_summary', { user: 'greg' }, env).content[0].text);
    assert.equal(asst.counts.assisting, 1);
    assert.equal(asst.counts.taskOwner, 1);

    // Search excludes removed by default
    const srch = JSON.parse(executeTool('search_key_projects', { query: 'gamma' }, env).content[0].text);
    assert.equal(srch.count, 0);

    // Mike's 1:1 report (JSON & Markdown)
    const mikesJson = JSON.parse(executeTool('get_mikes_1on1_report', { scope: 'mikes', format: 'json' }, env).content[0].text);
    assert.equal(mikesJson.totalCount, 2);
    assert.equal(mikesJson.counts.Q1, 1);
    assert.equal(mikesJson.counts.Q2, 1);

    const mikesMd = executeTool('get_mikes_1on1_report', { scope: 'mikes', format: 'markdown' }, env).content[0].text;
    assert.match(mikesMd, /Alpha Portal Refresh/);
    assert.match(mikesMd, /Beta Employer Outreach/);
    assert.doesNotMatch(mikesMd, /Gamma Archived Idea/);
  } finally {
    if (origReporting === undefined) delete process.env.KEY_PROJECTS_REPORTING_FILE;
    else process.env.KEY_PROJECTS_REPORTING_FILE = origReporting;
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('authorization boundary and scoped person enforcement fail closed', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kp-ro-auth-'));
  try {
    const { dbPath } = createFixtureDb(tmp);

    // Wrong OS user denied
    const deniedOs = executeTool(
      'list_key_projects',
      {},
      { ...process.env, KEY_PROJECTS_DB: dbPath, KEY_PROJECTS_MCP_ALLOWED_OS_USER: 'someone_else' }
    );
    assert.equal(deniedOs.isError, true);
    assert.match(deniedOs.content[0].text, /Authorization denied/);

    // Scoped person cannot query all, another user, or Mike's department report
    const scopedEnv = { ...process.env, KEY_PROJECTS_DB: dbPath, KEY_PROJECTS_MCP_SCOPED_PERSON: 'greg' };
    assert.equal(executeTool('list_key_projects', { user: 'all' }, scopedEnv).isError, true);
    assert.equal(executeTool('list_key_projects', { user: 'karla' }, scopedEnv).isError, true);
    assert.equal(executeTool('get_mikes_1on1_report', { scope: 'mikes' }, scopedEnv).isError, true);
    const okSelf = executeTool('list_key_projects', { user: 'greg' }, scopedEnv);
    assert.equal(okSelf.isError, undefined);
    assert.equal(JSON.parse(okSelf.content[0].text).count, 2);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('missing database and missing schema fail closed without falling back to projects.json', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kp-ro-missing-'));
  try {
    const missing = executeTool('list_key_projects', {}, { ...process.env, KEY_PROJECTS_DB: path.join(tmp, 'nope.sqlite') });
    assert.equal(missing.isError, true);
    assert.match(missing.content[0].text, /not found/i);

    const emptyDbPath = path.join(tmp, 'empty.sqlite');
    const db = new DatabaseSync(emptyDbPath);
    db.exec('CREATE TABLE other (x INTEGER)');
    db.close();
    const badSchema = executeTool('list_key_projects', {}, { ...process.env, KEY_PROJECTS_DB: emptyDbPath });
    assert.equal(badSchema.isError, true);
    assert.match(badSchema.content[0].text, /missing required 'projects' table/i);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('stdio JSON-RPC 2.0 end-to-end protocol check', async () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kp-ro-stdio-'));
  try {
    const { dbPath } = createFixtureDb(tmp);
    const child = spawn(process.execPath, [path.join(__dirname, 'index.js')], {
      env: { ...process.env, KEY_PROJECTS_DB: dbPath },
      stdio: ['pipe', 'pipe', 'pipe']
    });
    const responses = [];
    let stderr = '';
    child.stderr.on('data', chunk => { stderr += chunk.toString(); });
    child.stdout.on('data', chunk => {
      for (const line of chunk.toString().split('\n')) {
        if (line.trim()) responses.push(JSON.parse(line));
      }
    });

    const requests = [
      { jsonrpc: '2.0', id: 1, method: 'initialize', params: {} },
      { jsonrpc: '2.0', id: 2, method: 'ping' },
      { jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'get_data_health', arguments: {} } },
      { jsonrpc: '2.0', id: 4, method: 'tools/call', params: { name: 'create_key_project', arguments: { title: 'No' } } }
    ];
    for (const r of requests) child.stdin.write(JSON.stringify(r) + '\n');
    child.stdin.end();

    await new Promise(resolve => child.on('close', resolve));
    assert.equal(stderr, '');
    assert.equal(responses.length, 4);
    assert.equal(responses[0].result.serverInfo.name, 'ensign-key-projects-readonly');
    assert.deepEqual(responses[1].result, {});
    const health = JSON.parse(responses[2].result.content[0].text);
    assert.equal(health.ok, true);
    assert.equal(health.totalProjects, 3);
    assert.equal(health.activeProjects, 2);
    assert.equal(responses[3].result.isError, true);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
