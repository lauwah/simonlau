// ECMD Framework Data Definition
// Simplified with Simple English

export type ECMDStage = 'engage' | 'create' | 'manage' | 'design';
export type ECMDLevel = 'basic' | 'proficient' | 'advanced';
export type ECMDCellStatus = 'completed' | 'in-progress' | 'not-started';

export interface ECMDCell {
  stage: ECMDStage;
  level: ECMDLevel;
  titleZh: string;
  titleEn: string;
  descriptionZh: string;
  descriptionEn: string;
  icon: string;
  examples: string[];
}

export interface ECMDProgress {
  stage: ECMDStage;
  level: ECMDLevel;
  recordCount: number;
  status: ECMDCellStatus;
}

// ECMD Stages
export const ECMD_STAGES = {
  engage: {
    nameZh: '問',
    nameEn: 'Ask',
    fullNameEn: 'Engaging with AI',
    icon: '🔍',
    color: '#fbbf24', // yellow
  },
  create: {
    nameZh: '用',
    nameEn: 'Use',
    fullNameEn: 'Creating with AI',
    icon: '⚙️',
    color: '#ec4899', // pink
  },
  manage: {
    nameZh: '管',
    nameEn: 'Manage',
    fullNameEn: 'Managing AI',
    icon: '🛡️',
    color: '#06b6d4', // cyan
  },
  design: {
    nameZh: '造',
    nameEn: 'Build',
    fullNameEn: 'Designing AI',
    icon: '🏗️',
    color: '#a855f7', // purple
  },
} as const;

// ECMD Levels
export const ECMD_LEVELS = {
  basic: {
    nameZh: '基礎',
    nameEn: 'Basic',
    color: '#93c5fd',
  },
  proficient: {
    nameZh: '精熟',
    nameEn: 'Proficient',
    color: '#60a5fa',
  },
  advanced: {
    nameZh: '進階',
    nameEn: 'Advanced',
    color: '#3b82f6',
  },
} as const;

