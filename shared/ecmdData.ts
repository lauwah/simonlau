// ECMD Framework Data Definition
// 基於 ECMD 能力矩陣圖片的完整數據結構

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

// ECMD 階段定義
export const ECMD_STAGES = {
  engage: {
    nameZh: '問',
    nameEn: 'Ask',
    fullNameEn: 'Engaging with AI',
    icon: '🔍',
    color: '#1e40af', // 深藍色
  },
  create: {
    nameZh: '用',
    nameEn: 'Use',
    fullNameEn: 'Creating with AI',
    icon: '⚙️',
    color: '#1e40af', // 深藍色
  },
  manage: {
    nameZh: '管',
    nameEn: 'Manage',
    fullNameEn: 'Managing AI',
    icon: '🛡️',
    color: '#1e40af', // 深藍色
  },
  design: {
    nameZh: '造',
    nameEn: 'Build',
    fullNameEn: 'Designing AI',
    icon: '🏗️',
    color: '#1e40af', // 深藍色
  },
} as const;

// ECMD 層次定義
export const ECMD_LEVELS = {
  basic: {
    nameZh: '基礎',
    nameEn: 'Basic',
    color: '#bfdbfe', // 淺藍色
  },
  proficient: {
    nameZh: '精熟',
    nameEn: 'Proficient',
    color: '#93c5fd', // 中藍色
  },
  advanced: {
    nameZh: '進階',
    nameEn: 'Advanced',
    color: '#60a5fa', // 深淺藍色
  },
} as const;

