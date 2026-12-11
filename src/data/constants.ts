import type {
  DocumentRole,
  ExamCategory,
  RegionName,
  StudyStatus,
  SubjectId,
} from '../types/exam';

export const REGIONS: RegionName[] = [
  '北海道・東北',
  '関東',
  '中部',
  '近畿',
  '中国',
  '四国',
  '九州・沖縄',
];

export const EXAM_CATEGORY_LABELS: Record<ExamCategory, string> = {
  public_common: '公立（共通テスト）',
  private_recommendation: '私立（推薦入試）',
  private_general: '私立（一般入試）',
};

export const EXAM_CATEGORY_SHORT_LABELS: Record<ExamCategory, string> = {
  public_common: '公立共通',
  private_recommendation: '私立推薦',
  private_general: '私立一般',
};

export const SUBJECT_LABELS: Record<SubjectId, string> = {
  japanese: '国語',
  math: '数学',
  english: '英語',
  science: '理科',
  social: '社会',
  essay: '作文・小論文',
  aptitude: '適性検査・総合',
  other: 'その他',
};

export const SUBJECT_LIST: SubjectId[] = [
  'japanese',
  'math',
  'english',
  'science',
  'social',
  'essay',
  'aptitude',
  'other',
];

export const CORE_FIVE_SUBJECTS: SubjectId[] = [
  'japanese',
  'math',
  'english',
  'science',
  'social',
];

export const DOCUMENT_ROLE_LABELS: Record<DocumentRole, string> = {
  question: '問題冊子',
  answer_sheet: '解答用紙',
  answer_key: '正答・解説',
  listening_script: 'リスニング台本・音声',
  other: 'その他資料',
};

export const STUDY_STATUS_LABELS: Record<StudyStatus, string> = {
  unstarted: '未着手',
  in_progress: '演習中',
  completed: '完了',
};

export const AVAILABLE_YEARS: number[] = [2026, 2025, 2024, 2023, 2022, 2021, 2020];
