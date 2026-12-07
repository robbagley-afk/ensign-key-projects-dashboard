/**
 * Key Projects - Career Services v1.0
 * Eisenhower Matrix, Ensign College Mission Alignment & Department Categorization
 * Rob Bagley, Associate Director Career Services
 */

const STORAGE_KEY = 'ensign_key_projects_data_v4';
const LEGACY_STORAGE_KEY = 'ensign_key_projects_data_v3';
const LEGACY_STORAGE_KEY_V2 = 'ensign_key_projects_data_v2';

// Official CIS All Team roster from Outlook group (cis_all_team@ensign.edu)
const CIS_TEAM_MEMBERS = [
  { name: 'Rob Bagley', role: 'Associate Director' },
  { name: 'Mike Ray', role: 'Director' },
  { name: 'Gregory Fox', role: 'Assoc Director Employer/Alumni' },
  { name: 'Rodrigo Moll (Victor Mendoza)', role: 'DevOps Lead / Mentor' },
  { name: 'Miguel de Nazare do Espirito Santo', role: 'PBWE Team Lead' },
  { name: 'Gessica Velasco Trujillo', role: 'Onboarding & Enablement' },
  { name: 'Karla Groom', role: 'Internship Coordinator' },
  { name: '(Paula) Maria Gutierrez', role: 'UX/UI Designer' },
  { name: 'Aqeel Emmanuel', role: 'Employer Outreach' },
  { name: 'Brenda Wyatt', role: 'Senior Missionary' },
  { name: 'Dandy Alan De Leon', role: 'MarCom & Career Fair' },
  { name: 'David Jeppson', role: 'Senior Missionary' },
  { name: 'Debbie Whitney', role: 'Senior Missionary' },
  { name: 'Dennis Watson', role: 'Senior Missionary' },
  { name: 'Deo Datus Maganga', role: 'Career Mentor Auditing' },
  { name: 'Douglas Whitney', role: 'Senior Missionary' },
  { name: 'Elder L. Navarro', role: 'Senior Missionary' },
  { name: 'Elder M. Baggaley', role: 'Senior Missionary' },
  { name: 'Erere Iwhi', role: 'PBWE Project Coach' },
  { name: 'Fernando Munoz Jimenez', role: 'Alumni Systems' },
  { name: 'Grover Vasquez Pari', role: 'Alumni Web & Systems' },
  { name: 'Ismael Rodriguez Gomez', role: 'Data Analyst' },
  { name: 'Joel Velarde Suxo', role: 'PBWE Project Coach' },
  { name: 'Jorge Bracamontes Sotelo', role: 'Global Programs' },
  { name: 'Kevin Strawn', role: 'Senior Missionary' },
  { name: 'Kurt Jones', role: 'Senior Missionary / PBWE' },
  { name: 'Roy Wyatt', role: 'Senior Missionary' },
  { name: 'Stan Neeleman', role: 'Senior Missionary' },
  { name: 'Trudy Robinson', role: 'Senior Missionary' }
];

// Initial Canonical Projects from Mem Notes & Director 1:1s
const DEFAULT_PROJECTS = [
  {
    id: 'car398-canvas-fixes',
    promptDoc: 'car398-canvas-fixes.md',
    title: 'CAR 398 Canvas Course Fixes & Gradebook Sync',
    quadrant: 'Q1', // Urgent & Important (Do First)
    pillar: 'Capable', // Capable Disciples
    department: 'Career Mentor',
    status: 'In Progress',
    progress: 60,
    dueDate: '2026-11-05',
    owner: 'Rob Bagley',
    delegatedOwner: '',
    needsDelegation: false,
    description: 'Fixing Canvas assignment modules, rubrics, and gradebook sync issues for CAR 398 Internship course students.',
    link: 'https://ensign.instructure.com',
    isRemoved: false,
    milestones: ['Audit broken assignment links', 'Fix rubric grading criteria', 'Sync gradebook passback', 'Notify enrolled students'],
    attachments: [
      { id: 'att-car398-1', name: 'Canvas CAR 398 Course & Gradebook', type: 'link', url: 'https://ensign.instructure.com', dateAdded: '2026-10-27T10:00:00Z' },
      { id: 'att-car398-2', name: 'Start Prompt: car398-canvas-fixes.md', type: 'link', url: 'PROMPTS/car398-canvas-fixes.md', dateAdded: '2026-10-27T10:00:00Z' }
    ]
  },
  {
    id: 'vmock-ingestion',
    promptDoc: 'vmock-ingestion.md',
    title: 'VMock Full Module Ingestion & Scoring Engine',
    quadrant: 'Q1', // Urgent & Important (Do First)
    pillar: 'Capable',
    department: 'AI & Operations',
    status: 'Completed',
    progress: 100,
    dueDate: '2026-11-01',
    owner: 'Rob Bagley',
    delegatedOwner: '',
    needsDelegation: false,
    description: 'Ingesting 7,024 student records across all 6 VMock reporting modules to calculate real-time readiness scores and verify resume feedback.',
    link: 'https://github.com/robbagley-afk/ensign-student-readiness-hub',
    isRemoved: false,
    milestones: ['Parse all 6 module fields', 'Download 9.7MB report', 'Pass 167 unit tests', 'Deploy live to port 5055'],
    attachments: [
      { id: 'att-vmock-1', name: 'Student Readiness Hub Repository', type: 'link', url: 'https://github.com/robbagley-afk/ensign-student-readiness-hub', dateAdded: '2026-10-27T10:00:00Z' },
      { id: 'att-vmock-2', name: 'Start Prompt: vmock-ingestion.md', type: 'link', url: 'PROMPTS/vmock-ingestion.md', dateAdded: '2026-10-27T10:00:00Z' }
    ]
  },
  {
    id: 'ens101-polish',
    promptDoc: 'ens101-polish.md',
    title: 'ENS 101 Guide Mentor Desk & Completion Glow',
    quadrant: 'Q1', // Urgent & Important (Do First)
    pillar: 'Capable',
    department: 'Career Mentor',
    status: 'In Progress',
    progress: 90,
    dueDate: '2026-11-15',
    owner: 'Rodrigo Moll (Victor Mendoza)',
    delegatedOwner: 'Rodrigo Moll (Victor Mendoza)',
    needsDelegation: true,
    description: 'Simplifying and polishing the ENS 101 mentor app. Issue #28 active for Amazon orange Next Step button with completion glow.',
    link: 'https://github.com/robbagley-afk/ENS-101-Guide/issues/28',
    isRemoved: false,
    milestones: ['Two-screen layout live on 5050', 'Register Issue #28 with Rodrigo', 'Implement completion lighting', 'Verify design system audit'],
    attachments: [
      { id: 'att-ens101-1', name: 'GitHub Issue #28 (Orange Next Step Glow)', type: 'link', url: 'https://github.com/robbagley-afk/ENS-101-Guide/issues/28', dateAdded: '2026-10-27T10:00:00Z' },
      { id: 'att-ens101-2', name: 'Start Prompt: ens101-polish.md', type: 'link', url: 'PROMPTS/ens101-polish.md', dateAdded: '2026-10-27T10:00:00Z' }
    ]
  },
  {
    id: 'internship-tool',
    promptDoc: 'internship-tool.md',
    title: 'Internship Approval Process & Web Tool',
    quadrant: 'Q1', // Urgent & Important (Do First)
    pillar: 'Capable',
    department: 'Internships',
    status: 'Blocked',
    progress: 70,
    dueDate: '2026-11-20',
    owner: 'Karla Groom',
    delegatedOwner: 'Karla Groom',
    needsDelegation: true,
    description: 'Replacing Smartsheet with custom approval workflow, saving ~$1,500/yr. Resolving final feedback approval bottleneck with Sister Groom.',
    link: 'https://github.com/robbagley-afk',
    isRemoved: false,
    milestones: ['Replace Smartsheet core logic', 'Train Sister Whitney', 'Sister Groom final feedback review', 'Full production rollout'],
    attachments: [
      { id: 'att-intern-1', name: 'Career Services Tools GitHub', type: 'link', url: 'https://github.com/robbagley-afk', dateAdded: '2026-10-27T10:00:00Z' },
      { id: 'att-intern-2', name: 'Start Prompt: internship-tool.md', type: 'link', url: 'PROMPTS/internship-tool.md', dateAdded: '2026-10-27T10:00:00Z' }
    ]
  },
  {
    id: 'career-ui-suite',
    promptDoc: 'career-ui-suite.md',
    title: 'Ensign Career Apps Design System Restyle',
    quadrant: 'Q2', // Important, Not Urgent (Strategic Mission)
    pillar: 'Capable',
    department: 'AI & Operations',
    status: 'In Progress',
    progress: 85,
    dueDate: '2026-12-01',
    owner: 'Rob Bagley',
    delegatedOwner: '',
    needsDelegation: true,
    description: 'Aligning all 10 portfolio tools to Ensign Career Coach design system (56px touch targets, accessibility WCAG AA, local LM Studio). Needs DevOps delegation.',
    link: 'https://github.com/robbagley-afk/ensign-design-system',
    isRemoved: false,
    milestones: ['Decommission cloud fallback (PR 23)', 'Audit ENS 101 & Readiness Hub', 'Mentor Explorer 5046 release', 'Phase 2 runtime audit across all ports'],
    attachments: [
      { id: 'att-ui-1', name: 'Ensign Design System Repo', type: 'link', url: 'https://github.com/robbagley-afk/ensign-design-system', dateAdded: '2026-10-27T10:00:00Z' },
      { id: 'att-ui-2', name: 'Start Prompt: career-ui-suite.md', type: 'link', url: 'PROMPTS/career-ui-suite.md', dateAdded: '2026-10-27T10:00:00Z' }
    ]
  },
  {
    id: 'workshop-redesign',
    promptDoc: 'workshop-redesign.md',
    title: 'Career Workshop & CAR 201 Curriculum Redesign',
    quadrant: 'Q2', // Important, Not Urgent (Strategic Mission)
    pillar: 'Trusted', // Trusted Disciples
    department: 'Training',
    status: 'In Progress',
    progress: 65,
    dueDate: '2026-12-15',
    owner: 'Rob Bagley',
    delegatedOwner: '',
    needsDelegation: false,
    description: 'Restructuring career prep curriculum around natural student motivation: Job Search first, LinkedIn networking, and AI resume crafting.',
    link: 'https://mem.ai',
    isRemoved: false,
    milestones: ['College version completed', 'GEC version final review', 'AI-assisted resume templates', 'Launch with Fall semester mentors'],
    attachments: [
      { id: 'att-ws-1', name: 'Mem.ai Workshop Notes', type: 'link', url: 'https://mem.ai', dateAdded: '2026-10-27T10:00:00Z' },
      { id: 'att-ws-2', name: 'Start Prompt: workshop-redesign.md', type: 'link', url: 'PROMPTS/workshop-redesign.md', dateAdded: '2026-10-27T10:00:00Z' }
    ]
  },
  {
    id: 'peoplegrove-alumni',
    promptDoc: 'peoplegrove-alumni.md',
    title: 'Ensign Connect & PeopleGrove Mentoring Network',
    quadrant: 'Q2', // Important, Not Urgent (Strategic Mission)
    pillar: 'Community', // Church & Community
    department: 'Alumni',
    status: 'On Track',
    progress: 75,
    dueDate: '2027-01-15',
    owner: 'Gregory Fox',
    delegatedOwner: 'Gregory Fox',
    needsDelegation: true,
    description: 'Strengthening community discipleship through student-alumni career roadmaps, LinkedIn sign-ups, and monthly engagement.',
    link: 'https://ensign.peoplegrove.com',
    isRemoved: false,
    milestones: ['Deliver PeopleGrove utilization report', 'LinkedIn-first onboarding flow', 'Alumni roadmap adaptation', 'Track mentor message exchanges'],
    attachments: [
      { id: 'att-pg-1', name: 'Ensign Connect Portal (PeopleGrove)', type: 'link', url: 'https://ensign.peoplegrove.com', dateAdded: '2026-10-27T10:00:00Z' },
      { id: 'att-pg-2', name: 'Start Prompt: peoplegrove-alumni.md', type: 'link', url: 'PROMPTS/peoplegrove-alumni.md', dateAdded: '2026-10-27T10:00:00Z' }
    ]
  },
  {
    id: 'employer-portal',
    promptDoc: 'employer-portal.md',
    title: 'Employer Relations Hiring Partner & Job Fair Portal',
    quadrant: 'Q2', // Important, Not Urgent (Strategic Mission)
    pillar: 'Community',
    department: 'Employer Relations',
    status: 'In Progress',
    progress: 45,
    dueDate: '2027-01-30',
    owner: 'Gregory Fox',
    delegatedOwner: 'Gregory Fox',
    needsDelegation: true,
    description: 'Direct pipeline connecting local employers to students for internships and career placement without third-party friction.',
    link: 'https://ensign.edu',
    isRemoved: false,
    milestones: ['Employer survey synthesis', 'Draft job fair reservation system', 'Alumni employer outreach batch', 'Automated invitation pipeline'],
    attachments: [
      { id: 'att-emp-1', name: 'Ensign College Employer Resources', type: 'link', url: 'https://ensign.edu', dateAdded: '2026-10-27T10:00:00Z' },
      { id: 'att-emp-2', name: 'Start Prompt: employer-portal.md', type: 'link', url: 'PROMPTS/employer-portal.md', dateAdded: '2026-10-27T10:00:00Z' }
    ]
  },
  {
    id: 'prison-education',
    promptDoc: 'prison-education.md',
    title: 'Incarcerated Learners Prison Education Roadmap (PBWE)',
    quadrant: 'Q2', // Important, Not Urgent (Strategic Mission)
    pillar: 'Trusted',
    department: 'PBWE',
    status: 'In Progress',
    progress: 50,
    dueDate: '2027-02-01',
    owner: 'Kurt Jones',
    delegatedOwner: 'Kurt Jones',
    needsDelegation: true,
    description: 'Bringing Career Roadmaps 1-3 and offline on-device AI resume feedback into restricted prison Canvas environments at Draper.',
    link: 'https://mem.ai',
    isRemoved: false,
    milestones: ['Assess Canvas restrictions', 'Roadmap 1 mockup for incarcerated learners', 'Test offline local AI computer proposal', 'Instructor training'],
    attachments: [
      { id: 'att-pe-1', name: 'PBWE Draper Prison Canvas Proposal', type: 'link', url: 'https://mem.ai', dateAdded: '2026-10-27T10:00:00Z' },
      { id: 'att-pe-2', name: 'Start Prompt: prison-education.md', type: 'link', url: 'PROMPTS/prison-education.md', dateAdded: '2026-10-27T10:00:00Z' }
    ]
  },
  {
    id: 'fleet-infrastructure',
    promptDoc: 'fleet-infrastructure.md',
    title: 'Mac Fleet AI Teams & Local LLM Inference Stack',
    quadrant: 'Q2', // Important, Not Urgent (Strategic Mission)
    pillar: 'Capable',
    department: 'AI & Operations',
    status: 'On Track',
    progress: 90,
    dueDate: '2026-11-30',
    owner: 'Rob Bagley',
    delegatedOwner: '',
    needsDelegation: false,
    description: 'Mac Studio resident inference (:1234), Odysseus (:7001), credit gate (4.8% used), and automated fleet sync across Mac Studio, iMac, MacBook Pro.',
    link: 'https://github.com/robbagley-afk',
    isRemoved: false,
    milestones: ['LM Studio resident gemma4-26b-qat', 'Copilot Studio credit gate', 'Corner Office coordinator handoffs', 'Automated fleetsync across 3 Macs'],
    attachments: [
      { id: 'att-fleet-1', name: 'AI Teams GitHub', type: 'link', url: 'https://github.com/robbagley-afk', dateAdded: '2026-10-27T10:00:00Z' },
      { id: 'att-fleet-2', name: 'Start Prompt: fleet-infrastructure.md', type: 'link', url: 'PROMPTS/fleet-infrastructure.md', dateAdded: '2026-10-27T10:00:00Z' }
    ]
  },
  {
    id: 'appfix-dispatch',
    promptDoc: 'appfix-dispatch.md',
    title: 'DevOps AppFix & Continuous Bug Dispatch (appfix-cis)',
    quadrant: 'Q3', // Urgent, Not Important (Delegate & Automate)
    pillar: 'Capable',
    department: 'AI & Operations',
    status: 'Completed',
    progress: 100,
    dueDate: '2026-11-10',
    owner: 'Rodrigo Moll (Victor Mendoza)',
    delegatedOwner: 'Rodrigo Moll (Victor Mendoza)',
    needsDelegation: true,
    description: 'Automated issue intake via /appfix-cis, live Kanban board on Vercel, and GitHub dispatch to Rodrigo.',
    link: 'https://ensign-appfix-dashboard.vercel.app',
    isRemoved: false,
    milestones: ['Deploy Vercel Kanban board', 'Build /appfix-cis skill', '7-day auto-prune rule', 'Distribute to all fleet paths'],
    attachments: [
      { id: 'att-af-1', name: 'Live Ensign AppFix Dashboard', type: 'link', url: 'https://ensign-appfix-dashboard.vercel.app', dateAdded: '2026-10-27T10:00:00Z' },
      { id: 'att-af-2', name: 'Start Prompt: appfix-dispatch.md', type: 'link', url: 'PROMPTS/appfix-dispatch.md', dateAdded: '2026-10-27T10:00:00Z' }
    ]
  },
  {
    id: 'stale-tasks-triage',
    promptDoc: 'stale-tasks-triage.md',
    title: 'Overdue Tasks & Smartsheet Legacy Decommissioning',
    quadrant: 'Q4', // Not Urgent, Not Important (Eliminate & Triage)
    pillar: 'Community',
    department: 'Career Mentor',
    status: 'In Progress',
    progress: 30,
    dueDate: '2026-12-31',
    owner: 'Rob Bagley',
    delegatedOwner: '',
    needsDelegation: true,
    description: 'Triaging 150+ aged backlog tasks in TASKS.md and formal decommissioning of legacy spreadsheets. Needs student mentor delegation.',
    link: 'https://mem.ai',
    isRemoved: false,
    milestones: ['Audit 150+ aged items in TASKS.md', 'Decommission obsolete spreadsheets', 'Close 168-day BYUI coach card', 'Archive closed projects'],
    attachments: [
      { id: 'att-st-1', name: 'Mem AI Backlog Tasks', type: 'link', url: 'https://mem.ai', dateAdded: '2026-10-27T10:00:00Z' },
      { id: 'att-st-2', name: 'Start Prompt: stale-tasks-triage.md', type: 'link', url: 'PROMPTS/stale-tasks-triage.md', dateAdded: '2026-10-27T10:00:00Z' }
    ]
  }
];