// ECMD 12 Cells - Simplified with Simple English
export const ECMD_CELLS: ECMDCell[] = [
  // Engage - Basic
  {
    stage: 'engage',
    level: 'basic',
    titleZh: '精準提問',
    titleEn: 'Ask Clear Questions',
    descriptionZh: '學會向 AI 提出清晰的問題。',
    descriptionEn: 'Learn to ask AI clear questions with who, what, when, where, and why.',
    icon: '🔍',
    examples: [
      'Ask: "What are 3 ways AI can help teachers grade homework?"',
      'Ask: "How can I use AI to plan a lesson about fractions?"',
      'Ask: "Give me 5 ideas for a science project about plants"',
    ],
  },
  // Engage - Proficient
  {
    stage: 'engage',
    level: 'proficient',
    titleZh: '迭代追問',
    titleEn: 'Ask Follow-up Questions',
    descriptionZh: '與 AI 對話，通過追問獲得更好的答案。',
    descriptionEn: 'Have a conversation with AI. Ask more questions to get better answers.',
    icon: '🔄',
    examples: [
      'Ask: "Can you explain that in simpler words?"',
      'Ask: "What if we try another way?"',
      'Ask: "Can you give me an example?"',
    ],
  },
  // Engage - Advanced
  {
    stage: 'engage',
    level: 'advanced',
    titleZh: '框架思維',
    titleEn: 'Use Thinking Frameworks',
    descriptionZh: '要求 AI 使用思維方法解決問題。',
    descriptionEn: 'Ask AI to use thinking methods to solve problems.',
    icon: '🧠',
    examples: [
      'Ask: "Use SWOT to analyze this plan"',
      'Ask: "Use Design Thinking for this problem"',
      'Ask: "Give me a step-by-step framework"',
    ],
  },
  // Create - Basic
  {
    stage: 'create',
    level: 'basic',
    titleZh: '生活串點',
    titleEn: 'Do Simple Tasks',
    descriptionZh: '使用 AI 完成簡單任務。',
    descriptionEn: 'Use AI for simple tasks like writing, summarizing, or brainstorming.',
    icon: '📝',
    examples: [
      'Use AI to: write an email',
      'Use AI to: summarize an article',
      'Use AI to: brainstorm ideas',
    ],
  },
  // Create - Proficient
  {
    stage: 'create',
    level: 'proficient',
    titleZh: '專業串聯',
    titleEn: 'Build Workflows',
    descriptionZh: '將 AI 任務連接起來節省時間。',
    descriptionEn: 'Connect AI tasks together to save time.',
    icon: '🔗',
    examples: [
      'AI writes lesson plan → makes worksheet → creates quiz',
      'AI reads article → makes summary → creates questions',
      'AI gets data → makes chart → writes report',
    ],
  },
  // Create - Advanced
  {
    stage: 'create',
    level: 'advanced',
    titleZh: '自主代理',
    titleEn: 'Use AI Agents',
    descriptionZh: '讓 AI 自主完成大型任務。',
    descriptionEn: 'Let AI work on its own to complete big tasks.',
    icon: '🤖',
    examples: [
      'Tell AI: "Plan a field trip for 30 students"',
      'Tell AI: "Research this topic and write a report"',
      'Tell AI: "Organize all these files by topic"',
    ],
  },
  // Manage - Basic
  {
    stage: 'manage',
    level: 'basic',
    titleZh: '管好一 AI',
    titleEn: 'Check AI\'s Work',
    descriptionZh: '始終檢查 AI 的答案是否正確。',
    descriptionEn: 'Always check if AI\'s answers are correct and fair.',
    icon: '🔍',
    examples: [
      'Check facts with other sources',
      'Find mistakes in AI\'s work',
      'Ask: "Is this information correct?"',
    ],
  },
  // Manage - Proficient
  {
    stage: 'manage',
    level: 'proficient',
    titleZh: '管好群 AI',
    titleEn: 'Use Multiple AIs',
    descriptionZh: '同時使用多個 AI 工具。',
    descriptionEn: 'Use different AI tools together for better results.',
    icon: '👥',
    examples: [
      'Use ChatGPT for writing',
      'Use Midjourney for images',
      'Use Claude for research',
    ],
  },
  // Manage - Advanced
  {
    stage: 'manage',
    level: 'advanced',
    titleZh: '管好人機協作',
    titleEn: 'Lead Human+AI Teams',
    descriptionZh: '領導人類和 AI 一起工作的團隊。',
    descriptionEn: 'Lead teams where humans and AI work together.',
    icon: '👨‍💼',
    examples: [
      'Humans do creative work',
      'AI does data work',
      'Everyone works as a team',
    ],
  },
  // Design - Basic
  {
    stage: 'design',
    level: 'basic',
    titleZh: '封裝經驗',
    titleEn: 'Save Prompt Templates',
    descriptionZh: '保存您最好的提示以便再次使用。',
    descriptionEn: 'Save your best prompts to use again.',
    icon: '📦',
    examples: [
      'Save: "Make a quiz about [topic] with 10 questions"',
      'Save: "Write a lesson plan for [subject]"',
      'Save: "Create a worksheet about [topic]"',
    ],
  },
  // Design - Proficient
  {
    stage: 'design',
    level: 'proficient',
    titleZh: '連結知識',
    titleEn: 'Build Knowledge Base',
    descriptionZh: '給 AI 您自己的文檔學習。',
    descriptionEn: 'Give AI your own documents to learn from.',
    icon: '🧠',
    examples: [
      'Upload school curriculum',
      'Add your teaching materials',
      'AI learns from your documents',
    ],
  },
  // Design - Advanced
  {
    stage: 'design',
    level: 'advanced',
    titleZh: '深入場景',
    titleEn: 'Build AI Products',
    descriptionZh: '創建其他人可以使用的 AI 工具。',
    descriptionEn: 'Create AI tools that others can use.',
    icon: '🏰',
    examples: [
      'Build a custom AI tool for your school',
      'Create an AI app for teachers',
      'Design an AI product for students',
    ],
  },
];

// Helper functions
export function getECMDCell(stage: ECMDStage, level: ECMDLevel): ECMDCell | undefined {
  return ECMD_CELLS.find(cell => cell.stage === stage && cell.level === level);
}

export function getECMDCellId(stage: ECMDStage, level: ECMDLevel): string {
  return `${stage}-${level}`;
}

export function getStatusFromCount(count: number): ECMDCellStatus {
  if (count >= 2) return 'completed';
  if (count === 1) return 'in-progress';
  return 'not-started';
}

export function getStatusColor(status: ECMDCellStatus): string {
  switch (status) {
    case 'completed':
      return '#10b981'; // green
    case 'in-progress':
      return '#f59e0b'; // yellow
    case 'not-started':
      return '#6b7280'; // gray
  }
}

export function getStatusIcon(status: ECMDCellStatus): string {
  switch (status) {
    case 'completed':
      return '✅';
    case 'in-progress':
      return '⏳';
    case 'not-started':
      return '⬜';
  }
}
