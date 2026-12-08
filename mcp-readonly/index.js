#!/usr/bin/env node
'use strict';

/**
 * Ensign Key Projects Dashboard - Read-Only MCP Server (stdio only)
 *
 * Backed directly by the authoritative SQLite database opened in strict
 * read-only mode (DatabaseSync { readOnly: true } + PRAGMA query_only = ON).
 * Exposes ZERO write, create, update, delete, or attachment tools.
 */

const readline = require('node:readline');
const store = require('./readonly-store');

const SERVER_INFO = {
  name: 'ensign-key-projects-readonly',
  version: '1.0.0'
};

const PROTOCOL_VERSION = '2024-11-05';

const TOOLS = [
  {
    name: 'list_key_projects',
    description: 'List key projects from the authoritative SQLite store with optional quadrant, person, role hierarchy, status, pillar, department, and Mike Ray 1:1 filters (read-only).',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      properties: {
        quadrant: { type: 'string', enum: ['all', 'Q1', 'Q2', 'Q3', 'Q4'] },
        user: { type: 'string', description: 'Person name or alias (e.g. rob, rodrigo, greg, karla, kurt, joseph, all).' },
        role: { type: 'string', enum: ['all', 'manager', 'teamLeader', 'taskOwner', 'assisting'] },
        owner: { type: 'string', description: 'Substring filter across owner, teamLeader, taskOwner, and assisting.' },
        status: { type: 'string' },
        pillar: { type: 'string', enum: ['all', 'Capable', 'Trusted', 'Community'] },
        department: { type: 'string' },
        mikesReportOnly: { type: 'boolean' },
        includeRemoved: { type: 'boolean' }
      }
    }
  },
  {
    name: 'search_key_projects',
    description: 'Search key projects by keyword across id, title, description, assignees, department, pillar, and status (read-only).',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['query'],
      properties: {
        query: { type: 'string', description: 'Case-insensitive keyword to search for.' },
        user: { type: 'string' },
        role: { type: 'string', enum: ['all', 'manager', 'teamLeader', 'taskOwner', 'assisting'] },
        includeRemoved: { type: 'boolean' }
      }
    }
  },
  {
    name: 'get_project_status',
    description: 'Get full read-only details for one key project by exact id or title/description query.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      properties: {
        id: { type: 'string' },
        query: { type: 'string' },
        user: { type: 'string' },
        role: { type: 'string', enum: ['all', 'manager', 'teamLeader', 'taskOwner', 'assisting'] }
      }
    }
  },
  {
    name: 'get_user_quadrants',
    description: 'Return per-person Eisenhower quadrants (Q1-Q4) using effective quadrant rules and optional role filter (read-only).',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['user'],
      properties: {
        user: { type: 'string', description: 'Specific coworker name or alias.' },
        role: { type: 'string', enum: ['all', 'manager', 'teamLeader', 'taskOwner', 'assisting'] }
      }
    }
  },
  {
    name: 'get_role_summary',
    description: 'Return active project counts and cards grouped by manager, teamLeader, taskOwner, and assisting roles for a specific person (read-only).',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      required: ['user'],
      properties: {
        user: { type: 'string', description: 'Specific coworker name or alias.' }
      }
    }
  },
  {
    name: 'get_mikes_1on1_report',
    description: 'Generate the read-only Mike Ray 1:1 executive briefing in Markdown or JSON matching dashboard summary parity.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      properties: {
        scope: { type: 'string', enum: ['mikes', 'all'], default: 'mikes' },
        format: { type: 'string', enum: ['markdown', 'json'], default: 'markdown' }
      }
    }
  },
  {
    name: 'get_data_health',
    description: 'Return read-only source health metadata (SQLite path, active/total counts, latest updated_at, reporting-lines availability, and local auth boundary). Contains no private project contents.',
    inputSchema: {
      type: 'object',
      additionalProperties: false,
      properties: {}
    }
  }
];

const KNOWN_TOOLS = new Set(TOOLS.map(t => t.name));

function summarizeCard(p) {
  return {
    id: p.id,
    title: p.title,
    status: p.status,
    progress: p.progress ?? 0,
    quadrant: p.quadrant,
    effectiveQuadrant: p.effectiveQuadrant || p.quadrant,
    manager: p.owner || null,
    teamLeader: p.teamLeader || null,
    taskOwner: p.delegatedLead || p.delegatedOwner || null,
    assisting: p.assisting || null,
    department: p.department || null,
    pillar: p.pillar || null,
    dueDate: p.dueDate || null,
    inMikesReport: Boolean(p.inMikesReport),
    updatedAt: p.updatedAt || null
  };
}