// IndexedDB for Persistent Attachment File Blobs
const IDB_NAME = 'ensign_dashboard_db';
const IDB_STORE = 'attachments';
function openIDB() {
  return new Promise((resolve) => {
    if (!window.indexedDB) {
      resolve(null);
      return;
    }
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE, { keyPath: 'id' });
      }
    };
    req.onsuccess = (e) => resolve(e.target.result);
    req.onerror = () => resolve(null);
  });
}

async function saveIDBAttachment(item) {
  try {
    const db = await openIDB();
    if (!db) return false;
    return new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).put(item);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  } catch (err) {
    return false;
  }
}

async function getIDBAttachment(id) {
  try {
    const db = await openIDB();
    if (!db) return null;
    return new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const req = tx.objectStore(IDB_STORE).get(id);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch (err) {
    return null;
  }
}

const { labels: assignmentRoleLabels, legacyNames, personKey, peopleOnCard, matchesAssignment } = window.assignmentRoles;

function getUserViewFromURL() {
  const params = new URLSearchParams(window.location.search);
  const user = (params.get('user') || '').trim();
  const legacyView = (params.get('view') || '').toLowerCase();
  if (user) return Object.hasOwn(legacyNames, user.toLowerCase()) ? legacyNames[user.toLowerCase()] : user;
  return Object.hasOwn(legacyNames, legacyView) ? legacyNames[legacyView] : 'all';
}

function getAssignmentRoleFromURL() {
  const role = new URLSearchParams(window.location.search).get('role');
  return Object.hasOwn(assignmentRoleLabels, role) ? role : 'all';
}

function getLayoutViewFromURL() {
  try {
    const params = new URLSearchParams(window.location.search);
    const layout = params.get('layout');
    if (layout && ['matrix', 'kanban', 'list'].includes(layout.toLowerCase())) {
      return layout.toLowerCase();
    }
    const view = params.get('view');
    if (view && ['matrix', 'kanban', 'list'].includes(view.toLowerCase())) {
      return view.toLowerCase();
    }
  } catch (e) {}
  return 'matrix';
}

function matchesUserView(project, userView) {
  return matchesAssignment(project, userView, state.assignmentRole, state.reportingLines);
}

function matchesProjectRole(value, userView) {
  const key = personKey(userView);
  return (value || '').split(',').some(name => key && personKey(name) === key);
}

function quadrantField(project, userView) {
  if (userView && userView !== 'all' && userView === state.userView) {
    if (state.assignmentRole === 'manager' || state.assignmentRole === 'teamLeader') return 'ownerQuadrant';
    if (state.assignmentRole === 'taskOwner') return 'delegatedQuadrant';
    if (state.assignmentRole === 'assisting') return 'assistingQuadrant';
  }
  if (userView && userView !== 'all') {
    if (matchesProjectRole(project.delegatedLead || project.delegatedOwner, userView)) return 'delegatedQuadrant';
    if (matchesProjectRole(project.assisting, userView)) return 'assistingQuadrant';
  }
  return 'ownerQuadrant';
}

function getEffectiveQuadrant(project, userView = state.userView) {
  if (!project) return 'Q2';
  const field = quadrantField(project, userView);
  if (field === 'delegatedQuadrant') return project.delegatedQuadrant || 'Q1';
  const ownerFallback = userView && userView !== 'all' && matchesProjectRole(project.owner, userView) ? 'Q3' : 'Q2';
  const ownerQuadrant = project.ownerQuadrant || project.quadrant;
  if (field === 'assistingQuadrant') return project.assistingQuadrant || ownerQuadrant || 'Q2';
  return ownerQuadrant || ownerFallback;
}

let state = {
  projects: loadProjects(),
  currentView: getLayoutViewFromURL(), // 'matrix', 'kanban', or 'list'
  filterQuadrant: 'all', // 'all', 'Q1', 'Q2', 'Q3', 'Q4'
  filterMikesReportOnly: false,
  execSummaryScope: 'mikes', // 'mikes' or 'all'
  filterDepartment: 'all',
  filterOwner: 'all',
  filterPillar: 'all',
  filterStatus: 'all',
  filterDelegation: 'all', // 'all', 'needs_delegation', 'delegated', 'rob_owned'
  searchQuery: '',
  myProjectsOnly: false,
  userView: getUserViewFromURL(),
  assignmentRole: getAssignmentRoleFromURL(),
  reportingLines: [],
  reportingAvailable: false,
  showRemoved: false
};

function loadProjects() {
  try {
    let raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      raw = localStorage.getItem(LEGACY_STORAGE_KEY);
    }
    if (!raw) {
      raw = localStorage.getItem(LEGACY_STORAGE_KEY_V2);
    }
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map(p => {
          // Normalization & Migration: ensure delegatedOwner and needsDelegation fields exist
          if (p.delegatedOwner === undefined) {
            if (p.owner && !p.owner.toLowerCase().includes('rob bagley') && !p.owner.toLowerCase().includes('rob')) {
              p.delegatedOwner = p.owner;
            } else {
              p.delegatedOwner = '';
            }
          }
          if (!p.promptDoc) {
            p.promptDoc = p.id ? `${p.id}.md` : 'prompt.md';
          }
          if (p.needsDelegation === undefined) {
            p.needsDelegation = p.quadrant === 'Q3' || !!p.delegatedOwner;
          }
          // Default assumed owner is Rob Bagley if not delegated or owner is empty
          if (!p.delegatedOwner && (!p.owner || p.owner.trim() === '')) {
            p.owner = 'Rob Bagley';
          }
          if (p.inMikesReport === undefined) {
            p.inMikesReport = p.quadrant === 'Q1' || p.id === 'career-ui-suite' || p.id === 'ens101-polish' || p.id === 'car398-canvas-fixes';
          }
          if (p.delegatedLead === undefined) {
            p.delegatedLead = p.delegatedOwner || "";
          }
          if (p.assisting === undefined) {
            p.assisting = "";
          }
          if (!Array.isArray(p.attachments)) {
            p.attachments = [];
            if (p.link) {
              p.attachments.push({
                id: 'att-res-' + p.id,
                name: (p.title || 'Project') + ' Resource Link',
                type: 'link',
                url: p.link,
                dateAdded: new Date().toISOString()
              });
            }
            if (p.promptDoc) {
              p.attachments.push({
                id: 'att-prompt-' + p.id,
                name: `Start Prompt (${p.promptDoc})`,
                type: 'link',
                url: `PROMPTS/${p.promptDoc}`,
                dateAdded: new Date().toISOString()
              });
            }
          }
          return p;
        });
      }
    }
  } catch (err) {
    console.warn('Error reading from localStorage:', err);
  }
  return JSON.parse(JSON.stringify(DEFAULT_PROJECTS));
}

function saveProjects() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.projects));
  } catch (err) {
    console.error('Error saving to localStorage:', err);
  }
}

// DOM Elements
const viewMatrixBtn = document.getElementById('view-matrix-btn');
const viewKanbanBtn = document.getElementById('view-kanban-btn');
const viewListBtn = document.getElementById('view-list-btn');
const matrixView = document.getElementById('matrix-view');
const kanbanView = document.getElementById('kanban-view');
const listView = document.getElementById('list-view');

const searchInput = document.getElementById('search-input');
const myProjectsBtn = document.getElementById('my-projects-btn');
const userViewSelect = document.getElementById('user-view-select');
const assignmentRoleSelect = document.getElementById('assignment-role-select');
const activeUserViewBanner = document.getElementById('active-user-view-banner');
const activeUserViewText = document.getElementById('active-user-view-text');
const clearUserViewBtn = document.getElementById('clear-user-view-btn');

const needsDelegationBtn = document.getElementById('needs-delegation-btn');
const needsDelegationCountEl = document.getElementById('needs-delegation-count');
const filterQuadrantSelect = document.getElementById('filter-quadrant-select');
const mikesReportBtn = document.getElementById('mikes-report-btn');
const mikesReportCountEl = document.getElementById('mikes-report-count');
const execSummaryBtn = document.getElementById('exec-summary-btn');
const activeQuadrantBanner = document.getElementById('active-quadrant-banner');
const activeQuadrantBannerText = document.getElementById('active-quadrant-banner-text');
const clearQuadrantBannerBtn = document.getElementById('clear-quadrant-banner-btn');
const formInMikesReport = document.getElementById('form-in-mikes-report');
const filterDepartment = document.getElementById('filter-department');
const filterOwner = document.getElementById('filter-owner');
const filterPillar = document.getElementById('filter-pillar');
const filterStatus = document.getElementById('filter-status');
const toggleRemovedBtn = document.getElementById('toggle-removed-btn');
const removedCountSpan = document.getElementById('removed-count');
const activeArchiveBanner = document.getElementById('active-archive-banner');
const archiveBannerCount = document.getElementById('archive-banner-count');
const openArchiveReportBtn = document.getElementById('open-archive-report-btn');
const clearArchiveViewBtn = document.getElementById('clear-archive-view-btn');
const resetStorageBtn = document.getElementById('reset-storage-btn');
const addProjectBtn = document.getElementById('add-project-btn');

// Attachments & Resource Link Modal Elements
const modalAttachmentsCount = document.getElementById('modal-attachments-count');
const modalAttachmentsList = document.getElementById('modal-attachments-list');
const dropZone = document.getElementById('drop-zone');
const formFileInput = document.getElementById('form-attachment-file-input');
const formAttLinkName = document.getElementById('form-att-link-name');
const formAttLinkUrl = document.getElementById('form-att-link-url');
const btnAddAttachmentLink = document.getElementById('btn-add-attachment-link');

// Attachment Viewer Modal Elements
const attViewerModal = document.getElementById('attachment-viewer-modal');
const attViewerTitle = document.getElementById('att-viewer-title');
const attViewerSubtitle = document.getElementById('att-viewer-subtitle');
const attViewerList = document.getElementById('att-viewer-list');
const attViewerClose = document.getElementById('att-viewer-close');
const attViewerDoneBtn = document.getElementById('att-viewer-done-btn');
const attViewerEditBtn = document.getElementById('att-viewer-edit-btn');

const metricCardQ1 = document.querySelector('.metric-card.metric-q1');
const metricCardQ2 = document.querySelector('.metric-card.metric-q2');
const metricCardQ3 = document.querySelector('.metric-card.metric-q3');
const metricCardQ4 = document.querySelector('.metric-card.metric-q4');

const boxQ1 = document.querySelector('.q1-box');
const boxQ2 = document.querySelector('.q2-box');
const boxQ3 = document.querySelector('.q3-box');
const boxQ4 = document.querySelector('.q4-box');

const cardsQ1 = document.getElementById('cards-q1');
const cardsQ2 = document.getElementById('cards-q2');
const cardsQ3 = document.getElementById('cards-q3');
const cardsQ4 = document.getElementById('cards-q4');
const allProjectsList = document.getElementById('all-projects-list');

const countQ1 = document.getElementById('count-q1');
const countQ2 = document.getElementById('count-q2');
const countQ3 = document.getElementById('count-q3');
const countQ4 = document.getElementById('count-q4');

const countBadgeQ1 = document.getElementById('count-badge-q1');
const countBadgeQ2 = document.getElementById('count-badge-q2');
const countBadgeQ3 = document.getElementById('count-badge-q3');
const countBadgeQ4 = document.getElementById('count-badge-q4');

// Project Edit / Add Modal Elements
const modal = document.getElementById('project-modal');
const modalClose = document.getElementById('modal-close');
const modalCancel = document.getElementById('modal-cancel');
const projectForm = document.getElementById('project-form');
const modalTitle = document.getElementById('modal-title');
const formId = document.getElementById('form-id');
const formTitle = document.getElementById('form-title');
const formOwner = document.getElementById('form-owner');
const ownerDropdownList = document.getElementById('owner-dropdown-list');
const ownerToggleBtn = document.getElementById('owner-toggle-btn');
const formNeedsDelegation = document.getElementById('form-needs-delegation');
const formDelegatedOwner = document.getElementById('form-delegated-owner');
const delegatedDropdownList = document.getElementById('delegated-dropdown-list');
const delegatedToggleBtn = document.getElementById('delegated-toggle-btn');
const formAssisting = document.getElementById('form-assisting');
const formTeamLeader = document.getElementById('form-team-leader');
const assistingDropdownList = document.getElementById('assisting-dropdown-list');
const assistingToggleBtn = document.getElementById('assisting-toggle-btn');
const formDepartment = document.getElementById('form-department');
const formDueDate = document.getElementById('form-due-date');
const formOwnerQuadrant = document.getElementById('form-owner-quadrant');
const formDelegatedQuadrant = document.getElementById('form-delegated-quadrant');
const formAssistingQuadrant = document.getElementById('form-assisting-quadrant');
const formQuadrant = document.getElementById('form-quadrant');
const formPillar = document.getElementById('form-pillar');
const formStatus = document.getElementById('form-status');
const formProgress = document.getElementById('form-progress');
const progressVal = document.getElementById('progress-val');
const formDescription = document.getElementById('form-description');
const formLink = document.getElementById('form-link');
const modalCompleteRemoveBtn = document.getElementById('modal-complete-remove-btn');
const modalRestoreBtn = document.getElementById('modal-restore-btn');

// Delegation Modal Elements
const delegateModal = document.getElementById('delegate-modal');
const delegateModalClose = document.getElementById('delegate-modal-close');
const delegateCancelBtn = document.getElementById('delegate-cancel-btn');
const delegateModalTitle = document.getElementById('delegate-modal-title');
const delegateModalSubtitle = document.getElementById('delegate-modal-subtitle');
const delegateCurrentStatus = document.getElementById('delegate-current-status');
const delegateFlagCheckbox = document.getElementById('delegate-flag-checkbox');
const delegateSearchInput = document.getElementById('delegate-search-input');
const delegatePicklist = document.getElementById('delegate-picklist');
const delegateRevertBtn = document.getElementById('delegate-revert-btn');

let currentDelegatingProjectId = null;

