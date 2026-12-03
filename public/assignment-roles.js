(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.assignmentRoles = factory();
})(globalThis, function () {
  const labels = {
    all: 'Any assignment',
    manager: 'Manager & direct reports',
    teamLeader: 'Team Leader',
    taskOwner: 'Task Owner',
    assisting: 'Assisting'
  };
  const legacyNames = {
    rob: 'Rob Bagley',
    rodrigo: 'Rodrigo Moll (Victor Mendoza)',
    greg: 'Gregory Fox',
    karla: 'Karla Groom',
    kurt: 'Kurt Jones',
    joseph: 'Joseph Bonilla Abarca',
    aqeel: 'Aqeel Emmanuel',
    paula: '(Paula) Maria Gutierrez'
  };
  const aliases = {
    ...legacyNames,
    'rodrigo moll': legacyNames.rodrigo,
    'victor mendoza': legacyNames.rodrigo,
    'greg fox': legacyNames.greg
  };

  function normalize(value) {
    return typeof value === 'string' ? value.normalize('NFC').trim().toLowerCase() : '';
  }

  function personKey(value) {
    const key = normalize(value);
    return normalize(Object.hasOwn(aliases, key) ? aliases[key] : key);
  }

  function peopleOnCard(project) {
    return {
      manager: [project.owner],
      teamLeader: [project.teamLeader],
      taskOwner: [project.delegatedLead || project.delegatedOwner],
      assisting: typeof project.assisting === 'string' ? project.assisting.split(',') : []
    };
  }

  function matchesAssignment(project, person, role = 'all', reportingLines = []) {
    if (!person || person === 'all') return true;
    const key = personKey(person);
    if (!key) return false;
    const people = peopleOnCard(project);
    if (role === 'manager') {
      if (people.manager.some(name => personKey(name) === key)) return true;
      const reports = new Set(reportingLines.filter(line => personKey(line.manager) === key)
        .map(line => personKey(line.report)));
      return Object.values(people).flat().some(name => reports.has(personKey(name)));
    }
    const names = Object.hasOwn(people, role) ? people[role] : Object.values(people).flat();
    return names.some(name => personKey(name) === key);
  }

  return { labels, legacyNames, personKey, peopleOnCard, matchesAssignment };
});
