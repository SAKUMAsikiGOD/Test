import { useState, type DragEvent } from 'react';
import {
  AlertCircle,
  CheckSquare,
  Columns2,
  Download,
  ExternalLink,
  Eye,
  FileArchive,
  FileText,
  FolderOpen,
  Headphones,
  Pencil,
  Plus,
  RotateCcw,
  School as SchoolIcon,
  Square,
  Trash2,
  Upload,
} from 'lucide-react';
import {
  AVAILABLE_YEARS,
  DOCUMENT_ROLE_LABELS,
  EXAM_CATEGORY_LABELS,
  EXAM_CATEGORY_SHORT_LABELS,
  STUDY_STATUS_LABELS,
  SUBJECT_LABELS,
  SUBJECT_LIST,
} from '../data/constants';
import type { OfficialExamPdfLink } from '../data/officialExamPdfs';
import { OFFICIAL_EXAM_PDFS } from '../data/officialExamPdfs';
import { PREFECTURE_BY_CODE } from '../data/prefectures';
import { ADSENSE_CONFIG } from '../config/monetization';
import { formatBytes } from '../lib/examUtils';
import { AdBannerSlot } from './AdBannerSlot';
import { StudyResourcesAffiliateSection } from './StudyResourcesAffiliateSection';
import type {
  ExamCategory,
  ExamFileRecord,
  PrefectureCatalogEntry,
  SchoolEntry,
  StudyStatus,
  SubjectId,
} from '../types/exam';

interface PrefectureExamWorkspaceProps {
  selectedPrefecture: PrefectureCatalogEntry | null;
  matchingPrefectures: PrefectureCatalogEntry[];
  onSelectPrefecture: (code: string) => void;
  urlOverride?: string;
  onSaveUrlOverride: (prefCode: string, url: string) => Promise<void>;
  onResetUrlOverride: (prefCode: string) => Promise<void>;
  examCategory: ExamCategory | 'all';
  onChangeExamCategory: (cat: ExamCategory | 'all') => void;
  subject: SubjectId | 'all';
  onChangeSubject: (subj: SubjectId | 'all') => void;
  year: number | 'all';
  onChangeYear: (y: number | 'all') => void;
  officialPdfs: OfficialExamPdfLink[];
  files: ExamFileRecord[];
  schools: SchoolEntry[];
  onOpenUploadModal: (droppedFiles?: File[]) => void;
  onOpenAddSchool: () => void;
  onDeleteSchool: (schoolId: string) => Promise<void>;
  onViewFile: (file: ExamFileRecord) => void;
  onCompareFiles: (left: ExamFileRecord, right?: ExamFileRecord) => void;
  onDownloadSingle: (file: ExamFileRecord) => Promise<void>;
  onDownloadZip: (files: ExamFileRecord[]) => Promise<void>;
  onDeleteFile: (id: string) => Promise<void>;
  onUpdateStatus: (id: string, status: StudyStatus) => Promise<void>;
}

const CATEGORY_TABS: Array<{ id: ExamCategory | 'all'; label: string }> = [
  { id: 'all', label: 'すべて' },
  { id: 'public_common', label: '公立（共通テスト）' },
  { id: 'private_recommendation', label: '私立（推薦入試）' },
  { id: 'private_general', label: '私立（一般入試）' },
];