// Searchable Combobox for Owner/Lead in Project Edit Modal
function renderOwnerDropdown(filterText = '') {
  if (!ownerDropdownList) return;
  const query = filterText.toLowerCase().trim();
  const filtered = CIS_TEAM_MEMBERS.filter(m => 
    m.name.toLowerCase().includes(query) || (m.role && m.role.toLowerCase().includes(query))
  );

  ownerDropdownList.innerHTML = '';
  if (filtered.length === 0) {
    const li = document.createElement('li');
    li.className = 'combobox-option';
    li.style.color = '#94A3B8';
    li.textContent = `Use custom: "${filterText}"`;
    li.onmousedown = (e) => {
      e.preventDefault();
      formOwner.value = filterText;
      closeOwnerDropdown();
    };
    ownerDropdownList.appendChild(li);
    ownerDropdownList.style.display = 'block';
    return;
  }

  filtered.forEach(m => {
    const li = document.createElement('li');
    li.className = 'combobox-option';
    li.innerHTML = `
      <span>👤 ${escapeHTML(m.name)}</span>
      <span class="combobox-option-badge">${escapeHTML(m.role || 'Team')}</span>
    `;
    li.onmousedown = (e) => {
      e.preventDefault();
      formOwner.value = m.name;
      closeOwnerDropdown();
    };
    ownerDropdownList.appendChild(li);
  });
  ownerDropdownList.style.display = 'block';
}

function closeOwnerDropdown() {
  if (ownerDropdownList) ownerDropdownList.style.display = 'none';
}

if (formOwner) {
  formOwner.addEventListener('keydown', (event) => {
    if (event.key === 'Tab') closeOwnerDropdown();
  });

  formOwner.addEventListener('input', (e) => {
    renderOwnerDropdown(e.target.value);
  });

  formOwner.addEventListener('focus', () => {
    renderOwnerDropdown(formOwner.value);
  });
}

if (ownerToggleBtn) {
  ownerToggleBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (ownerDropdownList.style.display === 'block') {
      closeOwnerDropdown();
    } else {
      renderOwnerDropdown('');
      formOwner.focus();
    }
  });
}

// Searchable Combobox for Delegated Worker in Project Edit Modal (Uses same pick list as Owner/Lead)
function renderDelegatedDropdown(filterText = '') {
  if (!delegatedDropdownList) return;
  const query = filterText.toLowerCase().trim();
  const filtered = CIS_TEAM_MEMBERS.filter(m => 
    m.name.toLowerCase().includes(query) || (m.role && m.role.toLowerCase().includes(query))
  );

  delegatedDropdownList.innerHTML = '';

  // A task may remain unassigned while it needs delegation.
  const clearLi = document.createElement('li');
  clearLi.className = 'combobox-option';
  clearLi.style.color = '#64748B';
  clearLi.innerHTML = `
    <span>Clear Task Owner</span>
  `;
  clearLi.onmousedown = (e) => {
    e.preventDefault();
    formDelegatedOwner.value = '';
    closeDelegatedDropdown();
  };
  delegatedDropdownList.appendChild(clearLi);

  if (filtered.length === 0) {
    if (filterText.trim()) {
      const li = document.createElement('li');
      li.className = 'combobox-option';
      li.style.color = '#94A3B8';
      li.textContent = `Use custom: "${filterText}"`;
      li.onmousedown = (e) => {
        e.preventDefault();
        formDelegatedOwner.value = filterText;
        formDelegatedOwner.setCustomValidity('');
        formNeedsDelegation.checked = false;
        closeDelegatedDropdown();
      };
      delegatedDropdownList.appendChild(li);
    }
  } else {
    filtered.forEach(m => {
      const li = document.createElement('li');
      li.className = 'combobox-option';
      li.innerHTML = `
        <span>👤 ${escapeHTML(m.name)}</span>
        <span class="combobox-option-badge">${escapeHTML(m.role || 'Team')}</span>
      `;
      li.onmousedown = (e) => {
        e.preventDefault();
        formDelegatedOwner.value = m.name;
        formDelegatedOwner.setCustomValidity('');
        formNeedsDelegation.checked = false;
        closeDelegatedDropdown();
      };
      delegatedDropdownList.appendChild(li);
    });
  }

  delegatedDropdownList.style.display = 'block';
}

function closeDelegatedDropdown() {
  if (delegatedDropdownList) delegatedDropdownList.style.display = 'none';
}

if (formDelegatedOwner) {
  formDelegatedOwner.addEventListener('keydown', (event) => {
    if (event.key === 'Tab') closeDelegatedDropdown();
  });

  formDelegatedOwner.addEventListener('input', (e) => {
    renderDelegatedDropdown(e.target.value);
  });

  formDelegatedOwner.addEventListener('focus', () => {
    renderDelegatedDropdown(formDelegatedOwner.value);
  });
}

if (delegatedToggleBtn) {
  delegatedToggleBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (delegatedDropdownList.style.display === 'block') {
      closeDelegatedDropdown();
    } else {
      renderDelegatedDropdown('');
      formDelegatedOwner.focus();
    }
  });
}

// Searchable multi-select Combobox for Assisting Contributors (comma-separated)
function splitAssisting(v) {
  return (v || '').split(',').map(x => x.trim()).filter(Boolean);
}
function renderAssistingDropdown(filterText = '') {
  if (!assistingDropdownList) return;
  // Filter on the text after the last comma; earlier entries are already chosen
  const parts = (filterText || '').split(',');
  const current = parts[parts.length - 1].trim();
  const chosen = parts.slice(0, -1).map(x => x.trim()).filter(Boolean);
  const chosenLc = chosen.map(x => x.toLowerCase());
  const query = current.toLowerCase();
  const filtered = CIS_TEAM_MEMBERS.filter(m =>
    !chosenLc.includes(m.name.toLowerCase()) &&
    (m.name.toLowerCase().includes(query) || (m.role && m.role.toLowerCase().includes(query)))
  );
  const commit = (names) => {
    if (!formAssisting) return;
    formAssisting.value = names.length ? names.join(', ') + ', ' : '';
    formAssisting.focus();
    renderAssistingDropdown(formAssisting.value);
  };

  assistingDropdownList.innerHTML = '';

  const clearLi = document.createElement('li');
  clearLi.className = 'combobox-option';
  clearLi.style.color = '#64748B';
  clearLi.innerHTML = `
    <span>👥 None (Clear Assisting)</span>
    <span class="combobox-option-badge">Empty</span>
  `;
  clearLi.onmousedown = (e) => {
    e.preventDefault();
    if (formAssisting) formAssisting.value = '';
    closeAssistingDropdown();
  };
  assistingDropdownList.appendChild(clearLi);

  if (chosen.length) {
    const doneLi = document.createElement('li');
    doneLi.className = 'combobox-option';
    doneLi.innerHTML = `<span>✓ Done (${chosen.length} selected)</span><span class="combobox-option-badge">Close</span>`;
    doneLi.onmousedown = (e) => { e.preventDefault(); tidyAssisting(); closeAssistingDropdown(); };
    assistingDropdownList.appendChild(doneLi);
  }

  if (current && !filtered.some(m => m.name.toLowerCase() === query)) {
    const li = document.createElement('li');
    li.className = 'combobox-option';
    li.style.color = '#94A3B8';
    li.textContent = `Add custom: "${current}"`;
    li.onmousedown = (e) => { e.preventDefault(); commit([...chosen, current]); };
    assistingDropdownList.appendChild(li);
  }

  filtered.forEach(m => {
    const li = document.createElement('li');
    li.className = 'combobox-option';
    li.innerHTML = `
      <span>👥 ${escapeHTML(m.name)}</span>
      <span class="combobox-option-badge">${escapeHTML(m.role || 'Team')}</span>
    `;
    li.onmousedown = (e) => { e.preventDefault(); commit([...chosen, m.name]); };
    assistingDropdownList.appendChild(li);
  });

  assistingDropdownList.style.display = 'block';
}

// Drop trailing comma and duplicates when the field loses focus
function tidyAssisting() {
  if (!formAssisting) return;
  const seen = new Set();
  formAssisting.value = splitAssisting(formAssisting.value)
    .filter(n => { const k = n.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; })
    .join(', ');
}

function closeAssistingDropdown() {
  if (assistingDropdownList) assistingDropdownList.style.display = 'none';
}

if (formAssisting) {
  formAssisting.addEventListener('keydown', (event) => {
    if (event.key === 'Tab') closeAssistingDropdown();
  });

  formAssisting.addEventListener('input', (e) => {
    renderAssistingDropdown(e.target.value);
  });

  formAssisting.addEventListener('focus', () => {
    renderAssistingDropdown(formAssisting.value);
  });

  formAssisting.addEventListener('blur', () => { tidyAssisting(); });
}

if (assistingToggleBtn) {
  assistingToggleBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (assistingDropdownList.style.display === 'block') {
      closeAssistingDropdown();
    } else {
      renderAssistingDropdown(formAssisting ? formAssisting.value : '');
      if (formAssisting) formAssisting.focus();
    }
  });
}


document.addEventListener('click', (e) => {
  if (!e.target.closest('.combobox-wrapper')) {
    closeOwnerDropdown();
    closeDelegatedDropdown();
  }
});

if (formProgress) {
  formProgress.addEventListener('input', (e) => {
    progressVal.textContent = `${e.target.value}%`;
  });
}

// Delegation Modal Functionality
window.openDelegateModal = function(id) {
  const p = state.projects.find(item => item.id === id);
  if (!p) return;
  currentDelegatingProjectId = id;

  if (delegateModalTitle) {
    delegateModalTitle.textContent = `Delegate: ${p.title}`;
  }
  if (delegateModalSubtitle) {
    delegateModalSubtitle.textContent = `Choose the person responsible for carrying out the task.`;
  }
  
  if (delegateCurrentStatus) {
    if (p.delegatedOwner) {
      delegateCurrentStatus.innerHTML = `
        <div class="status-banner-content is-delegated">
          <span class="status-icon">🤝</span>
          <div>
            <div class="status-heading">Task Owner: <strong>${escapeHTML(p.delegatedOwner)}</strong></div>
            <div class="status-hint">Pick any coworker below to reassign, or clear delegation to return project to Rob Bagley.</div>
          </div>
        </div>
      `;
      if (delegateRevertBtn) delegateRevertBtn.style.display = 'inline-flex';
    } else {
      delegateCurrentStatus.innerHTML = `
        <div class="status-banner-content is-rob">
          <span class="status-icon">👤</span>
          <div>
            <div class="status-heading">Current Owner: <strong>Rob Bagley</strong> (Default / Assumed Owner)</div>
            <div class="status-hint">${p.needsDelegation ? '⚠️ Flagged as needing delegation. Select a coworker from the list below.' : 'Click any coworker from the list below to delegate this project.'}</div>
          </div>
        </div>
      `;
      if (delegateRevertBtn) delegateRevertBtn.style.display = 'none';
    }
  }

  if (delegateFlagCheckbox) {
    delegateFlagCheckbox.checked = !!p.needsDelegation;
  }
  if (delegateSearchInput) {
    delegateSearchInput.value = '';
  }
  renderDelegatePicklist('');

  if (delegateModal) {
    delegateModal.style.display = 'flex';
    setTimeout(() => {
      if (delegateSearchInput) delegateSearchInput.focus();
    }, 100);
  }
};

function closeDelegateModal() {
  if (delegateModal) delegateModal.style.display = 'none';
  currentDelegatingProjectId = null;
}

function renderDelegatePicklist(filterText = '') {
  if (!delegatePicklist) return;
  const query = filterText.toLowerCase().trim();
  
  const filtered = CIS_TEAM_MEMBERS.filter(m => 
    m.name.toLowerCase().includes(query) || (m.role && m.role.toLowerCase().includes(query))
  );

  delegatePicklist.innerHTML = '';
  if (filtered.length === 0) {
    delegatePicklist.innerHTML = `<li class="picklist-empty">No coworkers found matching "${escapeHTML(filterText)}"</li>`;
    return;
  }

  const p = state.projects.find(item => item.id === currentDelegatingProjectId);
  const currentDelegated = p ? p.delegatedOwner : '';

  filtered.forEach(m => {
    const isSelected = currentDelegated === m.name;
    const li = document.createElement('li');
    li.className = `picklist-item ${isSelected ? 'is-selected' : ''}`;
    
    li.innerHTML = `
      <div class="picklist-item-left">
        <span class="picklist-avatar">👤</span>
        <div class="picklist-names">
          <span class="picklist-name">${escapeHTML(m.name)}</span>
          <span class="picklist-role">${escapeHTML(m.role || 'Team Member')}</span>
        </div>
      </div>
      <div class="picklist-item-right">
        ${isSelected ? 
          '<span class="picklist-assigned-badge">Current Task Owner</span>' :
          '<span class="btn-select-coworker">Assign</span>'
        }
      </div>
    `;
    
    li.onclick = () => assignDelegation(currentDelegatingProjectId, m.name);
    delegatePicklist.appendChild(li);
  });
}

function assignDelegation(projectId, coworkerName) {
  const p = state.projects.find(item => item.id === projectId);
  if (!p) return;

  p.delegatedLead = coworkerName;
  p.delegatedOwner = coworkerName;
  p.needsDelegation = false;
  saveProjects();
  closeDelegateModal();
  render();
}

function clearDelegation(projectId) {
  const p = state.projects.find(item => item.id === projectId);
  if (!p) return;

  p.delegatedLead = '';
  p.delegatedOwner = '';
  if (delegateFlagCheckbox) {
    p.needsDelegation = delegateFlagCheckbox.checked;
  }
  saveProjects();
  closeDelegateModal();
  render();
}

if (delegateFlagCheckbox) {
  delegateFlagCheckbox.addEventListener('change', (e) => {
    const p = state.projects.find(item => item.id === currentDelegatingProjectId);
    if (p) {
      p.needsDelegation = e.target.checked;
      saveProjects();
      render();
    }
  });
}

if (delegateSearchInput) {
  delegateSearchInput.addEventListener('input', (e) => {
    renderDelegatePicklist(e.target.value);
  });
}

if (delegateModalClose) delegateModalClose.addEventListener('click', closeDelegateModal);
if (delegateCancelBtn) delegateCancelBtn.addEventListener('click', closeDelegateModal);
if (delegateRevertBtn) {
  delegateRevertBtn.addEventListener('click', () => {
    if (currentDelegatingProjectId) clearDelegation(currentDelegatingProjectId);
  });
}

// Switch Views
function switchView(viewName) {
  state.currentView = viewName;
  if (viewMatrixBtn) viewMatrixBtn.classList.toggle('active', viewName === 'matrix');
  if (viewKanbanBtn) viewKanbanBtn.classList.toggle('active', viewName === 'kanban');
  if (viewListBtn) viewListBtn.classList.toggle('active', viewName === 'list');
  render();
}

if (viewMatrixBtn) viewMatrixBtn.addEventListener('click', () => switchView('matrix'));
if (viewKanbanBtn) viewKanbanBtn.addEventListener('click', () => switchView('kanban'));
if (viewListBtn) viewListBtn.addEventListener('click', () => switchView('list'));

// "My Projects (Rob)" Quick Toggle (legacy support)
if (myProjectsBtn) {
  myProjectsBtn.addEventListener('click', () => {
    state.myProjectsOnly = !state.myProjectsOnly;
    if (state.myProjectsOnly) {
      myProjectsBtn.classList.add('active');
    } else {
      myProjectsBtn.classList.remove('active');
    }
    render();
  });
}

function updateAssignmentView(person, role) {
  state.userView = person;
  state.assignmentRole = person === 'all' ? 'all' : role;
  const url = new URL(window.location);
  if (window.location.protocol !== 'file:') {
    url.searchParams.delete('view');
    if (person === 'all') url.searchParams.delete('user');
    else url.searchParams.set('user', person);
    if (state.assignmentRole === 'all') url.searchParams.delete('role');
    else url.searchParams.set('role', state.assignmentRole);
    window.history.replaceState({}, '', url);
  }
  render();
}

userViewSelect.addEventListener('change', () => updateAssignmentView(userViewSelect.value, state.assignmentRole));
assignmentRoleSelect.addEventListener('change', () => updateAssignmentView(state.userView, assignmentRoleSelect.value));
if (clearUserViewBtn) clearUserViewBtn.addEventListener('click', () => updateAssignmentView('all', 'all'));


