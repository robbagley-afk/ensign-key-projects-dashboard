'use strict';

/**
 * Truly read-only SQLite data layer & authorization boundary for the
 * Ensign Key Projects Read-Only MCP Server.
 *
 * - Opens SQLite with { readOnly: true } and PRAGMA query_only = ON.
 * - Fails closed when the database file or projects table is missing;
 *   NEVER falls back to stale repo data/projects.json.
 * - Reuses canonical assignment-roles.js and server/team-reporting.js
 *   for exact parity with the live Studio dashboard API.
 * - Enforces an explicit local single-user authorization boundary and
 *   strict canonical assignment scoping when KEY_PROJECTS_MCP_SCOPED_PERSON is set.
 */

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');
const { matchesAssignment, peopleOnCard, personKey, labels: roleLabels } = require('../assignment-roles');
const { readTeamReporting } = require('../server/team-reporting');

const DEFAULT_DB_PATH = path.join(os.homedir(), 'Local-Infra', 'data', 'key-projects.sqlite');
const VALID_ROLES = new Set(['all', 'manager', 'teamLeader', 'taskOwner', 'assisting']);

function getAuthBoundary(env = process.env) {
  const allowedOsUser = (env.KEY_PROJECTS_MCP_ALLOWED_OS_USER || 'robbagley').trim();
  const currentOsUser = os.userInfo().username;
  const scopedPersonRaw = (env.KEY_PROJECTS_MCP_SCOPED_PERSON || '').trim();
  const scopedPerson = scopedPersonRaw ? personKey(scopedPersonRaw) : null;

  return {
    transport: 'stdio-local-only',
    allowedOsUser,
    currentOsUser,
    authorized: Boolean(allowedOsUser) && currentOsUser === allowedOsUser,
    scopedPerson: scopedPersonRaw || null,
    scopedPersonKey: scopedPerson
  };
}

function assertAuthorized(env = process.env) {
  const boundary = getAuthBoundary(env);
  if (env.KEY_PROJECTS_MCP_SCOPED_PERSON !== undefined &&
      (!boundary.scopedPersonKey || boundary.scopedPersonKey === 'all')) {
    throw new Error('Invalid person scope: configure one specific person or omit the setting.');
  }
  if (!boundary.authorized) {
    throw new Error(
      `Authorization denied: local OS user '${boundary.currentOsUser}' is not authorized (allowed: '${boundary.allowedOsUser}').`
    );
  }
  return boundary;
}

function enforcePersonScope(requestedUser, boundary) {
  if (!boundary.scopedPersonKey) return requestedUser;
  if (requestedUser === undefined || requestedUser === null || requestedUser === '') {
    return boundary.scopedPerson;
  }
  if (requestedUser === 'all') {
    throw new Error(
      `Scope denied: session is restricted to '${boundary.scopedPerson}' and cannot query 'all' users.`
    );
  }
  if (personKey(requestedUser) !== boundary.scopedPersonKey) {
    throw new Error(
      `Scope denied: session is restricted to '${boundary.scopedPerson}' and cannot query '${requestedUser}'.`
    );
  }
  return boundary.scopedPerson;
}

/**
 * Exact canonical assignment membership filter applied BEFORE any query,
 * search, detail, role, quadrant, or health view when scoped mode is active.
 * Never uses dashboard keyword, unassigned, or direct-report heuristics.
 */
function scopeProjectsForBoundary(projects, boundary) {
  if (!boundary.scopedPersonKey) return projects;
  return projects.filter(p => matchesAssignment(p, boundary.scopedPerson, 'all', []));
}

function resolveDbPath(env = process.env) {
  return env.KEY_PROJECTS_DB || DEFAULT_DB_PATH;
}

function openReadOnlyDb(dbPath) {
  if (!dbPath || !fs.existsSync(dbPath)) {
    throw new Error(`Authoritative SQLite database not found: ${dbPath}`);
  }
  let stat;
  try {
    stat = fs.statSync(dbPath);
  } catch (err) {
    throw new Error(`Authoritative SQLite database unreadable: ${err.code || 'EACCES'}`);
  }
  if (!stat.isFile()) {
    throw new Error(`Authoritative SQLite path is not a regular file: ${dbPath}`);
  }
  const db = new DatabaseSync(dbPath, { readOnly: true });
  db.exec('PRAGMA query_only = ON;');
  const tbl = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='projects'").get();
  if (!tbl) {
    db.close();
    throw new Error("Authoritative SQLite database is missing required 'projects' table.");
  }
  return db;
}

