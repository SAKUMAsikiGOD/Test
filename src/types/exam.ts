export type RegionName =
  | '北海道・東北'
  | '関東'
  | '中部'
  | '近畿'
  | '中国'
  | '四国'
  | '九州・沖縄';

export type ExamCategory =
  | 'public_common'
  | 'private_recommendation'
  | 'private_general';

export type SubjectId =
  | 'japanese'
  | 'math'
  | 'english'
  | 'science'
  | 'social'
  | 'essay'
  | 'aptitude'
  | 'other';

export type DocumentRole =
  | 'question'
  | 'answer_sheet'
  | 'answer_key'
  | 'listening_script'
  | 'other';

export type StudyStatus = 'unstarted' | 'in_progress' | 'completed';

export interface PrefectureCatalogEntry {
  /** JIS都道府県コード ('01' - '47') */
  code: string;
  /** 都道府県名 (例: '東京都') */
  name: string;
  /** 短縮名 (例: '東京') */
  shortName: string;
  /** 地方区分 */
  region: RegionName;
  /** 教育委員会名 */
  boardName: string;
  /** 公立入試の公式名称 (例: '都立高等学校学力検査') */
  examTitle: string;
  /** 公式過去問題公開ページURL */
  officialPastExamUrl: string;
  /** 教育委員会トップ・入試情報総合ページURL (フォールバック) */
  officialInfoUrl: string;
  /** 公開年数・範囲の説明 */
  publishedYearsNote: string;
  /** 英語リスニング音声・台本の公開有無 */
  hasListeningInfo: boolean;
  /** 著作権による一部省略等の注記 */
  copyrightNote: string;
  /** 公開対象教科 */
  subjects: SubjectId[];
}

export interface SchoolEntry {
  id: string;
  prefCode: string;
  name: string;
  schoolType: 'public' | 'private';
  supportedCategories: ExamCategory[];
  officialPastExamUrl?: string;
  note?: string;
  isCustom?: boolean;
}

export interface ExamFileRecord {
  id: string;
  /** 'local' = ブラウザIndexedDB保存, 'hosted' = リポジトリ同梱(public/pdfs) */
  source: 'local' | 'hosted';
  prefCode: string;
  schoolName: string;
  schoolId?: string;
  examCategory: ExamCategory;
  year: number;
  subject: SubjectId;
  documentRole: DocumentRole;
  fileName: string;
  mimeType: string;
  fileSize: number;
  /** source === 'hosted' の場合の相対URL */
  hostedUrl?: string;
  /** source === 'local' の場合のファイル実体 */
  blob?: Blob;
  status: StudyStatus;
  memo?: string;
  createdAt: string;
}

export interface HostedPdfManifestItem {
  id: string;
  prefCode: string;
  schoolName: string;
  schoolId?: string;
  examCategory: ExamCategory;
  year: number;
  subject: SubjectId;
  documentRole: DocumentRole;
  fileName: string;
  mimeType: string;
  fileSize: number;
  url: string;
  memo?: string;
  createdAt: string;
}

export interface ExamFilterState {
  searchQuery: string;
  region: RegionName | 'all';
  prefCode: string | 'all';
  examCategory: ExamCategory | 'all';
  subject: SubjectId | 'all';
  year: number | 'all';
}