// "Needs Delegation" Quick Toggle
if (needsDelegationBtn) {
  needsDelegationBtn.addEventListener('click', () => {
    if (state.filterDelegation === 'needs_delegation') {
      state.filterDelegation = 'all';
      needsDelegationBtn.classList.remove('active');
    } else {
      state.filterDelegation = 'needs_delegation';
      needsDelegationBtn.classList.add('active');
    }
    render();
  });
}

// Toggle Removed / Completed Cards View
function updateArchiveBannerUI() {
  const count = getRemovedCount();
  if (state.showRemoved) {
    if (toggleRemovedBtn) {
      toggleRemovedBtn.classList.add('active');
      toggleRemovedBtn.innerHTML = `📦 Hide Archived (<span id="removed-count">${count}</span>)`;
    }
    if (activeArchiveBanner) {
      activeArchiveBanner.style.display = 'flex';
      if (archiveBannerCount) archiveBannerCount.textContent = count;
    }
  } else {
    if (toggleRemovedBtn) {
      toggleRemovedBtn.classList.remove('active');
      toggleRemovedBtn.innerHTML = `📦 Archived Projects (<span id="removed-count">${count}</span>)`;
    }
    if (activeArchiveBanner) {
      activeArchiveBanner.style.display = 'none';
    }
  }
}

if (toggleRemovedBtn) {
  toggleRemovedBtn.addEventListener('click', () => {
    state.showRemoved = !state.showRemoved;
    updateArchiveBannerUI();
    render();
  });
}

if (clearArchiveViewBtn) {
  clearArchiveViewBtn.addEventListener('click', () => {
    state.showRemoved = false;
    updateArchiveBannerUI();
    render();
  });
}

if (openArchiveReportBtn) {
  openArchiveReportBtn.addEventListener('click', () => {
    state.execSummaryScope = 'archived';
    window.openExecSummaryModal();
  });
}

function getRemovedCount() {
  return state.projects.filter(p => p.isRemoved).length;
}

function updateAssignmentPickers() {
  const people = new Map();
  const add = name => {
    const key = personKey(name);
    if (key && !people.has(key)) people.set(key, name.trim());
  };

  CIS_TEAM_MEMBERS.forEach(member => add(member.name));
  state.projects.forEach(project => Object.values(peopleOnCard(project)).flat().forEach(add));
  state.reportingLines.forEach(line => { add(line.manager); add(line.report); });
  if (state.userView !== 'all') add(state.userView);
  const names = [...people.values()].sort((left, right) => left.localeCompare(right));

  userViewSelect.replaceChildren(new Option('All Team Projects', 'all'),
    ...names.map(name => new Option(name, name)));
  userViewSelect.value = people.get(personKey(state.userView)) || 'all';
  assignmentRoleSelect.value = state.assignmentRole;
  assignmentRoleSelect.disabled = state.userView === 'all';
  document.getElementById('task-team-leader-list').replaceChildren(...names.map(name => new Option('', name)));
}

// Populate Owner Filter Dropdown with All CIS Team Members & Special Categories
function updateOwnerDropdown() {
  if (!filterOwner) return;
  const currentVal = filterOwner.value;
  const owners = new Set();
  
  // Add all official CIS team members
  CIS_TEAM_MEMBERS.forEach(m => owners.add(m.name));

  // Also include any custom owners, delegated leads, and assisting members
  state.projects.forEach(p => {
    if (p.owner) owners.add(p.owner.trim());
    if (p.teamLeader) owners.add(p.teamLeader.trim());
    if (p.delegatedOwner) owners.add(p.delegatedOwner.trim());
    if (p.delegatedLead) owners.add(p.delegatedLead.trim());
    if (p.assisting) {
      p.assisting.split(',').forEach(a => {
        if (a.trim()) owners.add(a.trim());
      });
    }
  });

  const sorted = Array.from(owners).sort((a, b) => a.localeCompare(b));
  
  filterOwner.innerHTML = `
    <option value="all">Any person</option>
    <option value="__needs_delegation__">⚠️ Needs Delegation (Unassigned)</option>
    <option value="__delegated__">🤝 All Delegated Projects</option>
    <option value="__rob_owned__">👤 Rob Owned Projects</option>
  `;

  sorted.forEach(owner => {
    const opt = document.createElement('option');
    opt.value = owner;
    opt.textContent = owner;
    if (owner === currentVal) opt.selected = true;
    filterOwner.appendChild(opt);
  });
}

function getDelegationBadge(p) {
  if (p.delegatedOwner) {
    return `<span class="badge badge-delegated" title="Delegated to coworker: ${escapeHTML(p.delegatedOwner)}">🤝 Delegated: ${escapeHTML(p.delegatedOwner)}</span>`;
  }
  if (p.needsDelegation) {
    return `<span class="badge badge-needs-delegation" title="Flagged: This project needs to be delegated to a coworker">⚠️ Needs Delegation</span>`;
  }
  return '';
}

function getOwnerDisplay(p) {
  const owner = p.owner || 'Unassigned';
  const lead = p.delegatedLead || p.delegatedOwner || '';
  const assisting = p.assisting || '';
  const teamLeader = p.teamLeader || '';
  const ownerQ = p.ownerQuadrant || p.quadrant || 'Q2';
  const leadQ = p.delegatedQuadrant || (lead ? 'Q1' : '');
  const assistingQ = p.assistingQuadrant || '';

  let html = `<div class="card-team-roles">`;
  html += `<span class="card-role-badge card-role-owner" title="Manager priority: ${ownerQ}">👤 <strong>Manager:</strong> ${escapeHTML(owner)} <span class="role-q-pill q-pill-${ownerQ.toLowerCase()}">${ownerQ}</span></span>`;
  if (teamLeader) {
    html += `<span class="card-role-badge card-role-lead"> <strong>Team Leader:</strong> ${escapeHTML(teamLeader)}</span>`;
  }
  if (lead) {
    html += `<span class="card-role-badge card-role-lead" title="Task Owner priority: ${leadQ || ownerQ}">🤝 <strong>Task Owner:</strong> ${escapeHTML(lead)}${leadQ ? ` <span class="role-q-pill q-pill-${leadQ.toLowerCase()}">${leadQ}</span>` : ''}</span>`;
  }
  if (assisting) {
    html += `<span class="card-role-badge card-role-assisting" title="Assisting Contributor perspective: ${assistingQ || 'Assisting'}">👥 <strong>Assisting:</strong> ${escapeHTML(assisting)}${assistingQ ? ` <span class="role-q-pill q-pill-${assistingQ.toLowerCase()}">${assistingQ}</span>` : ''}</span>`;
  }
  html += `</div>`;
  return html;
}

function getPillarBadge(pillar) {
  if (pillar === 'Capable') return '<span class="badge badge-pillar-capable" title="Developing professional competence and practical skills">🎓 Capable</span>';
  if (pillar === 'Trusted') return '<span class="badge badge-pillar-trusted" title="Developing spiritual integrity and moral character">✝️ Trusted</span>';
  if (pillar === 'Community') return '<span class="badge badge-pillar-community" title="Dedicated to strengthening Church, family, and community">🏛️ Church & Community</span>';
  return '';
}

function getStatusBadge(status) {
  if (status === 'Backlog') return '<span class="badge" style="background:#E2E8F0; color:#334155; font-weight:700;">📥 Backlog</span>';
  if (status === 'Active and Planning' || status === 'On Track') return '<span class="badge badge-status-ontrack">🟢 Active and Planning</span>';
  if (status === 'In Progress') return '<span class="badge badge-status-progress">🟡 In Progress</span>';
  if (status === 'Blocked') return '<span class="badge badge-status-blocked">🔴 Blocked</span>';
  if (status === 'Completed') return '<span class="badge badge-status-done">✅ Complete</span>';
  return `<span class="badge">${status}</span>`;
}

function getDepartmentBadge(dept) {
  if (!dept) return '';
  return `<span class="badge badge-dept" title="Department Category: ${escapeHTML(dept)}">🏢 ${escapeHTML(dept)}</span>`;
}

function getDueDateBadge(dueDate) {
  if (!dueDate) return '';
  
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const due = new Date(dueDate + 'T00:00:00');
  
  const diffTime = due.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  const options = { month: 'short', day: 'numeric' };
  const formatted = due.toLocaleDateString('en-US', options);

  let isSoon = false;
  let label = `📅 ${formatted}`;

  if (diffDays < 0) {
    isSoon = true;
    label = `⚠️ Overdue (${formatted})`;
  } else if (diffDays <= 7) {
    isSoon = true;
    label = `⏳ Due in ${diffDays}d (${formatted})`;
  }

  return `<span class="badge badge-due ${isSoon ? 'due-soon' : ''}" title="Target Due Date: ${dueDate}">${label}</span>`;
}

// Complete and Remove Action
window.completeAndRemoveProject = function(id) {
  const p = state.projects.find(item => item.id === id);
  if (!p) return;

  if (confirm(`Complete and archive "${p.title}"?`)) {
    p.progress = 100;
    p.status = 'Completed';
    p.isRemoved = true;
    p.completedDate = new Date().toISOString();
    saveProjects();
    updateArchiveBannerUI();
    render();
  }
};

// Restore Card Action
window.restoreProject = function(id) {
  const p = state.projects.find(item => item.id === id);
  if (!p) return;

  p.isRemoved = false;
  if (p.status === 'Completed') {
    p.status = 'In Progress';
    p.progress = 90;
  }
  saveProjects();
  updateArchiveBannerUI();
  render();
};

function render() {
  updateAssignmentPickers();
  updateOwnerDropdown();

  // Update removed badge count
  const removedCount = getRemovedCount();
  const countEl = document.getElementById('removed-count');
  if (countEl) countEl.textContent = removedCount;

  // Update needs-delegation count badge in toolbar
  const needsDelCount = state.projects.filter(p => !p.isRemoved && (p.needsDelegation && !p.delegatedOwner)).length;
  if (needsDelegationCountEl) needsDelegationCountEl.textContent = needsDelCount;

  const filtered = state.projects.filter(p => {
    // Visibility filter: hide removed unless showRemoved is active
    if (!state.showRemoved && p.isRemoved) return false;
    if (state.showRemoved && !p.isRemoved) return false;

    // Filter Mike's Report only
    if (state.filterMikesReportOnly && !p.inMikesReport) return false;

    // User Perspective View Filter
    if (!matchesUserView(p, state.userView)) return false;

    // "My Projects (Rob)": matches projects owned by Rob (i.e. not delegated to a coworker, or explicitly assigned to Rob)
    if (state.myProjectsOnly) {
      if (p.delegatedOwner && !p.delegatedOwner.toLowerCase().includes('rob')) {
        return false;
      }
      if (p.owner && !p.owner.toLowerCase().includes('rob') && p.delegatedOwner) {
        return false;
      }
    }

    // Quick Delegation Filter Toggle
    if (state.filterDelegation === 'needs_delegation') {
      if (!(p.needsDelegation && !p.delegatedOwner)) return false;
    }

    // Department filter
    if (state.filterDepartment !== 'all' && p.department !== state.filterDepartment) return false;

    // Owner / Delegation dropdown filter
    if (state.filterOwner === '__needs_delegation__') {
      if (!(p.needsDelegation && !p.delegatedOwner)) return false;
    } else if (state.filterOwner === '__delegated__') {
      if (!p.delegatedOwner) return false;
    } else if (state.filterOwner === '__rob_owned__') {
      if (p.delegatedOwner) return false;
    } else if (state.filterOwner !== 'all') {
      if (!matchesAssignment(p, state.filterOwner)) return false;
    }

    // Mission pillar filter
    if (state.filterPillar !== 'all' && p.pillar !== state.filterPillar) return false;

    // Status filter
    if (state.filterStatus !== 'all') {
      if (state.filterStatus === 'Active and Planning' || state.filterStatus === 'On Track') {
        if (p.status !== 'Active and Planning' && p.status !== 'On Track') return false;
      } else if (p.status !== state.filterStatus) {
        return false;
      }
    }

    // Search query
    if (state.searchQuery) {
      const q = state.searchQuery.toLowerCase();
      const matchTitle = (p.title || '').toLowerCase().includes(q);
      const matchOwner = (p.owner || '').toLowerCase().includes(q);
      const matchDelegated = (p.delegatedLead || p.delegatedOwner || '').toLowerCase().includes(q);
      const matchLeader = (p.teamLeader || '').toLowerCase().includes(q);
      const matchAssisting = (p.assisting || '').toLowerCase().includes(q);
      const matchDesc = (p.description || '').toLowerCase().includes(q);
      const matchDept = (p.department || '').toLowerCase().includes(q);
      if (!matchTitle && !matchOwner && !matchDelegated && !matchLeader && !matchAssisting && !matchDesc && !matchDept) return false;
    }
    return true;
  });

  const q1 = filtered.filter(p => getEffectiveQuadrant(p, state.userView) === 'Q1');
  const q2 = filtered.filter(p => getEffectiveQuadrant(p, state.userView) === 'Q2');
  const q3 = filtered.filter(p => getEffectiveQuadrant(p, state.userView) === 'Q3');
  const q4 = filtered.filter(p => getEffectiveQuadrant(p, state.userView) === 'Q4');

  countQ1.textContent = q1.length;
  countQ2.textContent = q2.length;
  countQ3.textContent = q3.length;
  countQ4.textContent = q4.length;

  countBadgeQ1.textContent = q1.length;
  countBadgeQ2.textContent = q2.length;
  countBadgeQ3.textContent = q3.length;
  countBadgeQ4.textContent = q4.length;

  // Update Mike's Report counter & toggle button state
  const totalMikesCount = state.projects.filter(p => !p.isRemoved && p.inMikesReport).length;
  if (mikesReportCountEl) mikesReportCountEl.textContent = totalMikesCount;
  if (mikesReportBtn) {
    if (state.filterMikesReportOnly) mikesReportBtn.classList.add('active');
    else mikesReportBtn.classList.remove('active');
  }

  // Update Active Quadrant Banner
  if (activeQuadrantBanner) {
    if (state.filterQuadrant !== 'all') {
      activeQuadrantBanner.style.display = 'flex';
      const quadLabels = {
        Q1: 'Q1: Urgent & Important (Do First)',
        Q2: 'Q2: Strategic Mission (Deep Focus)',
        Q3: 'Q3: Urgent & Routine (Delegate)',
        Q4: 'Q4: Low Priority (Triage)'
      };
      if (activeQuadrantBannerText) {
        activeQuadrantBannerText.textContent = `Showing ${quadLabels[state.filterQuadrant] || state.filterQuadrant} projects only`;
      }
    } else {
      activeQuadrantBanner.style.display = 'none';
    }
  }

  // Update Active User View Banner & Selector
  if (activeUserViewBanner) {
    if (state.userView && state.userView !== 'all') {
      activeUserViewBanner.style.display = 'flex';
      const count = filtered.length;
      const label = userViewSelect.selectedOptions[0]?.textContent || state.userView;
      const coverage = state.assignmentRole === 'manager' && !state.reportingAvailable
        ? ' · Direct-report list unavailable'
        : '';
      activeUserViewText.textContent = `${label} · ${assignmentRoleLabels[state.assignmentRole]} · ${count} shown${coverage}`;
    } else {
      activeUserViewBanner.style.display = 'none';
    }
  }

  // Sync Metric Card Active Indicator & Quadrant Dropdown
  [metricCardQ1, metricCardQ2, metricCardQ3, metricCardQ4].forEach(card => card && card.classList.remove('active-quadrant-filter'));
  if (state.filterQuadrant === 'Q1' && metricCardQ1) metricCardQ1.classList.add('active-quadrant-filter');
  if (state.filterQuadrant === 'Q2' && metricCardQ2) metricCardQ2.classList.add('active-quadrant-filter');
  if (state.filterQuadrant === 'Q3' && metricCardQ3) metricCardQ3.classList.add('active-quadrant-filter');
  if (state.filterQuadrant === 'Q4' && metricCardQ4) metricCardQ4.classList.add('active-quadrant-filter');

  if (filterQuadrantSelect && filterQuadrantSelect.value !== state.filterQuadrant) {
    filterQuadrantSelect.value = state.filterQuadrant;
  }

  if (state.currentView === 'matrix') {
    if (matrixView) matrixView.style.display = 'grid';
    if (kanbanView) kanbanView.style.display = 'none';
    if (listView) listView.style.display = 'none';

    const quadrantBoxes = { Q1: boxQ1, Q2: boxQ2, Q3: boxQ3, Q4: boxQ4 };
    if (state.filterQuadrant === 'all') {
      Object.values(quadrantBoxes).forEach(box => {
        if (box) {
          box.style.display = '';
          box.style.gridColumn = '';
        }
      });
    } else {
      Object.entries(quadrantBoxes).forEach(([key, box]) => {
        if (box) {
          if (key === state.filterQuadrant) {
            box.style.display = '';
            box.style.gridColumn = '1 / -1'; // Expand full width for selected quadrant
          } else {
            box.style.display = 'none';
          }
        }
      });
    }

    renderQuadrantCards(cardsQ1, q1, 'q1');
    renderQuadrantCards(cardsQ2, q2, 'q2');
    renderQuadrantCards(cardsQ3, q3, 'q3');
    renderQuadrantCards(cardsQ4, q4, 'q4');
  } else if (state.currentView === 'kanban') {
    if (matrixView) matrixView.style.display = 'none';
    if (kanbanView) kanbanView.style.display = 'grid';
    if (listView) listView.style.display = 'none';

    renderKanban(filtered);
  } else {
    if (matrixView) matrixView.style.display = 'none';
    if (kanbanView) kanbanView.style.display = 'none';
    if (listView) listView.style.display = 'block';

    // List view: filter list if a specific quadrant is selected
    const listItems = state.filterQuadrant === 'all'
      ? filtered
      : filtered.filter(p => getEffectiveQuadrant(p, state.userView) === state.filterQuadrant);
    renderList(allProjectsList, listItems);
  }
}