function computeLatestUpdatedAt(projects) {
  let latest = null;
  for (const p of projects) {
    if (p.updatedAt && (!latest || p.updatedAt > latest)) {
      latest = p.updatedAt;
    }
  }
  return latest;
}

function loadAuthoritativeProjects(env = process.env) {
  const boundary = assertAuthorized(env);
  const dbPath = resolveDbPath(env);
  const db = openReadOnlyDb(dbPath);
  try {
    const rows = db
      .prepare('SELECT id, body, updated_at FROM projects ORDER BY COALESCE(seq, 0) DESC, updated_at DESC')
      .all();
    const rawProjects = [];
    for (const r of rows) {
      let parsed;
      try {
        parsed = JSON.parse(r.body);
      } catch {
        throw new Error('Authoritative project data is unreadable.');
      }
      rawProjects.push({ ...parsed, updatedAt: r.updated_at });
    }
    const projects = scopeProjectsForBoundary(rawProjects, boundary);
    const latestUpdatedAt = computeLatestUpdatedAt(projects);
    return { dbPath, projects, latestUpdatedAt, boundary };
  } finally {
    db.close();
  }
}

function matchesUserView(project, userView) {
  if (!userView || userView === 'all') return true;
  const owner = (project.owner || '').toLowerCase();
  const delegated = (project.delegatedLead || project.delegatedOwner || '').toLowerCase();
  const assisting = (project.assisting || '').toLowerCase();
  const title = (project.title || '').toLowerCase();
  const desc = (project.description || '').toLowerCase();
  const id = (project.id || '').toLowerCase();

  switch (userView.toLowerCase()) {
    case 'rob':
      if (delegated.includes('rob')) return true;
      if (!delegated && (owner.includes('rob') || !owner)) return true;
      if (assisting.includes('rob')) return true;
      return false;
    case 'rodrigo':
      if (delegated.includes('rodrigo') || delegated.includes('moll') || delegated.includes('victor') || delegated.includes('mendoza')) return true;
      if (owner.includes('rodrigo') || owner.includes('moll') || owner.includes('victor') || owner.includes('mendoza')) return true;
      if (assisting.includes('rodrigo') || assisting.includes('moll') || assisting.includes('victor') || assisting.includes('mendoza')) return true;
      if (id.includes('ens101') || id.includes('appfix')) return true;
      return false;
    case 'greg':
      if (delegated.includes('greg') || delegated.includes('fox')) return true;
      if (owner.includes('greg') || owner.includes('fox')) return true;
      if (assisting.includes('greg') || assisting.includes('fox')) return true;
      if (id.includes('peoplegrove') || id.includes('employer') || title.includes('employer') || desc.includes('greg fox')) return true;
      return false;
    case 'karla':
      if (delegated.includes('karla') || delegated.includes('groom')) return true;
      if (owner.includes('karla') || owner.includes('groom')) return true;
      if (assisting.includes('karla') || assisting.includes('groom')) return true;
      if (id.includes('internship') || id.includes('car398') || title.includes('internship') || desc.includes('karla')) return true;
      return false;
    case 'kurt':
      if (delegated.includes('kurt') || delegated.includes('jones')) return true;
      if (owner.includes('kurt') || owner.includes('jones')) return true;
      if (assisting.includes('kurt') || assisting.includes('jones')) return true;
      if (id.includes('prison') || title.includes('prison') || desc.includes('prison') || desc.includes('kurt jones')) return true;
      return false;
    case 'joseph':
      if (delegated.includes('joseph') || delegated.includes('bonilla') || delegated.includes('abarca')) return true;
      if (owner.includes('joseph') || owner.includes('bonilla') || owner.includes('abarca')) return true;
      if (assisting.includes('joseph') || assisting.includes('bonilla') || assisting.includes('abarca')) return true;
      if (id.includes('alumni') || title.includes('alumni') || desc.includes('joseph')) return true;
      return false;
    case 'aqeel':
      return delegated.includes('aqeel') || owner.includes('aqeel') || assisting.includes('aqeel');
    case 'paula':
      return delegated.includes('paula') || owner.includes('paula') || assisting.includes('paula');
    default: {
      const q = userView.toLowerCase();
      return owner.includes(q) || delegated.includes(q) || assisting.includes(q);
    }
  }
}

