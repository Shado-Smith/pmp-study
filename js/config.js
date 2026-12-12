// Exam and plan settings. Change the exam here, never in the code.
export const CONFIG = {
  app: { name: 'PMP Coach', key: 'pmp' },
  exam: { code: 'PMP', name: 'PMI Project Management Professional', outline: 'Exam Content Outline 2026 (in effect from July 2026)', date: '2027-06-30' },
  plan: { start: '2026-12-14', targetHours: 150, dailyGoalMin: 45, floorMin: 15, checkinCards: 3 },
  domains: [
    { n: 1, name: 'People', w: 33 },
    { n: 2, name: 'Process', w: 41 },
    { n: 3, name: 'Business Environment', w: 26 }
  ],
  // The 26 tasks of the 2026 PMP Exam Content Outline. Ids are domain.task.
  objectives: {
    '1.1': 'Develop a common vision',
    '1.2': 'Manage conflicts',
    '1.3': 'Lead the project team',
    '1.4': 'Engage stakeholders',
    '1.5': 'Align stakeholder expectations',
    '1.6': 'Manage stakeholder expectations',
    '1.7': 'Help ensure knowledge transfer',
    '1.8': 'Plan and manage communication',
    '2.1': 'Develop an integrated project management plan and plan delivery',
    '2.2': 'Develop and manage project scope',
    '2.3': 'Help ensure value-based delivery',
    '2.4': 'Plan and manage resources',
    '2.5': 'Plan and manage procurement',
    '2.6': 'Plan and manage finance',
    '2.7': 'Plan and optimize quality',
    '2.8': 'Plan and manage schedule',
    '2.9': 'Evaluate project status',
    '2.10': 'Manage project closure',
    '3.1': 'Define and establish project governance',
    '3.2': 'Plan and manage project compliance',
    '3.3': 'Manage and control changes',
    '3.4': 'Remove impediments and manage issues',
    '3.5': 'Plan and manage risk',
    '3.6': 'Continuous improvement',
    '3.7': 'Support organizational change',
    '3.8': 'Evaluate external business environment changes'
  },
  // Study order: build the plan first (scope, schedule, money, value, risk, change),
  // then delivery, then people, then the wider business environment.
  order: ['2.1', '2.2', '2.8', '2.6', '2.3', '3.5', '3.3', '2.4', '2.5', '2.7', '2.9', '2.10',
          '1.3', '1.2', '1.1', '1.4', '1.5', '1.6', '1.8', '1.7',
          '3.1', '3.2', '3.4', '3.6', '3.7', '3.8'],
  // PMI needs 35 contact hours of project management education before you apply.
  course: { name: '35-hour PMP prep course', hours: 35 },
  banks: ['data/questions/bank-1.json', 'data/questions/bank-2.json', 'data/questions/bank-3.json', 'data/questions/bank-4.json',
          'data/questions/bank-5.json', 'data/questions/bank-6.json', 'data/questions/bank-7.json', 'data/questions/bank-8.json'],
  read: { title: 'PMI PMP Exam Content Outline 2026', url: 'https://www.pmi.org/-/media/pmi/documents/public/pdf/certifications/new-pmp-examination-content-outline-2026.pdf' },
  tokenUrl: 'https://github.com/settings/personal-access-tokens/new'
};