// Prompt Modal Elements
const promptModal = document.getElementById('prompt-modal');
const promptModalClose = document.getElementById('prompt-modal-close');
const promptModalTitle = document.getElementById('prompt-modal-title');
const promptModalSubtitle = document.getElementById('prompt-modal-subtitle');
const promptDocLink = document.getElementById('prompt-doc-link');
const promptCopyBtn = document.getElementById('prompt-copy-btn');
const promptContentPre = document.getElementById('prompt-content-pre');
const promptCopyFeedback = document.getElementById('prompt-copy-feedback');
const formPromptDoc = document.getElementById('form-prompt-doc');

let currentActivePromptText = '';

window.openPromptModal = async function(id) {
  const p = state.projects.find(item => item.id === id);
  if (!p) return;

  const docFile = p.promptDoc || `${p.id}.md`;
  const docUrl = `prompts/${docFile}`;

  promptModalTitle.textContent = `🚀 Prompt to Start: ${p.title}`;
  promptModalSubtitle.textContent = `Document: ${docFile} · OneDrive > AI PROJECTS > PROMPTS to Start Projects`;
  promptDocLink.href = docUrl;

  promptContentPre.textContent = 'Loading prompt document...';
  promptCopyFeedback.style.display = 'none';

  promptModal.style.display = 'flex';

  try {
    const res = await fetch(docUrl);
    if (res.ok) {
      const text = await res.text();
      currentActivePromptText = text;
      promptContentPre.textContent = text;
    } else {
      currentActivePromptText = `# Start Prompt: ${p.title}\n\nRole: AI Engineer / Developer\nProject: ${p.title}\nOwner: ${p.delegatedOwner || p.owner}\nStatus: ${p.status}\nDescription: ${p.description || ''}\n\n1. Review project requirements.\n2. Proceed with implementation.`;
      promptContentPre.textContent = currentActivePromptText;
    }
  } catch (err) {
    currentActivePromptText = `# Start Prompt: ${p.title}\n\nProject: ${p.title}\nDescription: ${p.description || ''}`;
    promptContentPre.textContent = currentActivePromptText;
  }
};

function closePromptModal() {
  if (promptModal) promptModal.style.display = 'none';
}

if (promptModalClose) promptModalClose.addEventListener('click', closePromptModal);

if (promptCopyBtn) {
  promptCopyBtn.addEventListener('click', () => {
    if (!currentActivePromptText) return;
    navigator.clipboard.writeText(currentActivePromptText).then(() => {
      promptCopyFeedback.style.display = 'inline-block';
      setTimeout(() => {
        promptCopyFeedback.style.display = 'none';
      }, 3500);
    }).catch(err => {
      console.error('Clipboard copy failed:', err);
    });
  });
}

function renderQuadrantCards(container, items, qClass) {
  container.innerHTML = '';
  if (items.length === 0) {
    container.innerHTML = '<div style="text-align: center; color: #94A3B8; padding: 2rem; font-size: 0.85rem; font-style: italic;">No projects in this quadrant</div>';
    return;
  }

  items.forEach(p => {
    const card = document.createElement('div');
    card.className = `project-card ${p.isRemoved ? 'card-archived' : ''} ${p.needsDelegation && !p.delegatedOwner ? 'card-needs-delegation' : ''}`;
    card.onclick = () => openEditModal(p.id);
    card.draggable = true;
    card.addEventListener('dragstart', (event) => {
      if (event.target !== card) return;
      event.dataTransfer.setData(MATRIX_PROJECT_TYPE, p.id);
      event.dataTransfer.effectAllowed = 'move';
      card.classList.add('is-dragging');
    });
    card.addEventListener('dragend', () => {
      card.classList.remove('is-dragging');
      document.querySelectorAll('#matrix-view .drag-over').forEach(zone => zone.classList.remove('drag-over'));
    });

    const attCount = p.attachments ? p.attachments.length : 0;
    const attBtnClass = attCount > 0 ? 'btn-card-attachments has-attachments' : 'btn-card-attachments';

    card.innerHTML = `
      <div class="card-top">
        <div class="card-badges">
          ${getDelegationBadge(p)}
          ${getDepartmentBadge(p.department)}
          ${getPillarBadge(p.pillar)}
          ${getStatusBadge(p.status)}
          ${getDueDateBadge(p.dueDate)}
        </div>
        ${getOwnerDisplay(p)}
      </div>
      <h3 class="card-title">${escapeHTML(p.title)}</h3>
      <p class="card-desc">${escapeHTML(p.description)}</p>
      
      <div class="progress-container">
        <div class="progress-track">
          <div class="progress-fill progress-fill-${qClass}" style="width: ${p.progress}%"></div>
        </div>
        <span class="progress-pct">${p.progress}%</span>
      </div>

      <div class="card-footer">
        <div class="card-actions-group">
          <button class="btn-card-mike ${p.inMikesReport ? 'active' : ''}" onclick="event.stopPropagation(); window.toggleCardMikesReport('${p.id}')" title="${p.inMikesReport ? 'Included in Mike Ray 1:1 Report (Click to remove)' : 'Click to include in Mike Ray 1:1 Report'}">
            ${p.inMikesReport ? '⭐ 1:1 Report' : '☆ Add to 1:1'}
          </button>
          <button class="${attBtnClass}" onclick="event.stopPropagation(); window.openAttachmentViewer('${p.id}')" title="${attCount} attached file(s) and links - click to view or add">
            📎 ${attCount > 0 ? `${attCount} ${attCount === 1 ? 'file' : 'files'}` : 'Attach'}
          </button>
          <button class="btn-start-prompt" onclick="event.stopPropagation(); openPromptModal('${p.id}')" title="View & run start prompt for this project">
            🚀 Start Prompt
          </button>
          <button class="btn-delegate ${p.delegatedOwner ? 'btn-delegate-assigned' : ''}" onclick="event.stopPropagation(); openDelegateModal('${p.id}')" title="Delegate to coworker or reassign">
            🤝 ${p.delegatedOwner ? 'Re-delegate' : 'Delegate'}
          </button>
          ${p.isRemoved ? 
            `<button class="btn-restore-card" onclick="event.stopPropagation(); restoreProject('${p.id}')">↩️ Restore</button>` :
            `<button class="btn-complete-remove" onclick="event.stopPropagation(); completeAndRemoveProject('${p.id}')">✅ Complete</button>`
          }
        </div>
        ${p.link ? `<a href="${p.link}" target="_blank" rel="noopener" class="card-link" onclick="event.stopPropagation()">Open Link ↗</a>` : ''}
      </div>
    `;
    container.appendChild(card);
  });
}

function renderList(container, items) {
  container.innerHTML = '';
  if (items.length === 0) {
    container.innerHTML = '<div style="text-align: center; color: #94A3B8; padding: 3rem;">No matching projects</div>';
    return;
  }

  items.forEach(p => {
    const card = document.createElement('div');
    card.className = `project-card ${p.isRemoved ? 'card-archived' : ''} ${p.needsDelegation && !p.delegatedOwner ? 'card-needs-delegation' : ''}`;
    card.onclick = () => openEditModal(p.id);

    const qClass = p.quadrant.toLowerCase();
    const attCount = p.attachments ? p.attachments.length : 0;
    const attBtnClass = attCount > 0 ? 'btn-card-attachments has-attachments' : 'btn-card-attachments';

    card.innerHTML = `
      <div class="card-top">
        <div class="card-badges">
          <span class="badge" style="background:#0F172A; color:#FFF; font-weight:800;">${p.quadrant}</span>
          ${getDelegationBadge(p)}
          ${getDepartmentBadge(p.department)}
          ${getPillarBadge(p.pillar)}
          ${getStatusBadge(p.status)}
          ${getDueDateBadge(p.dueDate)}
        </div>
        ${getOwnerDisplay(p)}
      </div>
      <h3 class="card-title">${escapeHTML(p.title)}</h3>
      <p class="card-desc">${escapeHTML(p.description)}</p>
      
      <div class="progress-container">
        <div class="progress-track">
          <div class="progress-fill progress-fill-${qClass}" style="width: ${p.progress}%"></div>
        </div>
        <span class="progress-pct">${p.progress}%</span>
      </div>

      <div class="card-footer">
        <div class="card-actions-group">
          <button class="btn-card-mike ${p.inMikesReport ? 'active' : ''}" onclick="event.stopPropagation(); window.toggleCardMikesReport('${p.id}')" title="${p.inMikesReport ? 'Included in Mike Ray 1:1 Report (Click to remove)' : 'Click to include in Mike Ray 1:1 Report'}">
            ${p.inMikesReport ? '⭐ 1:1 Report' : '☆ Add to 1:1'}
          </button>
          <button class="${attBtnClass}" onclick="event.stopPropagation(); window.openAttachmentViewer('${p.id}')" title="${attCount} attached file(s) and links - click to view or add">
            📎 ${attCount > 0 ? `${attCount} ${attCount === 1 ? 'file' : 'files'}` : 'Attach'}
          </button>
          <button class="btn-start-prompt" onclick="event.stopPropagation(); openPromptModal('${p.id}')" title="View & run start prompt for this project">
            🚀 Start Prompt
          </button>
          <button class="btn-delegate ${p.delegatedOwner ? 'btn-delegate-assigned' : ''}" onclick="event.stopPropagation(); openDelegateModal('${p.id}')" title="Delegate to coworker or reassign">
            🤝 ${p.delegatedOwner ? 'Re-delegate' : 'Delegate'}
          </button>
          ${p.isRemoved ? 
            `<button class="btn-restore-card" onclick="event.stopPropagation(); restoreProject('${p.id}')">↩️ Restore</button>` :
            `<button class="btn-complete-remove" onclick="event.stopPropagation(); completeAndRemoveProject('${p.id}')">✅ Complete</button>`
          }
        </div>
        ${p.link ? `<a href="${p.link}" target="_blank" rel="noopener" class="card-link" onclick="event.stopPropagation()">Open Resource ↗</a>` : ''}
      </div>
    `;
    container.appendChild(card);
  });
}

function renderKanban(filteredItems) {
  const colBacklog = document.getElementById('cards-kanban-backlog');
  const colOnTrack = document.getElementById('cards-kanban-on-track');
  const colInProgress = document.getElementById('cards-kanban-in-progress');
  const colBlocked = document.getElementById('cards-kanban-blocked');
  const colCompleted = document.getElementById('cards-kanban-completed');

  const countBacklog = document.getElementById('count-kanban-backlog');
  const countOnTrack = document.getElementById('count-kanban-on-track');
  const countInProgress = document.getElementById('count-kanban-in-progress');
  const countBlocked = document.getElementById('count-kanban-blocked');
  const countCompleted = document.getElementById('count-kanban-completed');

  // Respect quadrant filter if selected
  const items = state.filterQuadrant === 'all'
    ? filteredItems
    : filteredItems.filter(p => getEffectiveQuadrant(p, state.userView) === state.filterQuadrant);

  const groups = {
    'Backlog': [],
    'Active and Planning': [],
    'In Progress': [],
    'Blocked': [],
    'Completed': []
  };

  items.forEach(p => {
    const s = (p.status || '').trim();
    if (s === 'Backlog') {
      groups['Backlog'].push(p);
    } else if (s === 'In Progress') {
      groups['In Progress'].push(p);
    } else if (s === 'Blocked') {
      groups['Blocked'].push(p);
    } else if (s === 'Completed') {
      groups['Completed'].push(p);
    } else if (s === 'Active and Planning' || s === 'On Track') {
      groups['Active and Planning'].push(p);
    } else {
      if ((p.progress || 0) === 0) {
        groups['Backlog'].push(p);
      } else {
        groups['Active and Planning'].push(p);
      }
    }
  });

  if (countBacklog) countBacklog.textContent = groups['Backlog'].length;
  if (countOnTrack) countOnTrack.textContent = groups['Active and Planning'].length;
  if (countInProgress) countInProgress.textContent = groups['In Progress'].length;
  if (countBlocked) countBlocked.textContent = groups['Blocked'].length;
  if (countCompleted) countCompleted.textContent = groups['Completed'].length;

  renderKanbanColumnCards(colBacklog, groups['Backlog'], 'Backlog');
  renderKanbanColumnCards(colOnTrack, groups['Active and Planning'], 'Active and Planning');
  renderKanbanColumnCards(colInProgress, groups['In Progress'], 'In Progress');
  renderKanbanColumnCards(colBlocked, groups['Blocked'], 'Blocked');
  renderKanbanColumnCards(colCompleted, groups['Completed'], 'Completed');
}

function renderKanbanColumnCards(container, items, colStatus) {
  if (!container) return;
  container.innerHTML = '';

  if (items.length === 0) {
    container.innerHTML = '<div class="kanban-empty-state">No projects in this stage</div>';
    return;
  }

  items.forEach(p => {
    const card = document.createElement('div');
    card.className = `project-card kanban-card ${p.isRemoved ? 'card-archived' : ''} ${p.needsDelegation && !p.delegatedOwner ? 'card-needs-delegation' : ''}`;
    card.setAttribute('draggable', 'true');
    card.setAttribute('data-id', p.id);
    card.onclick = () => openEditModal(p.id);

    // Native Drag and Drop events
    card.addEventListener('dragstart', (e) => {
      e.dataTransfer.setData('text/plain', p.id);
      e.dataTransfer.effectAllowed = 'move';
      card.classList.add('is-dragging');
    });

    card.addEventListener('dragend', () => {
      card.classList.remove('is-dragging');
      document.querySelectorAll('.kanban-column-cards').forEach(el => el.classList.remove('drag-over'));
    });

    const effQ = getEffectiveQuadrant(p, state.userView);
    const qClass = (effQ || 'q4').toLowerCase();
    const attCount = p.attachments ? p.attachments.length : 0;
    const attBtnClass = attCount > 0 ? 'btn-card-attachments has-attachments' : 'btn-card-attachments';

    card.innerHTML = `
      <div class="card-top">
        <div class="card-badges">
          <span class="kanban-quadrant-tag tag-${qClass}" title="Perspective Quadrant: ${effQ}">${effQ}</span>
          ${getDelegationBadge(p)}
          ${getDepartmentBadge(p.department)}
          ${getPillarBadge(p.pillar)}
          ${getDueDateBadge(p.dueDate)}
        </div>
        ${getOwnerDisplay(p)}
      </div>

      <h3 class="card-title">${escapeHTML(p.title)}</h3>
      <p class="card-desc">${escapeHTML(p.description)}</p>

      <div class="progress-container">
        <div class="progress-track">
          <div class="progress-fill progress-fill-${qClass}" style="width: ${p.progress}%"></div>
        </div>
        <span class="progress-pct">${p.progress}%</span>
      </div>

      <div class="card-footer">
        <div class="card-actions-group">
          <button class="btn-card-mike ${p.inMikesReport ? 'active' : ''}" onclick="event.stopPropagation(); window.toggleCardMikesReport('${p.id}')" title="${p.inMikesReport ? 'Included in Mike Ray 1:1 Report (Click to remove)' : 'Click to include in Mike Ray 1:1 Report'}">
            ${p.inMikesReport ? '⭐ 1:1' : '☆ 1:1'}
          </button>
          <button class="${attBtnClass}" onclick="event.stopPropagation(); window.openAttachmentViewer('${p.id}')" title="${attCount} attached file(s) and links">
            📎 ${attCount > 0 ? `${attCount}` : '+'}
          </button>
          <button class="btn-start-prompt" onclick="event.stopPropagation(); openPromptModal('${p.id}')" title="View & run start prompt for this project">
            🚀
          </button>
          <button class="btn-delegate ${p.delegatedOwner ? 'btn-delegate-assigned' : ''}" onclick="event.stopPropagation(); openDelegateModal('${p.id}')" title="Delegate or reassign">
            🤝
          </button>
        </div>
        ${p.link ? `<a href="${p.link}" target="_blank" rel="noopener" class="card-link" onclick="event.stopPropagation()">Link ↗</a>` : ''}
      </div>

      <div class="kanban-card-move-bar" onclick="event.stopPropagation()">
        <span class="kanban-move-label">Stage:</span>
        <select class="kanban-move-select" onchange="window.moveProjectStatus('${p.id}', this.value)">
          <option value="Backlog" ${p.status === 'Backlog' ? 'selected' : ''}>📥 Backlog</option>
          <option value="Active and Planning" ${p.status === 'Active and Planning' || p.status === 'On Track' ? 'selected' : ''}>🟢 Active and Planning</option>
          <option value="In Progress" ${p.status === 'In Progress' ? 'selected' : ''}>🟡 In Progress</option>
          <option value="Blocked" ${p.status === 'Blocked' ? 'selected' : ''}>🔴 Blocked</option>
          <option value="Completed" ${p.status === 'Completed' ? 'selected' : ''}>✅ Completed</option>
        </select>
      </div>
    `;

    container.appendChild(card);
  });
}