function OfficialPdfCard({
  pdf,
  showYearBadge,
}: {
  pdf: OfficialExamPdfLink;
  showYearBadge: boolean;
}) {
  const pref = PREFECTURE_BY_CODE[pdf.prefCode];
  const isQuestion = pdf.documentRole === 'question';
  const isAnswer = pdf.documentRole === 'answer_key';

  return (
    <a
      href={pdf.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white p-2.5 text-xs shadow-2xs transition hover:border-blue-400 hover:bg-blue-50/30 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-600 dark:hover:bg-slate-800/80"
    >
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-1">
          <span className="font-bold text-slate-900 dark:text-white">
            {pref?.shortName}
          </span>
          {showYearBadge && (
            <span className="text-[11px] font-medium text-slate-500">
              {pdf.year}年度
            </span>
          )}
          <span className="rounded bg-slate-100 px-1.5 py-0.2 text-[10px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            {SUBJECT_LABELS[pdf.subject]}
          </span>
          <span
            className={`rounded px-1.5 py-0.2 text-[10px] font-semibold ${
              isQuestion
                ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200'
                : isAnswer
                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200'
                  : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200'
            }`}
          >
            {DOCUMENT_ROLE_LABELS[pdf.documentRole]}
          </span>
        </div>
        <div className="mt-1 truncate text-[11px] font-medium text-slate-700 group-hover:text-blue-700 dark:text-slate-300 dark:group-hover:text-blue-300">
          {pdf.title}
        </div>
      </div>
      <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-blue-600 px-2 py-1 text-[10px] font-semibold text-white group-hover:bg-blue-700">
        <ExternalLink className="h-3 w-3" />
        <span>PDF</span>
      </span>
    </a>
  );
}

export function PrefectureExamWorkspace({
  selectedPrefecture,
  matchingPrefectures,
  onSelectPrefecture,
  urlOverride,
  onSaveUrlOverride,
  onResetUrlOverride,
  examCategory,
  onChangeExamCategory,
  subject,
  onChangeSubject,
  year,
  onChangeYear,
  officialPdfs,
  files,
  schools,
  onOpenUploadModal,
  onOpenAddSchool,
  onDeleteSchool,
  onViewFile,
  onCompareFiles,
  onDownloadSingle,
  onDownloadZip,
  onDeleteFile,
  onUpdateStatus,
}: PrefectureExamWorkspaceProps) {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [isDragging, setIsDragging] = useState(false);
  const [editingUrl, setEditingUrl] = useState(false);
  const [urlDraft, setUrlDraft] = useState('');
  const [isZipping, setIsZipping] = useState(false);
  const [showAllOfficialPdfs, setShowAllOfficialPdfs] = useState(false);

  const visibleFileIds = new Set(files.map((f) => f.id));
  const activeSelectedFiles = files.filter((f) => selectedIds.has(f.id));
  const allChecked = files.length > 0 && activeSelectedFiles.length === files.length;

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (allChecked) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(visibleFileIds));
    }
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const dropped = Array.from(e.dataTransfer.files);
    if (dropped.length > 0) {
      onOpenUploadModal(dropped);
    }
  };

  const handleZipAction = async () => {
    const targets = activeSelectedFiles.length > 0 ? activeSelectedFiles : files;
    if (targets.length === 0) return;
    setIsZipping(true);
    try {
      await onDownloadZip(targets);
    } finally {
      setIsZipping(false);
    }
  };

  const findPairForCompare = (file: ExamFileRecord): ExamFileRecord | undefined => {
    const targetRole = file.documentRole === 'question' ? 'answer_key' : 'question';
    return files.find(
      (f) =>
        f.id !== file.id &&
        f.prefCode === file.prefCode &&
        f.year === file.year &&
        f.subject === file.subject &&
        f.documentRole === targetRole,
    );
  };

  const activeOfficialUrl =
    selectedPrefecture && (urlOverride || selectedPrefecture.officialPastExamUrl);

  const pdfsByYear = Array.from(
    officialPdfs.reduce<Map<number, OfficialExamPdfLink[]>>((acc, pdf) => {
      const list = acc.get(pdf.year) ?? [];
      list.push(pdf);
      acc.set(pdf.year, list);
      return acc;
    }, new Map()),
  ).sort(([a], [b]) => b - a);

  return (
    <div className="space-y-5">
      {/* 選択中の都道府県公式ポータルカード */}
      {selectedPrefecture ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-blue-600 px-2 py-0.5 text-xs font-bold text-white">
                  {selectedPrefecture.region}
                </span>
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {selectedPrefecture.name} 高校入試過去問
                </h2>
                {selectedPrefecture.hasListeningInfo && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                    <Headphones className="h-3.5 w-3.5" />
                    英語リスニング資料あり
                  </span>
                )}
              </div>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                {selectedPrefecture.boardName} — {selectedPrefecture.examTitle}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {selectedPrefecture.publishedYearsNote}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={activeOfficialUrl || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
              >
                <ExternalLink className="h-4 w-4" />
                <span>公式過去問ページを開く</span>
              </a>
              <a
                href={selectedPrefecture.officialInfoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>教育委員会入試トップ</span>
              </a>
            </div>
          </div>

          {/* 著作権注記と公式URLカスタム編集 */}
          <div className="mt-4 flex flex-col gap-3 rounded-xl bg-slate-50 p-3 text-xs dark:bg-slate-800/60">
            <div className="flex items-start gap-2 text-slate-600 dark:text-slate-300">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
              <span>{selectedPrefecture.copyrightNote}</span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 pt-2 dark:border-slate-700">
              {!editingUrl ? (
                <>
                  <div className="flex min-w-0 items-center gap-2 text-slate-500 dark:text-slate-400">
                    <span className="shrink-0 font-medium">参照URL:</span>
                    <span className="truncate font-mono text-[11px]">{activeOfficialUrl}</span>
                    {urlOverride && (
                      <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800 dark:bg-amber-950 dark:text-amber-200">
                        カスタム設定中
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setUrlDraft(activeOfficialUrl || '');
                        setEditingUrl(true);
                      }}
                      className="inline-flex items-center gap-1 text-blue-600 hover:underline dark:text-blue-400"
                    >
                      <Pencil className="h-3 w-3" />
                      <span>URLを変更</span>
                    </button>
                    {urlOverride && (
                      <button
                        type="button"
                        onClick={() => onResetUrlOverride(selectedPrefecture.code)}
                        className="inline-flex items-center gap-1 text-slate-500 hover:underline"
                      >
                        <RotateCcw className="h-3 w-3" />
                        <span>初期値に戻す</span>
                      </button>
                    )}
                  </div>
                </>
              ) : (
                <div className="flex w-full flex-wrap items-center gap-2">
                  <input
                    type="url"
                    value={urlDraft}
                    onChange={(e) => setUrlDraft(e.target.value)}
                    placeholder="https://..."
                    className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs dark:border-slate-600 dark:bg-slate-900"
                  />
                  <button
                    type="button"
                    onClick={async () => {
                      if (urlDraft.trim()) {
                        await onSaveUrlOverride(selectedPrefecture.code, urlDraft.trim());
                      }
                      setEditingUrl(false);
                    }}
                    className="rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
                  >
                    保存
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingUrl(false)}
                    className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs dark:border-slate-600"
                  >
                    キャンセル
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* 5教科クイック状況 */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              教科別絞り込み:
            </span>
            <button
              type="button"
              onClick={() => onChangeSubject('all')}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                subject === 'all'
                  ? 'bg-slate-800 text-white dark:bg-slate-100 dark:text-slate-900'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              全教科
            </button>
            {selectedPrefecture.subjects.map((subj) => {
              const count =
                files.filter((f) => f.subject === subj).length +
                officialPdfs.filter((p) => p.subject === subj).length;
              return (
                <button
                  key={subj}
                  type="button"
                  onClick={() => onChangeSubject(subj)}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition ${
                    subject === subj
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  <span>{SUBJECT_LABELS[subj]}</span>
                  {count > 0 && <span className="opacity-75">({count})</span>}
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        /* 全国一覧サマリー（検索中の都道府県カード） */
        matchingPrefectures.length > 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                教育委員会 公式過去問カタログ（{matchingPrefectures.length}件）
              </h3>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                クリックで詳細・公式リンクへ移動
              </span>
            </div>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {matchingPrefectures.slice(0, 12).map((pref) => (
                <div
                  key={pref.code}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-3 transition hover:border-blue-300 hover:bg-blue-50/30 dark:border-slate-800 dark:bg-slate-800/50 dark:hover:border-blue-700"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => onSelectPrefecture(pref.code)}
                        className="text-left text-sm font-bold text-blue-700 hover:underline dark:text-blue-400"
                      >
                        {pref.name}
                      </button>
                      <span className="rounded bg-slate-200 px-1.5 py-0.5 text-[10px] font-medium text-slate-700 dark:bg-slate-700 dark:text-slate-300">
                        {pref.region}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-1 text-xs text-slate-600 dark:text-slate-400">
                      {pref.examTitle}
                    </p>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between gap-2 pt-2 text-xs">
                    <a
                      href={pref.officialPastExamUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-slate-700 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
                    >
                      <ExternalLink className="h-3 w-3" />
                      <span>公式ページ</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => onSelectPrefecture(pref.code)}
                      className="font-semibold text-blue-600 hover:underline dark:text-blue-400"
                    >
                      詳しく見る →
                    </button>
                  </div>
                </div>
              ))}
            </div>
            {matchingPrefectures.length > 12 && (
              <p className="mt-2.5 text-center text-xs text-slate-500">
                ほか {matchingPrefectures.length - 12} 件の都道府県があります。上の都道府県ボタンや検索欄で絞り込めます。
              </p>
            )}
          </div>
        )
      )}

      {/* 入試区分タブ（公立共通 / 私立推薦 / 私立一般）＋ 年度・教科フィルタ */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3 dark:border-slate-800">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORY_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChangeExamCategory(tab.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  examCategory === tab.id
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={subject}
              onChange={(e) => onChangeSubject(e.target.value as SubjectId | 'all')}
              aria-label="教科で絞り込み"
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <option value="all">すべての教科</option>
              {SUBJECT_LIST.map((s) => (
                <option key={s} value={s}>
                  {SUBJECT_LABELS[s]}
                </option>
              ))}
            </select>

            <select
              value={year}
              onChange={(e) =>
                onChangeYear(e.target.value === 'all' ? 'all' : Number(e.target.value))
              }
              aria-label="年度で絞り込み"
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <option value="all">すべての年度</option>
              {AVAILABLE_YEARS.map((y) => (
                <option key={y} value={y}>
                  {y}年度
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 公式公開PDF直接リンク一覧 */}
        {(examCategory === 'all' || examCategory === 'public_common') && (
          <div className="mt-4 rounded-xl border border-emerald-200/80 bg-emerald-50/40 p-4 dark:border-emerald-900/50 dark:bg-emerald-950/20">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <div>
                  <h3 className="text-xs font-bold text-slate-900 sm:text-sm dark:text-white">
                    公式公開PDFを直接開く ({officialPdfs.length}件)
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    教育委員会公式サイトで公開されている問題・正答・解答用紙PDFへ直接リンクします（クリックでPDFが開きます）
                  </p>
                </div>
              </div>
              {officialPdfs.length > 18 && !selectedPrefecture && (
                <button
                  type="button"
                  onClick={() => setShowAllOfficialPdfs((v) => !v)}
                  className="rounded-lg border border-emerald-200 bg-white px-2.5 py-1 text-xs font-semibold text-emerald-700 hover:bg-emerald-50 dark:border-emerald-800 dark:bg-slate-900 dark:text-emerald-300"
                >
                  {showAllOfficialPdfs ? '表示を折りたたむ' : `全 ${officialPdfs.length} 件を表示`}
                </button>
              )}
            </div>

            {officialPdfs.length === 0 ? (
              <div className="rounded-lg border border-slate-200/80 bg-white/80 p-3 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300">
                {selectedPrefecture
                  ? `${selectedPrefecture.name}は教育委員会公式Webサイト上で過去問PDFが非公開（または指定条件に該当なし）です。上の「公式過去問ページを開く」から公開要項・最新の案内をご確認いただけます。`
                  : '選択中の条件に該当する公式PDFはありません。'}
              </div>
            ) : selectedPrefecture ? (
              <div className="space-y-4">
                {pdfsByYear.map(([yr, yrPdfs]) => {
                  const reiwa = yr - 2018;
                  return (
                    <div key={yr} className="space-y-2">
                      <div className="flex items-center gap-2 border-b border-emerald-200/70 pb-1 dark:border-emerald-900/50">
                        <span className="rounded-md bg-emerald-600 px-2 py-0.5 text-[11px] font-bold text-white">
                          {yr}年度{reiwa > 0 ? `（令和${reiwa}年度）` : ''}
                        </span>
                        <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                          {yrPdfs.length}件の公式PDF
                        </span>
                      </div>
                      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                        {yrPdfs.map((pdf) => (
                          <OfficialPdfCard key={pdf.id} pdf={pdf} showYearBadge={false} />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {(showAllOfficialPdfs ? officialPdfs : officialPdfs.slice(0, 18)).map((pdf) => (
                  <OfficialPdfCard key={pdf.id} pdf={pdf} showYearBadge />
                ))}
              </div>
            )}
          </div>
        )}

        {/* 私立入試（推薦・一般）登録済み学校枠 */}
        {(examCategory === 'all' ||
          examCategory === 'private_recommendation' ||
          examCategory === 'private_general') && (
          <div className="mt-4 rounded-xl border border-indigo-100 bg-indigo-50/50 p-3.5 dark:border-indigo-900/40 dark:bg-indigo-950/20">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <SchoolIcon className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                <h3 className="text-xs font-bold text-indigo-950 sm:text-sm dark:text-indigo-200">
                  私立高校（推薦入試・一般入試）登録校 ({schools.length}校)
                </h3>
              </div>
              <button
                type="button"
                onClick={onOpenAddSchool}
                className="inline-flex items-center gap-1 rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-indigo-700"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>私立高校を追加</span>
              </button>
            </div>

            {schools.length === 0 ? (
              <p className="text-xs text-slate-600 dark:text-slate-400">
                このエリアに登録された私立高校はまだありません。「私立高校を追加」から志望校（推薦・一般）を追加できます。
              </p>
            ) : (
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {schools.map((school) => (
                  <div
                    key={school.id}
                    className="flex flex-col justify-between rounded-lg border border-indigo-200/70 bg-white p-2.5 text-xs dark:border-indigo-900/60 dark:bg-slate-900"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-bold text-slate-900 dark:text-white">
                          {school.name}
                        </span>
                        <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                          {PREFECTURE_BY_CODE[school.prefCode]?.shortName}
                        </span>
                      </div>
                      <div className="mt-1 flex flex-wrap gap-1">
                        {school.supportedCategories.map((cat) => (
                          <span
                            key={cat}
                            className="rounded bg-indigo-50 px-1.5 py-0.5 text-[10px] font-medium text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
                          >
                            {EXAM_CATEGORY_SHORT_LABELS[cat]}
                          </span>
                        ))}
                      </div>
                      {school.note && (
                        <p className="mt-1.5 line-clamp-2 text-[11px] text-slate-500 dark:text-slate-400">
                          {school.note}
                        </p>
                      )}
                    </div>
                    <div className="mt-2 flex items-center justify-between pt-1.5">
                      {school.officialPastExamUrl ? (
                        <a
                          href={school.officialPastExamUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-indigo-600 hover:underline dark:text-indigo-400"
                        >
                          <ExternalLink className="h-3 w-3" />
                          <span>学校公式過去問</span>
                        </a>
                      ) : (
                        <span className="text-[11px] text-slate-400">公式URL未設定</span>
                      )}
                      {school.isCustom && (
                        <button
                          type="button"
                          onClick={() => onDeleteSchool(school.id)}
                          className="text-slate-400 hover:text-rose-600"
                          title="この学校を削除"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* PDFドラッグ＆ドロップ登録ゾーン */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`mt-4 flex flex-col items-center justify-between gap-3 rounded-xl border-2 border-dashed p-4 transition sm:flex-row ${
            isDragging
              ? 'border-blue-500 bg-blue-50 dark:bg-blue-950/30'
              : 'border-slate-200 bg-slate-50/70 dark:border-slate-700 dark:bg-slate-800/40'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
              <Upload className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-800 sm:text-sm dark:text-slate-200">
                取得した過去問PDFをここにドラッグ＆ドロップして保存
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                複数ファイル一括対応・ファイル名から年度と教科を自動判定します（保存先: ブラウザ内 IndexedDB）
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenUploadModal()}
            className="shrink-0 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
          >
            ファイルを選択して登録
          </button>
        </div>

        {/* 保存済み過去問ファイル一覧と一括ダウンロードバー */}
        <div className="mt-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <FolderOpen className="h-4 w-4 text-slate-500" />
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                閲覧・ダウンロード可能な過去問アーカイブ ({files.length}件)
              </h3>
            </div>

            {files.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={toggleSelectAll}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  {allChecked ? (
                    <CheckSquare className="h-3.5 w-3.5 text-blue-600" />
                  ) : (
                    <Square className="h-3.5 w-3.5" />
                  )}
                  <span>{allChecked ? '全解除' : 'すべて選択'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleZipAction}
                  disabled={isZipping}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-emerald-700 disabled:opacity-50"
                >
                  <FileArchive className="h-3.5 w-3.5" />
                  <span>
                    {isZipping
                      ? 'ZIP作成中...'
                      : activeSelectedFiles.length > 0
                        ? `選択した ${activeSelectedFiles.length} 件をZIPダウンロード`
                        : `表示中の ${files.length} 件を一括ZIPダウンロード`}
                  </span>
                </button>
              </div>
            )}
          </div>

          {files.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50/50 py-10 text-center dark:border-slate-800 dark:bg-slate-900/50">
              <FileText className="mx-auto h-9 w-9 text-slate-300 dark:text-slate-600" />
              <p className="mt-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                条件に一致する保存済みPDFはありません
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                上の「公式公開PDFを直接開く」または「体験用サンプルPDFを追加」からご利用いただけます。
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full border-collapse text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 dark:bg-slate-800/80 dark:text-slate-300">
                  <tr>
                    <th className="w-9 px-3 py-2.5 text-center">選択</th>
                    <th className="px-3 py-2.5">都道府県 / 学校・区分</th>
                    <th className="px-3 py-2.5">年度 / 教科 / 種別</th>
                    <th className="px-3 py-2.5">ファイル情報</th>
                    <th className="px-3 py-2.5">進捗</th>
                    <th className="px-3 py-2.5 text-right">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white dark:divide-slate-800 dark:bg-slate-900">
                  {files.map((file) => {
                    const pref = PREFECTURE_BY_CODE[file.prefCode];
                    const isChecked = selectedIds.has(file.id);
                    const pairFile = findPairForCompare(file);
                    return (
                      <tr
                        key={file.id}
                        className={`transition hover:bg-slate-50/80 dark:hover:bg-slate-800/50 ${
                          isChecked ? 'bg-blue-50/40 dark:bg-blue-950/20' : ''
                        }`}
                      >
                        <td className="px-3 py-2.5 text-center">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => toggleSelect(file.id)}
                            aria-label={`${file.fileName} を選択`}
                            className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                          />
                        </td>
                        <td className="px-3 py-2.5">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-bold text-slate-900 dark:text-white">
                              {pref?.shortName ?? file.prefCode}
                            </span>
                            <span
                              className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                                file.examCategory === 'public_common'
                                  ? 'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                                  : file.examCategory === 'private_recommendation'
                                    ? 'bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300'
                                    : 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                              }`}
                            >
                              {EXAM_CATEGORY_LABELS[file.examCategory]}
                            </span>
                          </div>
                          <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                            {file.schoolName}
                          </div>
                        </td>
                        <td className="px-3 py-2.5">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-semibold text-slate-800 dark:text-slate-200">
                              {file.year}年度
                            </span>
                            <span className="rounded bg-slate-100 px-1.5 py-0.5 font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                              {SUBJECT_LABELS[file.subject]}
                            </span>
                            <span
                              className={`rounded px-1.5 py-0.5 text-[10px] font-medium ${
                                file.documentRole === 'answer_key'
                                  ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                                  : 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300'
                              }`}
                            >
                              {DOCUMENT_ROLE_LABELS[file.documentRole]}
                            </span>
                          </div>
                        </td>
                        <td className="max-w-xs px-3 py-2.5">
                          <div className="truncate font-medium text-slate-800 dark:text-slate-200">
                            {file.fileName}
                          </div>
                          <div className="mt-0.5 flex items-center gap-2 text-[11px] text-slate-400">
                            <span>{formatBytes(file.fileSize)}</span>
                            <span>•</span>
                            <span>{file.source === 'hosted' ? 'サイト同梱' : 'ローカル保存'}</span>
                          </div>
                        </td>
                        <td className="px-3 py-2.5">
                          <select
                            value={file.status}
                            disabled={file.source === 'hosted'}
                            onChange={(e) =>
                              onUpdateStatus(file.id, e.target.value as StudyStatus)
                            }
                            aria-label="学習進捗を変更"
                            className="rounded border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                          >
                            {Object.entries(STUDY_STATUS_LABELS).map(([k, label]) => (
                              <option key={k} value={k}>
                                {label}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="px-3 py-2.5 text-right">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => onViewFile(file)}
                              className="inline-flex items-center gap-1 rounded-lg bg-blue-50 px-2.5 py-1.5 font-semibold text-blue-700 transition hover:bg-blue-100 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:bg-blue-900/60"
                              title="サイト内でPDFを閲覧"
                            >
                              <Eye className="h-3.5 w-3.5" />
                              <span>閲覧</span>
                            </button>

                            {files.length >= 2 && (
                              <button
                                type="button"
                                onClick={() => onCompareFiles(file, pairFile)}
                                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2 py-1.5 font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                                title="問題と正答などを2画面で並べて閲覧"
                              >
                                <Columns2 className="h-3.5 w-3.5" />
                                <span className="hidden lg:inline">2画面</span>
                              </button>
                            )}

                            <button
                              type="button"
                              onClick={() => onDownloadSingle(file)}
                              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2 py-1.5 font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                              title="このファイルをダウンロード"
                            >
                              <Download className="h-3.5 w-3.5" />
                              <span className="hidden xl:inline">DL</span>
                            </button>

                            {file.source === 'local' && (
                              <button
                                type="button"
                                onClick={() => onDeleteFile(file.id)}
                                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40"
                                title="削除"
                                aria-label="ファイルを削除"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      <StudyResourcesAffiliateSection
        prefCode={selectedPrefecture?.code ?? 'all'}
        prefName={selectedPrefecture?.name}
        hasNoOfficialQuestionPdf={Boolean(
          selectedPrefecture &&
            !OFFICIAL_EXAM_PDFS.some(
              (p) =>
                p.prefCode === selectedPrefecture.code && p.documentRole === 'question',
            ),
        )}
      />

      <AdBannerSlot
        slotId={ADSENSE_CONFIG.slots.workspaceBottom}
        format="auto"
        label="スポンサー広告"
      />
    </div>
  );
}