/**
 * Resolve effective quadrant for a project given an optional person and role.
 * - Explicit role always resolves that role's quadrant field:
 *     manager    -> ownerQuadrant || quadrant || 'Q2'
 *     teamLeader -> teamLeaderQuadrant || ownerQuadrant || quadrant || 'Q2'
 *     taskOwner  -> delegatedQuadrant || 'Q1'
 *     assisting  -> assistingQuadrant || ownerQuadrant || quadrant || 'Q2'
 * - When role is 'all'/omitted and a person is provided, uses canonical
 *   personKey matching (supporting aliases) across taskOwner -> assisting ->
 *   teamLeader -> manager.
 */
function getEffectiveQuadrant(project, userView, role = '') {
  if (!project) return 'Q2';
  const baseOwnerQ = project.ownerQuadrant || project.quadrant;
  const normalizedRole = role && role !== 'all' ? role : '';

  if (normalizedRole === 'taskOwner') {
    return project.delegatedQuadrant || 'Q1';
  }
  if (normalizedRole === 'teamLeader') {
    return project.teamLeaderQuadrant || baseOwnerQ || 'Q2';
  }
  if (normalizedRole === 'assisting') {
    return project.assistingQuadrant || baseOwnerQ || 'Q2';
  }
  if (normalizedRole === 'manager') {
    return baseOwnerQ || 'Q2';
  }

  if (!userView || userView === 'all') {
    return baseOwnerQ || 'Q2';
  }

  if (matchesAssignment(project, userView, 'taskOwner', [])) {
    return project.delegatedQuadrant || 'Q1';
  }
  if (matchesAssignment(project, userView, 'assisting', [])) {
    return project.assistingQuadrant || baseOwnerQ || 'Q2';
  }
  if (matchesAssignment(project, userView, 'teamLeader', [])) {
    return project.teamLeaderQuadrant || baseOwnerQ || 'Q2';
  }
  if (matchesAssignment(project, userView, 'manager', [])) {
    return baseOwnerQ || 'Q3';
  }
  return baseOwnerQ || 'Q2';
}

function filterProjects(projects, params = {}, env = process.env) {
  const boundary = assertAuthorized(env);
  const scopedPool = scopeProjectsForBoundary(projects, boundary);
  const user = enforcePersonScope(params.user, boundary);
  const role = params.role || '';
  if (role && !VALID_ROLES.has(role)) {
    throw new Error(`Invalid role '${role}'. Allowed: ${[...VALID_ROLES].join(', ')}`);
  }

  // In scoped mode, direct-report heuristics never broaden authorization.
  const reporting = boundary.scopedPersonKey ? { available: false, lines: [] } : readTeamReporting();
  const reportingLines = role === 'manager' ? reporting.lines : [];

  let results = params.includeRemoved ? scopedPool.slice() : scopedPool.filter(p => !p.isRemoved);

  if (user && user !== 'all') {
    if (boundary.scopedPersonKey) {
      // Exact canonical assignment membership only in scoped mode.
      results = results.filter(p => matchesAssignment(p, user, role || 'all', []));
    } else {
      results = results.filter(p =>
        role
          ? matchesAssignment(p, user, role, reportingLines)
          : matchesUserView(p, user) || matchesAssignment(p, user)
      );
    }
  }
  if (params.quadrant && params.quadrant !== 'all') {
    const qUpper = String(params.quadrant).toUpperCase();
    results = results.filter(p => getEffectiveQuadrant(p, user, role).toUpperCase() === qUpper);
  }
  if (params.owner && params.owner !== 'all') {
    const o = String(params.owner).toLowerCase();
    results = results.filter(p =>
      (p.owner && p.owner.toLowerCase().includes(o)) ||
      (p.teamLeader && p.teamLeader.toLowerCase().includes(o)) ||
      (p.delegatedLead && p.delegatedLead.toLowerCase().includes(o)) ||
      (p.delegatedOwner && p.delegatedOwner.toLowerCase().includes(o)) ||
      (p.assisting && p.assisting.toLowerCase().includes(o))
    );
  }
  if (params.status && params.status !== 'all') {
    const sLower = String(params.status).toLowerCase();
    results = results.filter(p => {
      const pStatus = (p.status || '').toLowerCase();
      if (sLower === 'active and planning' || sLower === 'on track') {
        return pStatus === 'active and planning' || pStatus === 'on track';
      }
      return pStatus === sLower;
    });
  }
  if (params.pillar && params.pillar !== 'all') {
    results = results.filter(p => (p.pillar || '').toLowerCase() === String(params.pillar).toLowerCase());
  }
  if (params.department && params.department !== 'all') {
    results = results.filter(p => (p.department || '').toLowerCase() === String(params.department).toLowerCase());
  }
  if (params.mikesReportOnly) {
    results = results.filter(p => !!p.inMikesReport);
  }

  return {
    results: results.map(p => ({ ...p, effectiveQuadrant: getEffectiveQuadrant(p, user, role) })),
    reportingAvailable: reporting.available,
    boundary
  };
}