const MATRIX_PROJECT_TYPE = 'application/x-key-projects-matrix-card';

function setupMatrixDragAndDrop() {
  document.querySelectorAll('#matrix-view .quadrant-box').forEach(zone => {
    const target = zone.querySelector('.quadrant-cards').id.replace('cards-', '').toUpperCase();
    zone.addEventListener('dragover', (event) => {
      if (!event.dataTransfer.types.includes(MATRIX_PROJECT_TYPE)) return;
      event.preventDefault();
      event.dataTransfer.dropEffect = 'move';
      zone.classList.add('drag-over');
    });
    zone.addEventListener('dragleave', (event) => {
      if (!zone.contains(event.relatedTarget)) zone.classList.remove('drag-over');
    });
    zone.addEventListener('drop', (event) => {
      zone.classList.remove('drag-over');
      if (!event.dataTransfer.types.includes(MATRIX_PROJECT_TYPE)) return;
      event.preventDefault();
      const id = event.dataTransfer.getData(MATRIX_PROJECT_TYPE);
      const project = state.projects.find(item => item.id === id);
      if (!project || getEffectiveQuadrant(project) === target) return;
      const field = quadrantField(project, state.userView);
      project[field] = target;
      if (field === 'ownerQuadrant') project.quadrant = target;
      saveProjects();
      render();
    });
  });
}

function setupKanbanDragAndDrop() {
  const columns = document.querySelectorAll('.kanban-column-cards');
  columns.forEach(col => {
    col.addEventListener('dragover', (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      col.classList.add('drag-over');
    });

    col.addEventListener('dragleave', (e) => {
      if (!col.contains(e.relatedTarget)) {
        col.classList.remove('drag-over');
      }
    });

    col.addEventListener('drop', (e) => {
      e.preventDefault();
      col.classList.remove('drag-over');
      const projectId = e.dataTransfer.getData('text/plain');
      const targetStatus = col.getAttribute('data-status');
      if (projectId && targetStatus) {
        window.moveProjectStatus(projectId, targetStatus);
      }
    });
  });
}

window.moveProjectStatus = function(projectId, targetStatus) {
  const p = state.projects.find(item => item.id === projectId);
  if (!p) return;
  if (p.status === targetStatus) return;

  const oldStatus = p.status;
  p.status = targetStatus;

  // Auto-adjust progress if moving to/from Completed
  if (targetStatus === 'Completed' && p.progress < 100) {
    p.progress = 100;
  } else if (oldStatus === 'Completed' && targetStatus !== 'Completed' && p.progress === 100) {
    p.progress = 75;
  }

  saveProjects();
  render();
};

function openEditModal(id) {
  const p = state.projects.find(item => item.id === id);
  if (!p) return;

  modalTitle.textContent = 'Update Key Project';
  formId.value = p.id;
  formTitle.value = p.title;
  formOwner.value = p.owner || '';
  formTeamLeader.value = p.teamLeader || '';
  formDelegatedOwner.setCustomValidity('');
  if (formNeedsDelegation) formNeedsDelegation.checked = !!p.needsDelegation;
  if (formDelegatedOwner) formDelegatedOwner.value = p.delegatedLead || p.delegatedOwner || '';
  if (formAssisting) formAssisting.value = p.assisting || '';
  formDepartment.value = p.department || 'Career Mentor';
  formDueDate.value = p.dueDate || '';

  const ownerQ = p.ownerQuadrant || p.quadrant || 'Q2';
  const delQ = p.delegatedQuadrant || (p.delegatedOwner ? 'Q1' : '');
  const assistQ = p.assistingQuadrant || '';

  if (formOwnerQuadrant) formOwnerQuadrant.value = ownerQ;
  if (formDelegatedQuadrant) formDelegatedQuadrant.value = delQ;
  if (formAssistingQuadrant) formAssistingQuadrant.value = assistQ;
  if (formQuadrant) formQuadrant.value = ownerQ;

  formPillar.value = p.pillar;
  formStatus.value = (p.status === 'On Track') ? 'Active and Planning' : (p.status || 'Active and Planning');
  formProgress.value = p.progress;
  progressVal.textContent = `${p.progress}%`;
  formDescription.value = p.description || '';
  formLink.value = p.link || '';
  if (formPromptDoc) formPromptDoc.value = p.promptDoc || `${p.id}.md`;
  if (formInMikesReport) formInMikesReport.checked = !!p.inMikesReport;

  // Initialize attachments in modal
  currentModalAttachments = JSON.parse(JSON.stringify(p.attachments || []));
  renderModalAttachmentsList();

  if (p.isRemoved) {
    modalCompleteRemoveBtn.style.display = 'none';
    modalRestoreBtn.style.display = 'inline-flex';
    modalRestoreBtn.onclick = () => {
      restoreProject(p.id);
      closeModal();
    };
  } else {
    modalCompleteRemoveBtn.style.display = 'inline-flex';
    modalRestoreBtn.style.display = 'none';
    modalCompleteRemoveBtn.onclick = () => {
      completeAndRemoveProject(p.id);
      closeModal();
    };
  }

  startProjectModalSnapshot();
  modal.style.display = 'flex';
}

function openAddModal() {
  modalTitle.textContent = 'Add Key Project';
  formId.value = '';
  formTitle.value = '';
  formOwner.value = '';
  formTeamLeader.value = '';
  formDelegatedOwner.setCustomValidity('');
  if (formNeedsDelegation) formNeedsDelegation.checked = false;
  if (formDelegatedOwner) formDelegatedOwner.value = '';
  if (formAssisting) formAssisting.value = '';
  formDepartment.value = 'Career Mentor';
  
  // Default due date to 30 days out
  const d = new Date();
  d.setDate(d.getDate() + 30);
  formDueDate.value = d.toISOString().split('T')[0];

  if (formOwnerQuadrant) formOwnerQuadrant.value = 'Q2';
  if (formDelegatedQuadrant) formDelegatedQuadrant.value = 'Q1';
  if (formAssistingQuadrant) formAssistingQuadrant.value = '';
  if (formQuadrant) formQuadrant.value = 'Q2';

  formPillar.value = 'Capable';
  formStatus.value = 'Active and Planning';
  formProgress.value = 50;
  progressVal.textContent = '50%';
  formDescription.value = '';
  formLink.value = '';
  if (formPromptDoc) formPromptDoc.value = '';
  if (formInMikesReport) formInMikesReport.checked = false;

  // Reset attachments for new project
  currentModalAttachments = [];
  renderModalAttachmentsList();

  modalCompleteRemoveBtn.style.display = 'none';
  modalRestoreBtn.style.display = 'none';

  startProjectModalSnapshot();
  modal.style.display = 'flex';
}

const unsavedModal = document.getElementById('unsaved-changes-modal');
const unsavedYes = document.getElementById('unsaved-save-yes');
const unsavedNo = document.getElementById('unsaved-save-no');
const unsavedKeepEditing = document.getElementById('unsaved-keep-editing');
let initialModalSnapshot = null;
let unsavedReturnFocus = null;

function getProjectModalSnapshot() {
  const value = (el) => (el ? el.value : '');
  return JSON.stringify([
    value(formId),
    value(formTitle),
    value(formOwner),
    value(formOwnerQuadrant),
    value(formTeamLeader),
    typeof formTeamLeaderQuadrant !== 'undefined' ? value(formTeamLeaderQuadrant) : '',
    value(formDelegatedOwner),
    value(formDelegatedQuadrant),
    typeof splitAssisting === 'function' ? splitAssisting(value(formAssisting)).join(', ') : value(formAssisting),
    value(formAssistingQuadrant),
    Boolean(formNeedsDelegation && formNeedsDelegation.checked),
    value(formQuadrant),
    value(formDepartment),
    value(formDueDate),
    value(formPillar),
    value(formStatus),
    String(value(formProgress)),
    value(formDescription),
    value(formLink),
    value(formPromptDoc),
    Boolean(formInMikesReport && formInMikesReport.checked),
    value(formAttLinkName),
    value(formAttLinkUrl),
    currentModalAttachments.map(({ id, name, type, url, size }) => ({
      id,
      name,
      type,
      url: url || '',
      size: size || 0
    }))
  ]);
}

function startProjectModalSnapshot() {
  if (formAttLinkName) formAttLinkName.value = '';
  if (formAttLinkUrl) formAttLinkUrl.value = '';
  initialModalSnapshot = getProjectModalSnapshot();
}

function isProjectModalDirty() {
  return initialModalSnapshot !== null && getProjectModalSnapshot() !== initialModalSnapshot;
}

function hideUnsavedPrompt(restoreFocus) {
  if (!unsavedModal || unsavedModal.hidden) return;
  unsavedModal.hidden = true;
  modal.inert = false;
  const previous = unsavedReturnFocus;
  unsavedReturnFocus = null;
  if (restoreFocus) {
    if (previous && previous.isConnected && modal.contains(previous)) previous.focus();
    if (!modal.contains(document.activeElement)) modalClose.focus();
  }
}

function closeModal() {
  hideUnsavedPrompt(false);
  modal.style.display = 'none';
  initialModalSnapshot = null;
  closeOwnerDropdown();
  closeDelegatedDropdown();
  closeAssistingDropdown();
}

function requestProjectModalClose() {
  if (modal.style.display !== 'flex' || (unsavedModal && !unsavedModal.hidden)) return;
  if (!isProjectModalDirty()) {
    closeModal();
    return;
  }
  unsavedReturnFocus = document.activeElement;
  modal.inert = true;
  unsavedModal.hidden = false;
  unsavedYes.focus();
}

function onBackdropClick(overlay, action) {
  if (!overlay) return;
  let start = null;
  let endedOnBackdrop = false;
  overlay.addEventListener('pointerdown', (e) => {
    start = e.button === 0 && e.target === overlay ? e.pointerId : null;
    endedOnBackdrop = false;
  });
  overlay.addEventListener('pointerup', (e) => {
    endedOnBackdrop = start === e.pointerId && e.target === overlay;
  });
  overlay.addEventListener('pointercancel', () => {
    start = null;
    endedOnBackdrop = false;
  });
  overlay.addEventListener('click', (e) => {
    const dismiss = endedOnBackdrop && e.target === overlay;
    start = null;
    endedOnBackdrop = false;
    if (dismiss) action();
  });
}

modalClose.addEventListener('click', requestProjectModalClose);
modalCancel.addEventListener('click', requestProjectModalClose);
addProjectBtn.addEventListener('click', openAddModal);

if (unsavedYes) {
  unsavedYes.addEventListener('click', () => {
    hideUnsavedPrompt(true);
    projectForm.requestSubmit();
  });
}
if (unsavedNo) {
  unsavedNo.addEventListener('click', closeModal);
}
if (unsavedKeepEditing) {
  unsavedKeepEditing.addEventListener('click', () => hideUnsavedPrompt(true));
}
onBackdropClick(modal, requestProjectModalClose);
onBackdropClick(unsavedModal, () => hideUnsavedPrompt(true));

document.addEventListener('keydown', (e) => {
  if (modal.style.display !== 'flex') return;
  if (e.key === 'Escape') {
    e.preventDefault();
    e.stopImmediatePropagation();
    if (e.repeat) return;
    if (!unsavedModal || unsavedModal.hidden) requestProjectModalClose();
    else hideUnsavedPrompt(true);
  } else if (e.key === 'Tab' && unsavedModal && !unsavedModal.hidden) {
    const buttons = [unsavedKeepEditing, unsavedNo, unsavedYes].filter(Boolean);
    if (!buttons.length) return;
    const index = buttons.indexOf(document.activeElement);
    const next = index < 0
      ? (e.shiftKey ? buttons.length - 1 : 0)
      : (index + (e.shiftKey ? -1 : 1) + buttons.length) % buttons.length;
    e.preventDefault();
    buttons[next].focus();
  }
}, true);

formDelegatedOwner.addEventListener('input', () => formDelegatedOwner.setCustomValidity(''));
formNeedsDelegation.addEventListener('change', () => formDelegatedOwner.setCustomValidity(''));

projectForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const id = formId.value;
  if (!id && !formNeedsDelegation.checked && !formDelegatedOwner.value.trim()) {
    formDelegatedOwner.setCustomValidity('Choose the Task Owner or flag Needs Delegation.');
    formDelegatedOwner.reportValidity();
    return;
  }
  formDelegatedOwner.setCustomValidity('');
  const teamLeader = formTeamLeader.value.trim();
  const delegatedVal = formDelegatedOwner ? formDelegatedOwner.value.trim() : '';
  const ownerQVal = formOwnerQuadrant ? formOwnerQuadrant.value : (formQuadrant ? formQuadrant.value : 'Q2');
  const delegatedQVal = formDelegatedQuadrant ? formDelegatedQuadrant.value : '';
  const assistingQVal = formAssistingQuadrant ? formAssistingQuadrant.value : '';
  const statusVal = formStatus ? formStatus.value : 'Active and Planning';
  const needsDelVal = formNeedsDelegation ? formNeedsDelegation.checked : (ownerQVal === 'Q3' || !!delegatedVal);

  if (id) {
    // Edit existing project
    const p = state.projects.find(item => item.id === id);
    if (p) {
      p.title = formTitle.value;
      p.owner = formOwner.value.trim();
      p.teamLeader = teamLeader;
      p.delegatedLead = delegatedVal;
      p.delegatedOwner = delegatedVal;
      p.assisting = formAssisting ? formAssisting.value.trim() : '';
      p.needsDelegation = needsDelVal;
      p.department = formDepartment.value;
      p.dueDate = formDueDate.value;
      p.quadrant = ownerQVal;
      p.ownerQuadrant = ownerQVal;
      p.delegatedQuadrant = delegatedQVal;
      p.assistingQuadrant = assistingQVal;
      p.pillar = formPillar.value;
      p.status = statusVal;
      p.progress = parseInt(formProgress.value, 10);
      p.description = formDescription.value;
      p.link = formLink.value;
      p.inMikesReport = formInMikesReport ? formInMikesReport.checked : false;
      p.attachments = currentModalAttachments;
    }
  } else {
    // Add New project
    const newProj = {
      id: 'proj-' + Date.now(),
      title: formTitle.value,
      owner: formOwner.value.trim(),
      teamLeader,
      delegatedLead: delegatedVal,
      delegatedOwner: delegatedVal,
      assisting: formAssisting ? formAssisting.value.trim() : '',
      needsDelegation: needsDelVal,
      department: formDepartment.value,
      dueDate: formDueDate.value,
      quadrant: ownerQVal,
      ownerQuadrant: ownerQVal,
      delegatedQuadrant: delegatedQVal,
      assistingQuadrant: assistingQVal,
      pillar: formPillar.value,
      status: statusVal,
      progress: parseInt(formProgress.value, 10),
      description: formDescription.value,
      link: formLink.value,
      promptDoc: (formPromptDoc && formPromptDoc.value.trim()) ? formPromptDoc.value.trim() : 'prompt.md',
      inMikesReport: formInMikesReport ? formInMikesReport.checked : false,
      attachments: currentModalAttachments,
      isRemoved: false,
      milestones: []
    };
    state.projects.unshift(newProj);
  }

  saveProjects();
  closeModal();
  render();
});

