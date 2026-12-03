const fs = require('node:fs');

function readTeamReporting() {
  const file = process.env.KEY_PROJECTS_REPORTING_FILE;
  if (!file) return { available: false, lines: [] };

  try {
    const lines = JSON.parse(fs.readFileSync(file, 'utf8'));
    const valid = Array.isArray(lines) && lines.every(line =>
      line && typeof line.manager === 'string' && line.manager.trim() &&
      typeof line.report === 'string' && line.report.trim() &&
      line.manager.trim().toLowerCase() !== line.report.trim().toLowerCase());
    if (valid) return { available: true, lines: lines.map(({ manager, report }) => ({ manager, report })) };
  } catch {
    // An inaccessible or invalid roster can't establish a reporting relationship.
  }

  return { available: false, lines: [] };
}

module.exports = { readTeamReporting };