function searchProjects(projects, query, params = {}, env = process.env) {
  const q = String(query || '').trim().toLowerCase();
  if (!q) {
    throw new Error('search_key_projects requires a non-empty query string.');
  }
  const { results, reportingAvailable, boundary } = filterProjects(projects, params, env);
  const matched = results.filter(p => {
    const fields = [
      p.id,
      p.title,
      p.description,
      p.owner,
      p.teamLeader,
      p.delegatedLead,
      p.delegatedOwner,
      p.assisting,
      p.department,
      p.pillar,
      p.status
    ];
    return fields.some(f => typeof f === 'string' && f.toLowerCase().includes(q));
  });
  return { results: matched, reportingAvailable, boundary };
}

function buildUserQuadrants(projects, user, role = '', env = process.env) {
  if (!user || user === 'all') {
    throw new Error("get_user_quadrants requires a specific person in 'user'.");
  }
  const { results, reportingAvailable, boundary } = filterProjects(projects, { user, role }, env);
  const quadrants = { Q1: [], Q2: [], Q3: [], Q4: [] };
  for (const p of results) {
    const qKey = quadrants[p.effectiveQuadrant] ? p.effectiveQuadrant : 'Q2';
    quadrants[qKey].push(p);
  }
  return {
    user,
    role: role || 'all',
    reportingAvailable,
    totalCount: results.length,
    counts: {
      Q1: quadrants.Q1.length,
      Q2: quadrants.Q2.length,
      Q3: quadrants.Q3.length,
      Q4: quadrants.Q4.length
    },
    quadrants,
    boundary
  };
}

function buildRoleSummary(projects, user, env = process.env) {
  if (!user || user === 'all') {
    throw new Error("get_role_summary requires a specific person in 'user'.");
  }
  const boundary = assertAuthorized(env);
  const scopedPool = scopeProjectsForBoundary(projects, boundary);
  const effectiveUser = enforcePersonScope(user, boundary);
  const reporting = boundary.scopedPersonKey ? { available: false, lines: [] } : readTeamReporting();
  const active = scopedPool.filter(p => !p.isRemoved);

  const byRole = {
    manager: active
      .filter(p => matchesAssignment(p, effectiveUser, 'manager', reporting.lines))
      .map(p => ({ ...p, effectiveQuadrant: getEffectiveQuadrant(p, effectiveUser, 'manager') })),
    teamLeader: active
      .filter(p => matchesAssignment(p, effectiveUser, 'teamLeader', []))
      .map(p => ({ ...p, effectiveQuadrant: getEffectiveQuadrant(p, effectiveUser, 'teamLeader') })),
    taskOwner: active
      .filter(p => matchesAssignment(p, effectiveUser, 'taskOwner', []))
      .map(p => ({ ...p, effectiveQuadrant: getEffectiveQuadrant(p, effectiveUser, 'taskOwner') })),
    assisting: active
      .filter(p => matchesAssignment(p, effectiveUser, 'assisting', []))
      .map(p => ({ ...p, effectiveQuadrant: getEffectiveQuadrant(p, effectiveUser, 'assisting') }))
  };

  return {
    user,
    roleLabels,
    reportingAvailable: reporting.available,
    counts: {
      manager: byRole.manager.length,
      teamLeader: byRole.teamLeader.length,
      taskOwner: byRole.taskOwner.length,
      assisting: byRole.assisting.length
    },
    byRole
  };
}