// Attachment Helpers and Handlers
function getAttachmentIcon(att) {
  if (att.type === 'link') {
    const url = (att.url || '').toLowerCase();
    if (url.includes('github')) return '💻';
    if (url.includes('instructure') || url.includes('canvas')) return '🎓';
    if (url.includes('sharepoint') || url.includes('onedrive')) return '☁️';
    if (url.includes('peoplegrove')) return '🤝';
    return '🔗';
  }
  const name = (att.name || '').toLowerCase();
  if (name.endsWith('.pdf')) return '📕';
  if (name.endsWith('.png') || name.endsWith('.jpg') || name.endsWith('.jpeg') || name.endsWith('.webp') || name.endsWith('.gif')) return '🖼️';
  if (name.endsWith('.xlsx') || name.endsWith('.xls') || name.endsWith('.csv')) return '📊';
  if (name.endsWith('.docx') || name.endsWith('.doc')) return '📝';
  if (name.endsWith('.md') || name.endsWith('.txt')) return '📄';
  if (name.endsWith('.zip') || name.endsWith('.tar') || name.endsWith('.gz')) return '📦';
  return '📎';
}

function formatBytes(bytes) {
  if (!bytes || bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
}

let currentModalAttachments = [];

function renderModalAttachmentsList() {
  if (!modalAttachmentsList) return;
  modalAttachmentsList.innerHTML = '';
  if (modalAttachmentsCount) modalAttachmentsCount.textContent = currentModalAttachments.length;

  if (currentModalAttachments.length === 0) {
    modalAttachmentsList.innerHTML = '<div class="empty-attachments-msg">No attachments yet. Drop files or add links below.</div>';
    return;
  }

  currentModalAttachments.forEach(att => {
    const chip = document.createElement('div');
    chip.className = 'attachment-item-chip';
    const icon = getAttachmentIcon(att);
    const meta = att.type === 'link' ? 'Cloud Link' : formatBytes(att.size);

    chip.innerHTML = `
      <div class="attachment-chip-left">
        <span class="attachment-chip-icon">${icon}</span>
        <span class="attachment-chip-name" title="${escapeHTML(att.name)}">${escapeHTML(att.name)}</span>
        <span class="attachment-chip-meta">(${meta})</span>
      </div>
      <div class="attachment-chip-actions">
        ${att.type === 'link' ? 
          `<a href="${att.url}" target="_blank" rel="noopener" class="btn-att-action">Open ↗</a>` :
          `<button type="button" class="btn-att-action" onclick="window.downloadAttachment('${att.id}')">Download ⬇</button>`
        }
        <button type="button" class="btn-att-remove" onclick="window.removeModalAttachment('${att.id}')" title="Remove attachment">✕</button>
      </div>
    `;
    modalAttachmentsList.appendChild(chip);
  });
}

window.removeModalAttachment = function(attId) {
  currentModalAttachments = currentModalAttachments.filter(a => a.id !== attId);
  renderModalAttachmentsList();
};

window.downloadAttachment = async function(attId) {
  let item = currentModalAttachments.find(a => a.id === attId);
  if (!item) {
    for (const p of state.projects) {
      if (p.attachments) {
        item = p.attachments.find(a => a.id === attId);
        if (item) break;
      }
    }
  }
  if (!item) return;

  if (item.dataUrl) {
    const a = document.createElement('a');
    a.href = item.dataUrl;
    a.download = item.name || 'attachment';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    return;
  }

  const stored = await getIDBAttachment(item.id);
  if (stored && stored.dataUrl) {
    const a = document.createElement('a');
    a.href = stored.dataUrl;
    a.download = stored.name || 'attachment';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  } else if (item.url) {
    window.open(item.url, '_blank');
  }
};

function handleFilesSelected(fileList) {
  Array.from(fileList).forEach(file => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const dataUrl = e.target.result;
      const att = {
        id: 'att-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5),
        name: file.name,
        type: 'file',
        size: file.size,
        mimeType: file.type || 'application/octet-stream',
        dataUrl: dataUrl,
        dateAdded: new Date().toISOString()
      };
      saveIDBAttachment(att);
      currentModalAttachments.push(att);
      renderModalAttachmentsList();
    };
    reader.readAsDataURL(file);
  });
}

if (dropZone && formFileInput) {
  ['dragenter', 'dragover'].forEach(name => {
    dropZone.addEventListener(name, (e) => {
      e.preventDefault();
      dropZone.classList.add('drag-over');
    });
  });
  ['dragleave', 'drop'].forEach(name => {
    dropZone.addEventListener(name, (e) => {
      e.preventDefault();
      dropZone.classList.remove('drag-over');
    });
  });
  dropZone.addEventListener('drop', (e) => {
    const files = e.dataTransfer.files;
    if (files && files.length > 0) handleFilesSelected(files);
  });
  formFileInput.addEventListener('change', (e) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFilesSelected(e.target.files);
      e.target.value = '';
    }
  });
}

if (btnAddAttachmentLink && formAttLinkUrl) {
  btnAddAttachmentLink.addEventListener('click', () => {
    let url = (formAttLinkUrl.value || '').trim();
    if (!url) {
      alert('Please provide a valid URL for the attachment.');
      return;
    }
    if (!url.startsWith('http://') && !url.startsWith('https://') && !url.startsWith('/')) {
      url = 'https://' + url;
    }
    let name = (formAttLinkName.value || '').trim();
    if (!name) {
      try {
        const u = new URL(url);
        name = u.hostname + u.pathname;
      } catch (e) {
        name = url;
      }
    }
    currentModalAttachments.push({
      id: 'att-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5),
      name: name,
      type: 'link',
      url: url,
      dateAdded: new Date().toISOString()
    });
    formAttLinkName.value = '';
    formAttLinkUrl.value = '';
    renderModalAttachmentsList();
  });
}

// Attachment Viewer Modal Logic
let currentViewerProjectId = null;

