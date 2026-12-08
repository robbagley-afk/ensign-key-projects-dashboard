'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');
const { DatabaseSync } = require('node:sqlite');

const { executeTool, handleRequest } = require('./index');
const store = require('./readonly-store');

function createFixtureDb(dir) {
  const dbPath = path.join(dir, 'fixture.sqlite');
  const db = new DatabaseSync(dbPath);
  db.exec('CREATE TABLE projects (id TEXT PRIMARY KEY, body TEXT NOT NULL, updated_at TEXT NOT NULL, seq INTEGER)');

  const rows = [
    {
      id: 'proj-leader-split',
      title: 'Leader Split Quadrant Card',
      description: 'Manager Q3 vs Team Leader Q2 vs Task Owner Q1 vs Assisting Q4',
      owner: 'Rob Bagley',
      teamLeader: 'Karla Groom',
      delegatedLead: 'Rodrigo Moll (Victor Mendoza)',
      assisting: 'Gregory Fox',
      quadrant: 'Q3',
      ownerQuadrant: 'Q3',
      teamLeaderQuadrant: 'Q2',
      delegatedQuadrant: 'Q1',
      assistingQuadrant: 'Q4',
      status: 'In Progress',
      progress: 65,
      pillar: 'Capable',
      department: 'Career Services',
      dueDate: '2026-12-20',
      inMikesReport: true,
      isRemoved: false,
      attachments: [{ name: 'Design Spec', url: 'https://example.invalid/spec', type: 'doc' }],
      _ts: '2026-12-08T10:01:00.000Z'
    },
    {
      id: 'proj-quad-all-roles',
      title: 'Single Person Four Distinct Quadrants',
      description: 'Same person holds manager, leader, taskOwner, and assisting roles with distinct quadrants',
      owner: 'Gregory Fox',
      teamLeader: 'Greg Fox',
      delegatedLead: 'Gregory Fox',
      assisting: 'Greg Fox',
      quadrant: 'Q3',
      ownerQuadrant: 'Q3',
      teamLeaderQuadrant: 'Q2',
      delegatedQuadrant: 'Q1',
      assistingQuadrant: 'Q4',
      status: 'On Track',
      progress: 50,
      pillar: 'Community',
      department: 'Employer Relations',
      dueDate: '2026-12-22',
      inMikesReport: true,
      isRemoved: false,
      _ts: '2026-12-08T10:02:00.000Z'
    },
    {
      id: 'proj-employer-keyword-trap',
      title: 'Employer PeopleGrove Keyword Trap',
      description: 'Mentions employer and greg fox in text only, owned by someone else',
      owner: 'Kurt Jones',
      delegatedOwner: 'Kurt Jones',
      quadrant: 'Q1',
      ownerQuadrant: 'Q1',
      status: 'Blocked',
      progress: 20,
      pillar: 'Community',
      department: 'Employer Relations',
      dueDate: '2026-12-15',
      inMikesReport: true,
      isRemoved: false,
      _ts: '2026-12-08T10:03:00.000Z'
    },
    {
      id: 'proj-direct-report-only',
      title: 'Direct Report Only Card',
      description: 'Assigned only to direct report Joseph, not directly to manager',
      owner: 'Joseph Bonilla Abarca',
      delegatedLead: 'Joseph Bonilla Abarca',
      quadrant: 'Q2',
      ownerQuadrant: 'Q2',
      status: 'In Progress',
      progress: 40,
      pillar: 'Trusted',
      department: 'Alumni',
      dueDate: '2026-12-28',
      inMikesReport: false,
      isRemoved: false,
      _ts: '2026-12-08T10:04:00.000Z'
    },
    {
      id: 'proj-unassigned-newest',
      title: 'Unassigned Secret Newer Card',
      description: 'No owner assigned, carries newest timestamp to test freshness leak prevention',
      owner: '',
      quadrant: 'Q4',
      status: 'Backlog',
      progress: 0,
      pillar: 'Trusted',
      department: 'Operations',
      inMikesReport: false,
      isRemoved: false,
      _ts: '2026-12-08T11:59:59.000Z'
    },
    {
      id: 'proj-removed-archived',
      title: 'Archived Removed Card',
      description: 'Removed item',
      owner: 'Rob Bagley',
      quadrant: 'Q4',
      status: 'Completed',
      progress: 100,
      pillar: 'Trusted',
      department: 'Operations',
      inMikesReport: true,
      isRemoved: true,
      _ts: '2026-12-08T10:00:00.000Z'
    }
  ];

  const stmt = db.prepare('INSERT INTO projects (id, body, updated_at, seq) VALUES (?, ?, ?, ?)');
  rows.forEach((r, idx) => {
    const { _ts, ...body } = r;
    stmt.run(r.id, JSON.stringify(body), _ts, rows.length - idx);
  });
  db.close();

  const reportingPath = path.join(dir, 'reporting.json');
  fs.writeFileSync(
    reportingPath,
    JSON.stringify([
      { manager: 'Rob Bagley', report: 'Rodrigo Moll (Victor Mendoza)' },
      { manager: 'Gregory Fox', report: 'Joseph Bonilla Abarca' }
    ]),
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

test('teamLeaderQuadrant and all four roles resolve distinct quadrants accurately', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kp-ro-roles-'));
  const origReporting = process.env.KEY_PROJECTS_REPORTING_FILE;
  try {
    const { dbPath, reportingPath } = createFixtureDb(tmp);
    process.env.KEY_PROJECTS_REPORTING_FILE = reportingPath;
    const env = { ...process.env, KEY_PROJECTS_DB: dbPath, KEY_PROJECTS_REPORTING_FILE: reportingPath };

    // Manager Q3 vs Team Leader Q2 on proj-leader-split
    const karlaLeader = JSON.parse(executeTool('list_key_projects', { user: 'karla', role: 'teamLeader' }, env).content[0].text);
    assert.equal(karlaLeader.count, 1);
    assert.equal(karlaLeader.projects[0].id, 'proj-leader-split');
    assert.equal(karlaLeader.projects[0].effectiveQuadrant, 'Q2');

    const karlaAll = JSON.parse(executeTool('get_user_quadrants', { user: 'karla' }, env).content[0].text);
    assert.equal(karlaAll.counts.Q2, 1);
    assert.equal(karlaAll.counts.Q3, 0);

    const robMgr = JSON.parse(executeTool('list_key_projects', { user: 'rob', role: 'manager', quadrant: 'Q3' }, env).content[0].text);
    assert.equal(robMgr.count, 1);
    assert.equal(robMgr.projects[0].id, 'proj-leader-split');
    assert.equal(robMgr.projects[0].effectiveQuadrant, 'Q3');

    // Alias matching: 'victor mendoza' resolves to Rodrigo Moll (Victor Mendoza) -> taskOwner Q1
    const victorQ = JSON.parse(executeTool('get_user_quadrants', { user: 'victor mendoza', role: 'taskOwner' }, env).content[0].text);
    assert.equal(victorQ.counts.Q1, 1);
    assert.equal(victorQ.quadrants.Q1[0].id, 'proj-leader-split');

    // Single person holding all 4 roles on proj-quad-all-roles with 4 distinct quadrants:
    // manager=Q3, teamLeader=Q2, taskOwner=Q1, assisting=Q4
    for (const [role, expectedQ] of [['manager', 'Q3'], ['teamLeader', 'Q2'], ['taskOwner', 'Q1'], ['assisting', 'Q4']]) {
      const listed = JSON.parse(executeTool('list_key_projects', { user: 'greg fox', role, quadrant: expectedQ }, env).content[0].text);
      const card = listed.projects.find(p => p.id === 'proj-quad-all-roles');
      assert.ok(card, `Expected proj-quad-all-roles for role=${role} quadrant=${expectedQ}`);
      assert.equal(card.effectiveQuadrant, expectedQ);

      const uq = JSON.parse(executeTool('get_user_quadrants', { user: 'greg', role }, env).content[0].text);
      const qCard = uq.quadrants[expectedQ].find(p => p.id === 'proj-quad-all-roles');
      assert.ok(qCard, `Expected proj-quad-all-roles in get_user_quadrants[${expectedQ}] for role=${role}`);

      const detail = JSON.parse(executeTool('get_project_status', { id: 'proj-quad-all-roles', user: 'greg', role }, env).content[0].text);
      assert.equal(detail.effectiveQuadrant, expectedQ);
    }

    // get_role_summary assigns distinct role-specific effectiveQuadrant per bucket
    const summary = JSON.parse(executeTool('get_role_summary', { user: 'greg' }, env).content[0].text);
    assert.equal(summary.byRole.manager.find(p => p.id === 'proj-quad-all-roles').effectiveQuadrant, 'Q3');
    assert.equal(summary.byRole.teamLeader.find(p => p.id === 'proj-quad-all-roles').effectiveQuadrant, 'Q2');
    assert.equal(summary.byRole.taskOwner.find(p => p.id === 'proj-quad-all-roles').effectiveQuadrant, 'Q1');
    assert.equal(summary.byRole.assisting.find(p => p.id === 'proj-quad-all-roles').effectiveQuadrant, 'Q4');
  } finally {
    if (origReporting === undefined) delete process.env.KEY_PROJECTS_REPORTING_FILE;
    else process.env.KEY_PROJECTS_REPORTING_FILE = origReporting;
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('unscoped authorized local use preserves team-wide views, direct-report manager role, and Mike briefing', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kp-ro-unscoped-'));
  const origReporting = process.env.KEY_PROJECTS_REPORTING_FILE;
  try {
    const { dbPath, reportingPath } = createFixtureDb(tmp);
    process.env.KEY_PROJECTS_REPORTING_FILE = reportingPath;
    const env = { ...process.env, KEY_PROJECTS_DB: dbPath, KEY_PROJECTS_REPORTING_FILE: reportingPath };

    const health = JSON.parse(executeTool('get_data_health', {}, env).content[0].text);
    assert.equal(health.totalProjects, 6);
    assert.equal(health.activeProjects, 5);
    assert.equal(health.latestUpdatedAt, '2026-12-08T11:59:59.000Z');
    assert.equal(health.reportingLinesAvailable, true);

    // Unscoped manager role includes direct report Joseph's card for Gregory Fox
    const gregMgr = JSON.parse(executeTool('list_key_projects', { user: 'greg', role: 'manager' }, env).content[0].text);
    assert.ok(gregMgr.projects.some(p => p.id === 'proj-direct-report-only'));

    // Mike's 1:1 report works unscoped and excludes removed
    const mikesJson = JSON.parse(executeTool('get_mikes_1on1_report', { scope: 'mikes', format: 'json' }, env).content[0].text);
    assert.equal(mikesJson.totalCount, 3);
    const mikesMd = executeTool('get_mikes_1on1_report', { scope: 'mikes', format: 'markdown' }, env).content[0].text;
    assert.doesNotMatch(mikesMd, /Archived Removed Card/);
  } finally {
    if (origReporting === undefined) delete process.env.KEY_PROJECTS_REPORTING_FILE;
    else process.env.KEY_PROJECTS_REPORTING_FILE = origReporting;
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('scoped person enforces exact canonical assignment membership with zero leaks across all tools', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kp-ro-scoped-'));
  const origReporting = process.env.KEY_PROJECTS_REPORTING_FILE;
  try {
    const { dbPath, reportingPath } = createFixtureDb(tmp);
    process.env.KEY_PROJECTS_REPORTING_FILE = reportingPath;

    // Wrong OS user denied
    const deniedOs = executeTool(
      'list_key_projects',
      {},
      { ...process.env, KEY_PROJECTS_DB: dbPath, KEY_PROJECTS_MCP_ALLOWED_OS_USER: 'someone_else' }
    );
    assert.equal(deniedOs.isError, true);
    assert.match(deniedOs.content[0].text, /Authorization denied/);

    // Scoped to 'greg fox' alias -> canonical Gregory Fox.
    // Exact canonical assignments are ONLY proj-leader-split (assisting) and proj-quad-all-roles (all 4 roles).
    // Must NOT leak: proj-employer-keyword-trap (keyword heuristic), proj-direct-report-only (reporting line),
    // proj-unassigned-newest (unassigned + newer timestamp), proj-removed-archived.
    const scopedEnv = {
      ...process.env,
      KEY_PROJECTS_DB: dbPath,
      KEY_PROJECTS_REPORTING_FILE: reportingPath,
      KEY_PROJECTS_MCP_SCOPED_PERSON: 'greg fox'
    };

    // 1. list_key_projects: denies 'all' and other users; allows alias 'greg' or omitted user with exact 2 cards
    assert.equal(executeTool('list_key_projects', { user: 'all' }, scopedEnv).isError, true);
    assert.equal(executeTool('list_key_projects', { user: 'karla' }, scopedEnv).isError, true);

    const listed = JSON.parse(executeTool('list_key_projects', { user: 'greg' }, scopedEnv).content[0].text);
    assert.deepEqual(listed.projects.map(p => p.id).sort(), ['proj-leader-split', 'proj-quad-all-roles']);
    assert.equal(listed.reportingLinesAvailable, false);

    // Even with role='manager', direct-report card proj-direct-report-only MUST NOT appear
    const listedMgr = JSON.parse(executeTool('list_key_projects', { user: 'Gregory Fox', role: 'manager' }, scopedEnv).content[0].text);
    assert.deepEqual(listedMgr.projects.map(p => p.id), ['proj-quad-all-roles']);

    // 2. search_key_projects: keyword trap, direct-report, and unassigned cards never appear
    for (const q of ['PeopleGrove', 'Joseph', 'Secret', 'Unassigned', 'Archived']) {
      const srch = JSON.parse(executeTool('search_key_projects', { query: q }, scopedEnv).content[0].text);
      assert.equal(srch.count, 0, `Out-of-scope leak on search query=${q}`);
    }
    const okSrch = JSON.parse(executeTool('search_key_projects', { query: 'Distinct' }, scopedEnv).content[0].text);
    assert.equal(okSrch.count, 1);
    assert.equal(okSrch.projects[0].id, 'proj-quad-all-roles');

    // 3. get_project_status: out-of-scope IDs and queries fail closed
    for (const outId of ['proj-employer-keyword-trap', 'proj-direct-report-only', 'proj-unassigned-newest']) {
      const res = executeTool('get_project_status', { id: outId }, scopedEnv);
      assert.equal(res.isError, true, `Out-of-scope leak on get_project_status id=${outId}`);
    }
    const okDetail = JSON.parse(executeTool('get_project_status', { id: 'proj-leader-split' }, scopedEnv).content[0].text);
    assert.equal(okDetail.id, 'proj-leader-split');

    // 4. get_user_quadrants: only scoped person's 2 cards, no keyword trap
    assert.equal(executeTool('get_user_quadrants', { user: 'karla' }, scopedEnv).isError, true);
    const uq = JSON.parse(executeTool('get_user_quadrants', { user: 'greg' }, scopedEnv).content[0].text);
    assert.equal(uq.totalCount, 2);
    assert.equal(uq.counts.Q1, 1); // proj-quad-all-roles (taskOwner priority -> Q1)
    assert.equal(uq.counts.Q4, 1); // proj-leader-split (assistingQuadrant -> Q4)

    // 5. get_role_summary: no direct-report expansion
    assert.equal(executeTool('get_role_summary', { user: 'rob' }, scopedEnv).isError, true);
    const rs = JSON.parse(executeTool('get_role_summary', { user: 'greg' }, scopedEnv).content[0].text);
    assert.equal(rs.reportingLinesAvailable, false);
    assert.equal(rs.counts.manager, 1);
    assert.equal(rs.counts.teamLeader, 1);
    assert.equal(rs.counts.taskOwner, 1);
    assert.equal(rs.counts.assisting, 2);

    // 6. get_mikes_1on1_report: denied in scoped mode
    assert.equal(executeTool('get_mikes_1on1_report', { scope: 'mikes' }, scopedEnv).isError, true);
    assert.equal(executeTool('get_mikes_1on1_report', { scope: 'all' }, scopedEnv).isError, true);

    // 7. get_data_health: scoped counts AND scoped freshness (must NOT leak 11:59:59Z from unassigned card)
    const health = JSON.parse(executeTool('get_data_health', {}, scopedEnv).content[0].text);
    assert.equal(health.totalProjects, 2);
    assert.equal(health.activeProjects, 2);
    assert.equal(health.mikesReportProjects, 2);
    assert.equal(health.latestUpdatedAt, '2026-12-08T10:02:00.000Z');
    assert.equal(health.reportingLinesAvailable, false);
  } finally {
    if (origReporting === undefined) delete process.env.KEY_PROJECTS_REPORTING_FILE;
    else process.env.KEY_PROJECTS_REPORTING_FILE = origReporting;
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});

test('invalid scopes and corrupt records return no data or record identifiers', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kp-ro-scope-errors-'));
  try {
    const { dbPath } = createFixtureDb(tmp);
    const env = { ...process.env, KEY_PROJECTS_DB: dbPath };
    for (const value of ['all', ' ALL ', '']) {
      const result = executeTool('get_data_health', {}, { ...env, KEY_PROJECTS_MCP_SCOPED_PERSON: value });
      assert.equal(result.isError, true);
      assert.match(result.content[0].text, /Invalid person scope/);
    }
    const db = new DatabaseSync(dbPath);
    db.prepare('INSERT INTO projects VALUES (?, ?, ?, ?)').run('hidden-fixture-id', '{', '2026-12-09', 1);
    db.close();
    const result = executeTool('get_data_health', {}, { ...env, KEY_PROJECTS_MCP_SCOPED_PERSON: 'greg' });
    assert.equal(result.isError, true);
    assert.match(result.content[0].text, /project data is unreadable/);
    assert.doesNotMatch(result.content[0].text, /hidden-fixture-id/);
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
    assert.equal(health.totalProjects, 6);
    assert.equal(health.activeProjects, 5);
    assert.equal(responses[3].result.isError, true);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
});