function executeTool(name, args = {}, env = process.env) {
  if (!KNOWN_TOOLS.has(name)) {
    return {
      isError: true,
      content: [{ type: 'text', text: `Read-only MCP server: tool '${name}' is not available or mutation is prohibited.` }]
    };
  }

  try {
    const { dbPath, projects, latestUpdatedAt, boundary } = store.loadAuthoritativeProjects(env);

    if (name === 'get_data_health') {
      const activeCount = projects.filter(p => !p.isRemoved).length;
      const mikesCount = projects.filter(p => !p.isRemoved && p.inMikesReport).length;
      const reporting = boundary.scopedPersonKey
        ? { available: false, lines: [] }
        : require('../server/team-reporting').readTeamReporting();
      return {
        content: [{
          type: 'text',
          text: JSON.stringify({
            ok: true,
            mode: 'sqlite-readonly',
            dbPath,
            totalProjects: projects.length,
            activeProjects: activeCount,
            mikesReportProjects: mikesCount,
            latestUpdatedAt,
            reportingLinesAvailable: reporting.available,
            authBoundary: {
              transport: boundary.transport,
              allowedOsUser: boundary.allowedOsUser,
              scopedPerson: boundary.scopedPerson
            }
          }, null, 2)
        }]
      };
    }

    if (name === 'list_key_projects') {
      const { results, reportingAvailable } = store.filterProjects(projects, args, env);
      return {
        content: [{
          type: 'text',
          text: JSON.stringify({
            source: 'sqlite-readonly',
            reportingLinesAvailable: reportingAvailable,
            count: results.length,
            projects: results.map(summarizeCard)
          }, null, 2)
        }]
      };
    }

    if (name === 'search_key_projects') {
      const { results, reportingAvailable } = store.searchProjects(projects, args.query, args, env);
      return {
        content: [{
          type: 'text',
          text: JSON.stringify({
            source: 'sqlite-readonly',
            query: args.query,
            reportingLinesAvailable: reportingAvailable,
            count: results.length,
            projects: results.map(summarizeCard)
          }, null, 2)
        }]
      };
    }

    if (name === 'get_project_status') {
      const user = store.enforcePersonScope(args.user, boundary);
      const pool = user && user !== 'all'
        ? store.filterProjects(projects, { user, role: args.role || '', includeRemoved: true }, env).results
        : projects;
      let match = null;
      if (args.id) {
        match = pool.find(p => p.id === args.id) || null;
      } else if (args.query) {
        const q = String(args.query).toLowerCase();
        match = pool.find(p =>
          (p.title && p.title.toLowerCase().includes(q)) ||
          (p.description && p.description.toLowerCase().includes(q))
        ) || null;
      } else {
        throw new Error("get_project_status requires either 'id' or 'query'.");
      }
      if (!match) {
        return {
          isError: true,
          content: [{ type: 'text', text: 'Project not found within authorized scope.' }]
        };
      }
      return {
        content: [{ type: 'text', text: JSON.stringify(match, null, 2) }]
      };
    }

    if (name === 'get_user_quadrants') {
      const out = store.buildUserQuadrants(projects, args.user, args.role || '', env);
      return {
        content: [{
          type: 'text',
          text: JSON.stringify({
            user: out.user,
            role: out.role,
            reportingLinesAvailable: out.reportingAvailable,
            totalCount: out.totalCount,
            counts: out.counts,
            quadrants: {
              Q1: out.quadrants.Q1.map(summarizeCard),
              Q2: out.quadrants.Q2.map(summarizeCard),
              Q3: out.quadrants.Q3.map(summarizeCard),
              Q4: out.quadrants.Q4.map(summarizeCard)
            }
          }, null, 2)
        }]
      };
    }

    if (name === 'get_role_summary') {
      const out = store.buildRoleSummary(projects, args.user, env);
      return {
        content: [{
          type: 'text',
          text: JSON.stringify({
            user: out.user,
            reportingLinesAvailable: out.reportingAvailable,
            counts: out.counts,
            byRole: {
              manager: out.byRole.manager.map(summarizeCard),
              teamLeader: out.byRole.teamLeader.map(summarizeCard),
              taskOwner: out.byRole.taskOwner.map(summarizeCard),
              assisting: out.byRole.assisting.map(summarizeCard)
            }
          }, null, 2)
        }]
      };
    }

    if (name === 'get_mikes_1on1_report') {
      const scope = args.scope || 'mikes';
      const format = args.format || 'markdown';
      const out = store.buildMikesReport(projects, scope, format, env);
      return {
        content: [{ type: 'text', text: typeof out === 'string' ? out : JSON.stringify(out, null, 2) }]
      };
    }

    return {
      isError: true,
      content: [{ type: 'text', text: `Unhandled tool '${name}'.` }]
    };
  } catch (err) {
    return {
      isError: true,
      content: [{ type: 'text', text: err.message || 'Read-only MCP error' }]
    };
  }
}

function handleRequest(req, env = process.env) {
  if (!req || req.jsonrpc !== '2.0' || typeof req.method !== 'string') {
    return {
      jsonrpc: '2.0',
      id: req ? req.id ?? null : null,
      error: { code: -32600, message: 'Invalid JSON-RPC 2.0 request' }
    };
  }

  // Notifications have no id and expect no response.
  if (req.id === undefined) return null;

  if (req.method === 'initialize') {
    return {
      jsonrpc: '2.0',
      id: req.id,
      result: {
        protocolVersion: PROTOCOL_VERSION,
        capabilities: { tools: {} },
        serverInfo: SERVER_INFO
      }
    };
  }

  if (req.method === 'ping') {
    return { jsonrpc: '2.0', id: req.id, result: {} };
  }

  if (req.method === 'tools/list') {
    return { jsonrpc: '2.0', id: req.id, result: { tools: TOOLS } };
  }

  if (req.method === 'tools/call') {
    const params = req.params || {};
    const result = executeTool(params.name, params.arguments || {}, env);
    return { jsonrpc: '2.0', id: req.id, result };
  }

  return {
    jsonrpc: '2.0',
    id: req.id,
    error: { code: -32601, message: `Method not found: ${req.method}` }
  };
}

function startStdioServer() {
  const rl = readline.createInterface({ input: process.stdin, terminal: false });
  rl.on('line', line => {
    const trimmed = line.trim();
    if (!trimmed) return;
    let req;
    try {
      req = JSON.parse(trimmed);
    } catch {
      process.stdout.write(
        JSON.stringify({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }) + '\n'
      );
      return;
    }
    const resp = handleRequest(req);
    if (resp) process.stdout.write(JSON.stringify(resp) + '\n');
  });
}

if (require.main === module) {
  startStdioServer();
}

module.exports = { SERVER_INFO, TOOLS, executeTool, handleRequest };
