export const DASHBOARD_CARDS_CONFIG = [
  {
    group: 'projects',
    groupLabel: '專案',
    items: [
      { key: 'totalProjects', label: '專案數量' },
      { key: 'completedProjects', label: '已完成' },
      { key: 'developingProjects', label: '開發中' },
    ],
  },
  {
    group: 'skills',
    groupLabel: '技能',
    items: [
      { key: 'totalSkills', label: '總技能數' },
      { key: 'publicSkills', label: '公共庫' },
      { key: 'personalSkills', label: '個人庫' },
    ],
  },
  {
    group: 'experiences',
    groupLabel: '經歷',
    items: [{ key: 'careerDuration', label: '工作年資' }],
  },
] as const

export const DASHBOARD_CHART_CONFIG = [
  {
    key: 'projectStatus',
    label: '專案狀態',
    items: [
      { status: 'completed', label: '已完成', color: 'bg-green-500' },
      { status: 'developing', label: '開發中', color: 'bg-sky-500' },
      { status: 'testing', label: '測試中', color: 'bg-violet-500' },
      { status: 'maintenance', label: '維護中', color: 'bg-slate-500' },
      { status: 'planning', label: '規劃中', color: 'bg-amber-500' },
    ],
  },
  {
    key: 'projectSkills',
    label: '專案技術',
    colors: ['bg-sky-800', 'bg-sky-500', 'bg-sky-400', 'bg-sky-300', 'bg-sky-200'],
  },
] as const