function buildMikesReport(projects, scope = 'mikes', format = 'markdown', env = process.env) {
  const boundary = assertAuthorized(env);
  if (boundary.scopedPersonKey) {
    throw new Error(
      `Scope denied: session is restricted to '${boundary.scopedPerson}' and cannot generate department-wide Mike Ray briefings.`
    );
  }
  if (!['mikes', 'all'].includes(scope)) {
    throw new Error(`Invalid scope '${scope}'. Allowed: mikes, all`);
  }
  if (!['markdown', 'json'].includes(format)) {
    throw new Error(`Invalid format '${format}'. Allowed: markdown, json`);
  }

  let active = projects.filter(p => !p.isRemoved);
  if (scope === 'mikes') {
    active = active.filter(p => !!p.inMikesReport);
  }
  const q1 = active.filter(p => p.quadrant === 'Q1');
  const q2 = active.filter(p => p.quadrant === 'Q2');
  const q3 = active.filter(p => p.quadrant === 'Q3');
  const q4 = active.filter(p => p.quadrant === 'Q4');

  if (format === 'json') {
    return {
      scope,
      totalCount: active.length,
      counts: { Q1: q1.length, Q2: q2.length, Q3: q3.length, Q4: q4.length },
      projects: { Q1: q1, Q2: q2, Q3: q3, Q4: q4 }
    };
  }

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });
  let md = `# Executive Project Briefing - Director 1:1 Review\n`;
  md += `**Date:** ${today}\n`;
  md += `**Prepared by:** Rob Bagley, Associate Director Career Services\n`;
  md += `**Scope:** ${scope === 'mikes' ? 'Curated Mike Ray 1:1 Key Projects' : 'All Active Department Initiatives'} (${active.length} items)\n\n`;

  const formatList = (title, list) => {
    let out = `## ${title} (${list.length})\n`;
    if (list.length === 0) {
      out += `*No active items in this category.*\n\n`;
      return out;
    }
    list.forEach((p, idx) => {
      out += `### ${idx + 1}. ${p.title} (${p.progress ?? 0}% Complete, ${p.status || 'Unknown'})\n`;
      out += `- **Manager:** ${p.owner || 'Unassigned'}\n`;
      if (p.teamLeader) out += `- **Team Leader:** ${p.teamLeader}\n`;
      const taskOwner = p.delegatedLead || p.delegatedOwner;
      if (taskOwner) out += `- **Task Owner:** ${taskOwner}\n`;
      if (p.assisting) out += `- **Assisting:** ${p.assisting}\n`;
      out += `- **Department:** ${p.department || 'Career Mentor'} | **Mission Pillar:** ${p.pillar || 'Capable'}\n`;
      out += `- **Target Due Date:** ${p.dueDate || 'Ongoing'}\n`;
      if (p.description) out += `- **Summary:** ${p.description}\n`;
      if (Array.isArray(p.attachments) && p.attachments.length > 0) {
        out += `- **Attachments & Links (${p.attachments.length}):**\n`;
        p.attachments.forEach(a => {
          out += `  - [${a.name}](${a.url || '#'}) (${a.type || 'link'})\n`;
        });
      }
      out += `\n`;
    });
    return out;
  };

  md += formatList('1. Urgent & Critical (Do First - Q1)', q1);
  md += formatList('2. Strategic Mission Alignment (Deep Focus - Q2)', q2);
  md += formatList('3. Delegated & Operational Tasks (Q3)', q3);
  md += formatList('4. Backlog & Low-Priority Triage (Q4)', q4);
  return md;
}

module.exports = {
  DEFAULT_DB_PATH,
  VALID_ROLES,
  getAuthBoundary,
  assertAuthorized,
  enforcePersonScope,
  scopeProjectsForBoundary,
  resolveDbPath,
  openReadOnlyDb,
  loadAuthoritativeProjects,
  matchesUserView,
  getEffectiveQuadrant,
  filterProjects,
  searchProjects,
  buildUserQuadrants,
  buildRoleSummary,
  buildMikesReport,
  peopleOnCard
};