window.openAttachmentViewer = function(projectId) {
  const p = state.projects.find(item => item.id === projectId);
  if (!p) return;
  currentViewerProjectId = projectId;
  if (attViewerTitle) attViewerTitle.textContent = p.title;
  const atts = p.attachments || [];
  if (attViewerSubtitle) {
    attViewerSubtitle.textContent = `${atts.length} attached document(s), assets, and cloud links`;
  }

  if (attViewerList) {
    attViewerList.innerHTML = '';
    if (atts.length === 0) {
      attViewerList.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 2.5rem 1rem; color: #94A3B8;">
          <span style="font-size: 2.5rem; display: block; margin-bottom: 0.5rem;">📎</span>
          <p style="font-size: 0.95rem; font-weight: 600; color: #475569; margin-bottom: 0.25rem;">No attachments added yet</p>
          <p style="font-size: 0.8rem; margin-bottom: 1rem;">Upload project PDFs, spreadsheets, screenshots, or link OneDrive documents.</p>
          <button type="button" class="btn btn-primary btn-sm" onclick="closeAttachmentViewer(); openEditModal('${p.id}')">➕ Add First Attachment</button>
        </div>
      `;
    } else {
      atts.forEach(att => {
        const card = document.createElement('div');
        card.className = 'viewer-att-card';
        const icon = getAttachmentIcon(att);
        const metaText = att.type === 'link' ? 'Cloud Resource / Web Link' : formatBytes(att.size);
        const dateText = att.dateAdded ? new Date(att.dateAdded).toLocaleDateString() : '';
        card.innerHTML = `
          <div class="viewer-att-top">
            <span class="viewer-att-icon">${icon}</span>
            <div class="viewer-att-info">
              <div class="viewer-att-name">${escapeHTML(att.name)}</div>
              <div class="viewer-att-meta">${metaText}${dateText ? ' • ' + dateText : ''}</div>
            </div>
          </div>
          <div class="viewer-att-actions">
            ${att.type === 'link' ? 
              `<a href="${att.url}" target="_blank" rel="noopener" class="viewer-att-btn viewer-att-btn-primary">Open Link ↗</a>` :
              `<button type="button" class="viewer-att-btn viewer-att-btn-primary" onclick="window.downloadAttachment('${att.id}')">Download ⬇</button>`
            }
          </div>
        `;
        attViewerList.appendChild(card);
      });
    }
  }

  if (attViewerEditBtn) {
    attViewerEditBtn.onclick = () => {
      closeAttachmentViewer();
      openEditModal(projectId);
    };
  }
  if (attViewerModal) attViewerModal.style.display = 'flex';
};

function closeAttachmentViewer() {
  if (attViewerModal) attViewerModal.style.display = 'none';
  currentViewerProjectId = null;
}

if (attViewerClose) attViewerClose.addEventListener('click', closeAttachmentViewer);
if (attViewerDoneBtn) attViewerDoneBtn.addEventListener('click', closeAttachmentViewer);
if (attViewerModal) {
  attViewerModal.addEventListener('click', (e) => {
    if (e.target === attViewerModal) closeAttachmentViewer();
  });
}

resetStorageBtn.addEventListener('click', () => {
  if (confirm('Reset to standard canonical project defaults with updated delegation states?')) {
    state.projects = JSON.parse(JSON.stringify(DEFAULT_PROJECTS));
    saveProjects();
    render();
  }
});

searchInput.addEventListener('input', (e) => {
  state.searchQuery = e.target.value;
  render();
});

filterDepartment.addEventListener('change', (e) => {
  state.filterDepartment = e.target.value;
  render();
});

filterOwner.addEventListener('change', (e) => {
  state.filterOwner = e.target.value;
  render();
});

filterPillar.addEventListener('change', (e) => {
  state.filterPillar = e.target.value;
  render();
});

filterStatus.addEventListener('change', (e) => {
  state.filterStatus = e.target.value;
  render();
});

if (filterQuadrantSelect) {
  filterQuadrantSelect.addEventListener('change', (e) => {
    state.filterQuadrant = e.target.value;
    render();
  });
}

function toggleQuadrantFilter(q) {
  state.filterQuadrant = (state.filterQuadrant === q) ? 'all' : q;
  render();
}

if (metricCardQ1) metricCardQ1.addEventListener('click', () => toggleQuadrantFilter('Q1'));
if (metricCardQ2) metricCardQ2.addEventListener('click', () => toggleQuadrantFilter('Q2'));
if (metricCardQ3) metricCardQ3.addEventListener('click', () => toggleQuadrantFilter('Q3'));
if (metricCardQ4) metricCardQ4.addEventListener('click', () => toggleQuadrantFilter('Q4'));

function escapeHTML(str) {
  if (!str) return '';
  return String(str).replace(/[&<>'"]/g, 
    tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
  );
}

// Initial render & drag-and-drop setup
render();
setupMatrixDragAndDrop();
setupKanbanDragAndDrop();

// Mike's Report Card Toggle Handler
window.toggleCardMikesReport = function(id) {
  const p = state.projects.find(item => item.id === id);
  if (!p) return;
  p.inMikesReport = !p.inMikesReport;
  saveProjects();
  render();
};

if (mikesReportBtn) {
  mikesReportBtn.addEventListener('click', () => {
    state.filterMikesReportOnly = !state.filterMikesReportOnly;
    render();
  });
}

if (clearQuadrantBannerBtn) {
  clearQuadrantBannerBtn.addEventListener('click', () => {
    state.filterQuadrant = 'all';
    render();
  });
}

// Executive Summary & Mike Ray 1:1 Report Modal Elements
const execSummaryModal = document.getElementById('exec-summary-modal');
const execSummaryClose = document.getElementById('exec-summary-close');
const summaryScopeMikes = document.getElementById('summary-scope-mikes');
const summaryScopeAll = document.getElementById('summary-scope-all');
const summaryScopeArchived = document.getElementById('summary-scope-archived');
const summaryMikesCountEl = document.getElementById('summary-mikes-count');
const summaryAllCountEl = document.getElementById('summary-all-count');
const summaryArchivedCountEl = document.getElementById('summary-archived-count');
const summaryCopyMdBtn = document.getElementById('summary-copy-md-btn');
const summaryPrintBtn = document.getElementById('summary-print-btn');
const summaryCopyFeedback = document.getElementById('summary-copy-feedback');
const summaryRenderedPreview = document.getElementById('summary-rendered-preview');

let currentActiveSummaryMarkdown = '';

function getExecutiveSummaryItems() {
  if (state.execSummaryScope === 'archived') {
    return state.projects.filter(p => p.isRemoved);
  }
  const nonArchived = state.projects.filter(p => !p.isRemoved);
  if (state.execSummaryScope === 'mikes') {
    return nonArchived.filter(p => p.inMikesReport);
  }
  return nonArchived;
}

function generateExecutiveSummaryMarkdown(items) {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  if (state.execSummaryScope === 'archived') {
    let md = `# Completed & Archived Projects Report\n`;
    md += `**Date:** ${today}\n`;
    md += `**Prepared by:** Rob Bagley, Associate Director Career Services\n`;
    md += `**Portfolio:** Key Projects - Career Services v1.0\n`;
    md += `**Scope:** 📦 Completed & Archived Projects (${items.length} projects)\n\n`;
    md += `---\n\n`;

    md += `## Archive Summary\n`;
    md += `- **Total Completed & Archived Projects:** ${items.length}\n`;
    md += `- **Completion Status:** 100% Completed\n\n`;
    md += `---\n\n`;

    if (items.length === 0) {
      md += `*No completed or archived projects recorded.*\n`;
    } else {
      md += `### Archived Project Records (${items.length})\n\n`;
      items.forEach(p => {
        const owner = p.delegatedOwner ? `${p.delegatedOwner} (Delegated by Rob)` : (p.owner || 'Rob Bagley');
        md += `#### ${p.title}\n`;
        md += `- **Status:** Completed (100%)\n`;
        md += `- **Lead / Owner:** ${owner}\n`;
        md += `- **Department & Pillar:** ${p.department} · ${p.pillar || 'General'}\n`;
        if (p.completedDate) md += `- **Completed Date:** ${new Date(p.completedDate).toLocaleDateString('en-US')}\n`;
        if (p.dueDate) md += `- **Target Due Date:** ${p.dueDate}\n`;
        if (p.description) md += `- **Summary:** ${p.description}\n`;
        if (p.link) md += `- **Reference Link:** ${p.link}\n`;
        md += `\n`;
      });
    }
    return md;
  }

  const q1 = items.filter(p => p.quadrant === 'Q1');
  const q2 = items.filter(p => p.quadrant === 'Q2');
  const q3 = items.filter(p => p.quadrant === 'Q3');
  const q4 = items.filter(p => p.quadrant === 'Q4');

  let md = `# Director 1:1 Briefing · Mike Ray\n`;
  md += `**Date:** ${today}\n`;
  md += `**Prepared by:** Rob Bagley, Associate Director Career Services\n`;
  md += `**Portfolio:** Key Projects - Career Services v1.0\n`;
  md += `**Scope:** ${state.execSummaryScope === 'mikes' ? "Mike's 1:1 Focus Items" : 'All Active Key Projects'} (${items.length} projects)\n\n`;
  md += `---\n\n`;

  md += `## Executive Snapshot\n`;
  md += `- **Q1 Immediate Fires & Deadlines (Do First):** ${q1.length} project(s)\n`;
  md += `- **Q2 Strategic Mission & Core AI Systems (Deep Focus):** ${q2.length} project(s)\n`;
  md += `- **Q3 Delegated Operations & DevOps Requests:** ${q3.length} project(s)\n`;
  md += `- **Q4 Low Priority / Triage:** ${q4.length} project(s)\n\n`;
  md += `---\n\n`;

  function formatSection(title, list) {
    if (list.length === 0) return `### ${title}\n*No items in this category.*\n\n`;
    let s = `### ${title} (${list.length})\n\n`;
    list.forEach(p => {
      const owner = p.delegatedOwner ? `${p.delegatedOwner} (Delegated by Rob)` : (p.owner || 'Rob Bagley');
      s += `#### ${p.title}\n`;
      s += `- **Status:** ${p.status} (${p.progress}%)\n`;
      s += `- **Lead / Owner:** ${owner}\n`;
      s += `- **Department & Pillar:** ${p.department} · ${p.pillar || 'General'}\n`;
      if (p.dueDate) s += `- **Target Milestone:** ${p.dueDate}\n`;
      if (p.description) s += `- **Summary:** ${p.description}\n`;
      if (p.link) s += `- **Reference Link:** ${p.link}\n`;
      s += `\n`;
    });
    return s;
  }

  md += formatSection('Q1: Urgent & Important · Immediate Fires & Deadlines', q1);
  md += formatSection('Q2: Strategic Mission · Deep Learning, AI Systems & Curriculum', q2);
  md += formatSection('Q3: Urgent & Routine · Delegated Operations & DevOps Intake', q3);
  if (q4.length > 0) {
    md += formatSection('Q4: Low Priority · Triage & Deprioritized', q4);
  }

  md += `## Discussion Topics & Decisions for Mike Ray\n`;
  md += `1. **Resource Allocation & Delegation:** Review status of delegated team members and student employees.\n`;
  md += `2. **Milestones & Blockers:** Confirm timeline on upcoming Q1 critical deliverables.\n`;
  md += `3. **Strategic AI Alignment:** Next steps on Ensign AI tools, student readiness, and curriculum integration.\n`;

  return md;
}

function renderExecutiveSummaryHTML(items) {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  if (state.execSummaryScope === 'archived') {
    return `
      <div class="briefing-header" style="border-left: 4px solid #DC2626;">
        <div class="briefing-title">📦 Completed &amp; Archived Projects Report</div>
        <div class="briefing-meta">
          <strong>Date:</strong> ${today} &nbsp;|&nbsp; 
          <strong>Prepared By:</strong> Rob Bagley, Associate Director Career Services &nbsp;|&nbsp;
          <strong>Scope:</strong> 📦 Completed &amp; Archived (${items.length} items)
        </div>
      </div>

      <div class="briefing-stat-row">
        <div class="briefing-stat-card" style="border-color:#FCA5A5;">
          <div class="briefing-stat-num" style="color:#DC2626;">${items.length}</div>
          <div class="briefing-stat-lbl">Archived Projects</div>
        </div>
        <div class="briefing-stat-card" style="border-color:#86EFAC;">
          <div class="briefing-stat-num" style="color:#16A34A;">100%</div>
          <div class="briefing-stat-lbl">Completion Rate</div>
        </div>
      </div>

      <div class="briefing-section">
        <div class="briefing-section-title" style="color:#DC2626;">
          <span>📦 Completed &amp; Archived Project Records</span>
          <span>${items.length} item(s)</span>
        </div>
        ${items.length === 0 ? '<p style="color:#94A3B8; font-style:italic; font-size:0.85rem; padding: 0.5rem 0;">No completed or archived projects found.</p>' : 
          items.map(p => {
            const owner = p.delegatedOwner ? `<span style="color:#007150; font-weight:700;">🤝 ${escapeHTML(p.delegatedOwner)}</span> (Delegated)` : `<span>👤 ${escapeHTML(p.owner || 'Rob Bagley')}</span>`;
            return `
              <div class="briefing-item" style="border-left: 3px solid #DC2626;">
                <div class="briefing-item-top">
                  <span class="briefing-item-title">${escapeHTML(p.title)}</span>
                  <span class="badge" style="background:#DCFCE7; color:#166534; font-weight:700;">✅ Completed</span>
                </div>
                <p class="briefing-item-desc">${escapeHTML(p.description || 'No detailed description provided.')}</p>
                <div class="briefing-item-meta">
                  <span><strong>Task Owner:</strong> ${owner}</span>
                  <span><strong>Dept:</strong> ${escapeHTML(p.department)}</span>
                  <span><strong>Pillar:</strong> ${escapeHTML(p.pillar || 'General')}</span>
                  ${p.dueDate ? `<span><strong>Target Due:</strong> ${p.dueDate}</span>` : ''}
                  ${p.link ? `<a href="${p.link}" target="_blank" rel="noopener" style="color:#0284C7; font-weight:600; text-decoration:underline;">Resource ↗</a>` : ''}
                </div>
              </div>
            `;
          }).join('')
        }
      </div>
    `;
  }

  const q1 = items.filter(p => p.quadrant === 'Q1');
  const q2 = items.filter(p => p.quadrant === 'Q2');
  const q3 = items.filter(p => p.quadrant === 'Q3');
  const q4 = items.filter(p => p.quadrant === 'Q4');

  function renderItemsHTML(list, qClass) {
    if (list.length === 0) return '<p style="color:#94A3B8; font-style:italic; font-size:0.85rem; padding: 0.5rem 0;">No active projects in this section.</p>';
    return list.map(p => {
      const owner = p.delegatedOwner ? `<span style="color:#007150; font-weight:700;">🤝 ${escapeHTML(p.delegatedOwner)}</span> (Delegated)` : `<span>👤 ${escapeHTML(p.owner || 'Rob Bagley')}</span>`;
      return `
        <div class="briefing-item ${qClass}">
          <div class="briefing-item-top">
            <span class="briefing-item-title">${escapeHTML(p.title)}</span>
            ${getStatusBadge(p.status)}
          </div>
          <p class="briefing-item-desc">${escapeHTML(p.description || 'No detailed description provided.')}</p>
          <div class="briefing-item-meta">
            <span><strong>Task Owner:</strong> ${owner}</span>
            <span><strong>Dept:</strong> ${escapeHTML(p.department)}</span>
            <span><strong>Progress:</strong> ${p.progress}%</span>
            ${p.dueDate ? `<span><strong>Due:</strong> ${p.dueDate}</span>` : ''}
          </div>
        </div>
      `;
    }).join('');
  }

  return `
    <div class="briefing-header">
      <div class="briefing-title">Executive Briefing · Director Mike Ray</div>
      <div class="briefing-meta">
        <strong>Date:</strong> ${today} &nbsp;|&nbsp; 
        <strong>Prepared By:</strong> Rob Bagley, Associate Director Career Services &nbsp;|&nbsp;
        <strong>Scope:</strong> ${state.execSummaryScope === 'mikes' ? "⭐ Mike's 1:1 Selected Items" : '🌐 All Key Projects'} (${items.length} items)
      </div>
    </div>

    <div class="briefing-stat-row">
      <div class="briefing-stat-card">
        <div class="briefing-stat-num" style="color:var(--q1-color);">${q1.length}</div>
        <div class="briefing-stat-lbl">Q1 Urgent Fires</div>
      </div>
      <div class="briefing-stat-card">
        <div class="briefing-stat-num" style="color:var(--q2-color);">${q2.length}</div>
        <div class="briefing-stat-lbl">Q2 Strategic Mission</div>
      </div>
      <div class="briefing-stat-card">
        <div class="briefing-stat-num" style="color:var(--q3-color);">${q3.length}</div>
        <div class="briefing-stat-lbl">Q3 Delegated Ops</div>
      </div>
      <div class="briefing-stat-card">
        <div class="briefing-stat-num" style="color:var(--q4-color);">${q4.length}</div>
        <div class="briefing-stat-lbl">Q4 Triage</div>
      </div>
    </div>

    <div class="briefing-section">
      <div class="briefing-section-title" style="color:var(--q1-color);">
        <span>🔴 Q1: Urgent &amp; Important · Immediate Fires &amp; Critical Deadlines</span>
        <span>${q1.length} item(s)</span>
      </div>
      ${renderItemsHTML(q1, 'item-q1')}
    </div>

    <div class="briefing-section">
      <div class="briefing-section-title" style="color:var(--q2-color);">
        <span>🟢 Q2: Strategic Mission · Deep Learning, AI Systems &amp; Curriculum</span>
        <span>${q2.length} item(s)</span>
      </div>
      ${renderItemsHTML(q2, 'item-q2')}
    </div>

    <div class="briefing-section">
      <div class="briefing-section-title" style="color:var(--q3-color);">
        <span>🟡 Q3: Urgent &amp; Routine · Delegated Operations &amp; DevOps Intake</span>
        <span>${q3.length} item(s)</span>
      </div>
      ${renderItemsHTML(q3, 'item-q3')}
    </div>

    ${q4.length > 0 ? `
    <div class="briefing-section">
      <div class="briefing-section-title" style="color:var(--q4-color);">
        <span>⚪ Q4: Low Priority · Triage &amp; Deprioritized</span>
        <span>${q4.length} item(s)</span>
      </div>
      ${renderItemsHTML(q4, 'item-q4')}
    </div>
    ` : ''}

    <div class="briefing-section" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:6px; padding:1rem; margin-top:1.5rem;">
      <h4 style="font-size:0.95rem; font-weight:700; color:#0F172A; margin-bottom:0.5rem;">📌 Discussion Topics for 1:1 Meeting with Mike Ray</h4>
      <ul style="padding-left:1.25rem; font-size:0.85rem; color:#334155; line-height:1.6;">
        <li><strong>Active Blockers &amp; Deadlines:</strong> Review status of urgent Q1 deliverables and Canvas/gradebook updates.</li>
        <li><strong>Coworker Delegation &amp; DevOps:</strong> Review projects delegated to Rodrigo, Karla, and the Career Mentor team.</li>
        <li><strong>AI Tools &amp; Student Readiness:</strong> Review deployment progress on PathwayU, ENS 101, and local model infrastructure.</li>
      </ul>
    </div>
  `;
}

window.openExecSummaryModal = function() {
  const nonArchived = state.projects.filter(p => !p.isRemoved);
  const mikesCount = nonArchived.filter(p => p.inMikesReport).length;
  const allCount = nonArchived.length;
  const archivedCount = state.projects.filter(p => p.isRemoved).length;

  if (summaryMikesCountEl) summaryMikesCountEl.textContent = mikesCount;
  if (summaryAllCountEl) summaryAllCountEl.textContent = allCount;
  if (summaryArchivedCountEl) summaryArchivedCountEl.textContent = archivedCount;

  // Update Scope Buttons
  [summaryScopeMikes, summaryScopeAll, summaryScopeArchived].forEach(btn => {
    if (btn) btn.classList.remove('active');
  });

  if (state.execSummaryScope === 'mikes' && summaryScopeMikes) {
    summaryScopeMikes.classList.add('active');
  } else if (state.execSummaryScope === 'archived' && summaryScopeArchived) {
    summaryScopeArchived.classList.add('active');
  } else if (summaryScopeAll) {
    summaryScopeAll.classList.add('active');
  }

  const items = getExecutiveSummaryItems();
  currentActiveSummaryMarkdown = generateExecutiveSummaryMarkdown(items);

  if (summaryRenderedPreview) {
    summaryRenderedPreview.innerHTML = renderExecutiveSummaryHTML(items);
  }

  if (summaryCopyFeedback) summaryCopyFeedback.style.display = 'none';
  if (execSummaryModal) execSummaryModal.style.display = 'flex';
};

if (execSummaryBtn) {
  execSummaryBtn.addEventListener('click', () => {
    window.openExecSummaryModal();
  });
}

if (execSummaryClose) {
  execSummaryClose.addEventListener('click', () => {
    if (execSummaryModal) execSummaryModal.style.display = 'none';
  });
}

if (execSummaryModal) {
  execSummaryModal.addEventListener('click', (e) => {
    if (e.target === execSummaryModal) execSummaryModal.style.display = 'none';
  });
}

if (summaryScopeMikes) {
  summaryScopeMikes.addEventListener('click', () => {
    state.execSummaryScope = 'mikes';
    window.openExecSummaryModal();
  });
}

if (summaryScopeAll) {
  summaryScopeAll.addEventListener('click', () => {
    state.execSummaryScope = 'all';
    window.openExecSummaryModal();
  });
}

if (summaryScopeArchived) {
  summaryScopeArchived.addEventListener('click', () => {
    state.execSummaryScope = 'archived';
    window.openExecSummaryModal();
  });
}

if (summaryCopyMdBtn) {
  summaryCopyMdBtn.addEventListener('click', () => {
    if (!currentActiveSummaryMarkdown) return;
    navigator.clipboard.writeText(currentActiveSummaryMarkdown).then(() => {
      if (summaryCopyFeedback) {
        summaryCopyFeedback.style.display = 'inline-block';
        setTimeout(() => {
          summaryCopyFeedback.style.display = 'none';
        }, 3500);
      }
    }).catch(err => console.error('Failed to copy executive summary:', err));
  });
}

if (summaryPrintBtn) {
  summaryPrintBtn.addEventListener('click', () => {
    if (summaryViewRendered && summaryMarkdownPreview && summaryMarkdownPreview.style.display !== 'none') {
      summaryViewRendered.click();
    }
    window.print();
  });
}

// ---- Shared sync (Studio server). Falls back to localStorage-only if no server/passcode. ----
(function sharedSync() {
  const known = new Map(); // id -> { json, updatedAt } as last seen on server
  let pushing = false, dirty = false, online = false;
  const stripTs = p => { const { updatedAt, ...rest } = p; return rest; };

  async function api(pathname, opts) {
    const res = await fetch(pathname, Object.assign({ credentials: 'same-origin', cache: 'no-store' }, opts));
    if (res.status === 401) { location.reload(); throw new Error('auth'); }
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return res.json();
  }
  function applyServer(rows) {
    const byId = new Map(state.projects.map(p => [p.id, p]));
    const next = [];
    let changed = false;
    for (const r of rows) {
      const local = byId.get(r.id);
      const k = known.get(r.id);
      const body = stripTs(r);
      const bodyJson = JSON.stringify(body);
      const localDirty = local && k && JSON.stringify(local) !== k.json;
      if (local && localDirty) { next.push(local); byId.delete(r.id); continue; } // keep unsynced local edit, push below
      if (!k || k.updatedAt !== r.updatedAt) { if (!local || JSON.stringify(local) !== bodyJson) changed = true; }
      known.set(r.id, { json: bodyJson, updatedAt: r.updatedAt });
      next.push(body); byId.delete(r.id);
    }
    // local-only projects (created offline / not pushed yet) stay and get pushed
    byId.forEach(p => next.unshift(p));
    if (changed) { state.projects = next; try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); } catch (e) {} render(); }
    else state.projects = next;
  }
  async function pull() {
    if (pushing) return;
    const rows = await api('api/projects?rows=1');
    online = true;
    applyServer(rows);
  }
  async function push() {
    if (pushing) { dirty = true; return; }
    const changed = state.projects.filter(p => { const k = known.get(p.id); return !k || k.json !== JSON.stringify(p); });
    if (!changed.length) return;
    pushing = true;
    try {
      const payload = changed.map(p => Object.assign({}, p, { updatedAt: (known.get(p.id) || {}).updatedAt }));
      const out = await api('api/sync', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ projects: payload }) });
      for (const r of out.results) {
        if (r.conflict) { known.set(r.id, { json: JSON.stringify(stripTs(r.server)), updatedAt: r.server.updatedAt }); const i = state.projects.findIndex(p => p.id === r.id); if (i >= 0) state.projects[i] = stripTs(r.server); }
        else { const p = state.projects.find(x => x.id === r.id); if (p) known.set(r.id, { json: JSON.stringify(p), updatedAt: r.updatedAt }); }
      }
      if (out.results.some(r => r.conflict)) render();
    } catch (e) { console.warn('Shared sync push failed; kept locally', e); }
    pushing = false;
    if (dirty) { dirty = false; push(); }
  }
  const origSave = saveProjects;
  saveProjects = function () { origSave(); if (online) push(); };
  (async () => {
    api('api/team-reporting').then(reporting => {
      state.reportingAvailable = reporting.available === true;
      state.reportingLines = Array.isArray(reporting.lines) ? reporting.lines : [];
      render();
    }).catch(() => { /* Reporting lines are available only from the shared server. */ });
    try { await pull(); await push(); } catch (e) { console.warn('Shared server unavailable; using local data only', e); return; }
    setInterval(() => { pull().catch(() => {}); }, 30000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) pull().catch(() => {}); });
  })();
})();