// ECMD 12 個能力格子的完整定義
export const ECMD_CELLS: ECMDCell[] = [
  // Engage - Basic
  {
    stage: 'engage',
    level: 'basic',
    titleZh: '精準提問',
    titleEn: 'Precision',
    descriptionZh: '能清楚描述人、事、時、地、物與目標。（不再問模糊問題）',
    descriptionEn: 'Clearly describe people, events, time, place, objects, and goals.',
    icon: '🔍',
    examples: [
      '設計中文科古文分析工作紙',
      '規劃數學科教學活動',
      '生成英文科閱讀理解題目',
    ],
  },
  // Engage - Proficient
  {
    stage: 'engage',
    level: 'proficient',
    titleZh: '迭代追問',
    titleEn: 'Iteration',
    descriptionZh: '透過連續對話、反問與收斂，引導 AI 修正方向。（像蘇格拉底式的對話）',
    descriptionEn: 'Guide AI through continuous dialogue, questioning, and refinement.',
    icon: '🔄',
    examples: [
      '與 AI 多輪對話優化教學設計',
      '透過追問讓 AI 理解學生程度',
      '引導 AI 生成更符合需求的內容',
    ],
  },
  // Engage - Advanced
  {
    stage: 'engage',
    level: 'advanced',
    titleZh: '框架思維',
    titleEn: 'Framework',
    descriptionZh: '要求 AI 提供解決問題的思維模型與系統性分析。（問的不是答案，是方法論）',
    descriptionEn: 'Request AI to provide thinking models and systematic analysis.',
    icon: '🧠',
    examples: [
      '要求 AI 提供教學設計的框架',
      '請 AI 分析問題的多個維度',
      '讓 AI 提供系統性的解決方案',
    ],
  },
  // Create - Basic
  {
    stage: 'create',
    level: 'basic',
    titleZh: '生活串點',
    titleEn: 'Task',
    descriptionZh: '解決單一需求。（例：規劃旅遊、寫信、摘要）',
    descriptionEn: 'Solve single needs like planning, writing, or summarizing.',
    icon: '📝',
    examples: [
      '使用 AI 生成工作紙',
      '讓 AI 幫忙撰寫通告',
      '用 AI 摘要長文章',
    ],
  },
  // Create - Proficient
  {
    stage: 'create',
    level: 'proficient',
    titleZh: '專業串聯',
    titleEn: 'Workflow',
    descriptionZh: '建立自動化工作流，串接產出。（例：行銷文案→自動製圖→排程發布）',
    descriptionEn: 'Build automated workflows connecting multiple outputs.',
    icon: '🔗',
    examples: [
      '建立「教案設計→工作紙生成→評估準則」工作流',
      '串接「學生作文→AI 批改→反饋報告」流程',
      '自動化「課堂筆記→重點摘要→複習題目」',
    ],
  },
  // Create - Advanced
  {
    stage: 'create',
    level: 'advanced',
    titleZh: '自主代理',
    titleEn: 'Agents',
    descriptionZh: '指揮 AI 跨域調用工具去「執行」任務。（例：給模糊目標，讓 Agent 自行比價下單）',
    descriptionEn: 'Direct AI to autonomously use tools to execute tasks.',
    icon: '🤖',
    examples: [
      '讓 AI Agent 自行搜尋資料並生成報告',
      '指揮 AI 完成多步驟的教學準備',
      '讓 AI 自主規劃並執行專題研究',
    ],
  },
  // Manage - Basic
  {
    stage: 'manage',
    level: 'basic',
    titleZh: '管好一 AI',
    titleEn: 'Supervision',
    descriptionZh: '具備識讀能力，能查核事實、避免單一 AI 幻覺。（指導員層級）',
    descriptionEn: 'Verify facts and avoid single AI hallucinations.',
    icon: '🔍',
    examples: [
      '檢查 AI 生成內容的準確性',
      '對比多個來源驗證資訊',
      '識別 AI 的錯誤和偏見',
    ],
  },
  // Manage - Proficient
  {
    stage: 'manage',
    level: 'proficient',
    titleZh: '管好群 AI',
    titleEn: 'Orchestration',
    descriptionZh: '同時調度多個不同功能的 Agents 協作。（調度員層級）',
    descriptionEn: 'Orchestrate multiple AI agents with different functions.',
    icon: '👥',
    examples: [
      '同時使用 ChatGPT、Claude、Gemini 完成不同任務',
      '協調多個 AI 工具完成複雜專案',
      '管理 AI 團隊的分工和協作',
    ],
  },
  // Manage - Advanced
  {
    stage: 'manage',
    level: 'advanced',
    titleZh: '管好人機協作',
    titleEn: 'Leadership',
    descriptionZh: '領導「人+AI」混合團隊，劃分權責與倫理邊界。（指揮官層級）',
    descriptionEn: 'Lead human-AI hybrid teams and define ethical boundaries.',
    icon: '👨‍💼',
    examples: [
      '設計人機協作的教學模式',
      '建立 AI 使用的倫理準則',
      '領導團隊有效整合 AI 工具',
    ],
  },
  // Design - Basic
  {
    stage: 'design',
    level: 'basic',
    titleZh: '封裝經驗',
    titleEn: 'Prompting',
    descriptionZh: '將個人成功的指令存成模板 (Template)。（造工具）',
    descriptionEn: 'Save successful prompts as reusable templates.',
    icon: '📦',
    examples: [
      '建立學科專屬的 Prompt 模板庫',
      '分享成功的教學設計 Prompt',
      '創建可重複使用的工作紙生成模板',
    ],
  },
  // Design - Proficient
  {
    stage: 'design',
    level: 'proficient',
    titleZh: '連結知識',
    titleEn: 'RAG',
    descriptionZh: '餵養特定資料，造出懂團隊語言的知識庫。（造大腦）',
    descriptionEn: 'Build knowledge bases with specific data for your team.',
    icon: '🧠',
    examples: [
      '建立學校專屬的 AI 知識庫',
      '整合學科資源到 AI 系統',
      '創建個人化的教學助手',
    ],
  },
  // Design - Advanced
  {
    stage: 'design',
    level: 'advanced',
    titleZh: '深入場景',
    titleEn: 'Product',
    descriptionZh: '針對具體痛點，開發出可重複使用的服務/產品。（造護城河）',
    descriptionEn: 'Develop reusable services or products for specific needs.',
    icon: '🏰',
    examples: [
      '開發學校專屬的 AI 教學工具',
      '創建可供全校使用的 AI 應用',
      '設計創新的 AI 教育產品',
    ],
  },
];

// 根據 stage 和 level 獲取能力格子
export function getECMDCell(stage: ECMDStage, level: ECMDLevel): ECMDCell | undefined {
  return ECMD_CELLS.find(cell => cell.stage === stage && cell.level === level);
}

// 獲取能力格子的完整 ID
export function getECMDCellId(stage: ECMDStage, level: ECMDLevel): string {
  return `${stage}-${level}`;
}

// 根據記錄數量判斷狀態
export function getStatusFromCount(count: number): ECMDCellStatus {
  if (count >= 2) return 'completed';
  if (count === 1) return 'in-progress';
  return 'not-started';
}

// 獲取狀態的顏色
export function getStatusColor(status: ECMDCellStatus): string {
  switch (status) {
    case 'completed':
      return '#10b981'; // 綠色
    case 'in-progress':
      return '#f59e0b'; // 黃色
    case 'not-started':
      return '#9ca3af'; // 灰色
  }
}

// 獲取狀態的圖標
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
