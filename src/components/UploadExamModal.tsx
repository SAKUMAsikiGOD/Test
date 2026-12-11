import { useEffect, useState, type ChangeEvent } from 'react';
import { FileUp, Trash2, Upload, X } from 'lucide-react';
import {
  AVAILABLE_YEARS,
  DOCUMENT_ROLE_LABELS,
  EXAM_CATEGORY_LABELS,
  SUBJECT_LABELS,
  SUBJECT_LIST,
} from '../data/constants';
import { PREFECTURES } from '../data/prefectures';
import { formatBytes, guessMetadataFromFileName } from '../lib/examUtils';
import type {
  DocumentRole,
  ExamCategory,
  ExamFileRecord,
  SchoolEntry,
  SubjectId,
} from '../types/exam';

interface UploadExamModalProps {
  isOpen: boolean;
  defaultPrefCode: string;
  defaultCategory: ExamCategory;
  initialFiles?: File[];
  schools: SchoolEntry[];
  onClose: () => void;
  onSaveFiles: (records: ExamFileRecord[]) => Promise<void>;
}

interface PendingFileItem {
  tempId: string;
  file: File;
  year: number;
  subject: SubjectId;
  documentRole: DocumentRole;
  examCategory: ExamCategory;
}

export function UploadExamModal({
  isOpen,
  defaultPrefCode,
  defaultCategory,
  initialFiles,
  schools,
  onClose,
  onSaveFiles,
}: UploadExamModalProps) {
  const [prefCode, setPrefCode] = useState(defaultPrefCode || '13');
  const [examCategory, setExamCategory] = useState<ExamCategory>(defaultCategory);
  const [schoolName, setSchoolName] = useState('公立共通テスト');
  const [memo, setMemo] = useState('');
  const [items, setItems] = useState<PendingFileItem[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setPrefCode(defaultPrefCode || '13');
    setExamCategory(defaultCategory);
    setSchoolName(
      defaultCategory === 'public_common' ? '公立共通テスト' : '私立高校（カスタム）',
    );
    setMemo('');

    if (initialFiles && initialFiles.length > 0) {
      addRawFiles(initialFiles, defaultCategory);
    } else {
      setItems([]);
    }
  }, [isOpen, defaultPrefCode, defaultCategory, initialFiles]);

  const addRawFiles = (files: File[], fallbackCat: ExamCategory) => {
    const mapped: PendingFileItem[] = files.map((file, idx) => {
      const guessed = guessMetadataFromFileName(file.name);
      return {
        tempId: `${Date.now()}-${idx}-${file.name}`,
        file,
        year: guessed.year ?? 2026,
        subject: guessed.subject ?? 'math',
        documentRole: guessed.documentRole ?? 'question',
        examCategory: guessed.examCategory ?? fallbackCat,
      };
    });
    setItems((prev) => [...prev, ...mapped]);
  };

  const handleFileInput = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      addRawFiles(Array.from(e.target.files), examCategory);
    }
  };

  const handleCategoryMasterChange = (cat: ExamCategory) => {
    setExamCategory(cat);
    if (cat === 'public_common') {
      setSchoolName('公立共通テスト');
    } else if (schoolName === '公立共通テスト') {
      const matched = schools.find((s) => s.prefCode === prefCode);
      setSchoolName(matched ? matched.name : '');
    }
    setItems((prev) => prev.map((it) => ({ ...it, examCategory: cat })));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    setIsSaving(true);
    try {
      const now = new Date().toISOString();
      const records: ExamFileRecord[] = items.map((it, idx) => ({
        id: `exam-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 7)}`,
        source: 'local',
        prefCode,
        schoolName:
          schoolName.trim() ||
          (it.examCategory === 'public_common' ? '公立共通テスト' : '私立高校'),
        examCategory: it.examCategory,
        year: it.year,
        subject: it.subject,
        documentRole: it.documentRole,
        fileName: it.file.name,
        mimeType: it.file.type || 'application/pdf',
        fileSize: it.file.size,
        blob: it.file,
        status: 'unstarted',
        memo: memo.trim() || undefined,
        createdAt: now,
      }));
      await onSaveFiles(records);
      onClose();
    } finally {
      setIsSaving(false);
    }
  };

  if (!isOpen) return null;

  const prefSchools = schools.filter((s) => s.prefCode === prefCode);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="過去問PDFの登録"
    >
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <FileUp className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              過去問PDF・音声ファイルを登録
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 space-y-4 overflow-y-auto p-5 text-sm">
          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                都道府県
              </label>
              <select
                value={prefCode}
                onChange={(e) => setPrefCode(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium dark:border-slate-700 dark:bg-slate-800"
              >
                {PREFECTURES.map((p) => (
                  <option key={p.code} value={p.code}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                入試区分（共通設定）
              </label>
              <select
                value={examCategory}
                onChange={(e) => handleCategoryMasterChange(e.target.value as ExamCategory)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium dark:border-slate-700 dark:bg-slate-800"
              >
                {Object.entries(EXAM_CATEGORY_LABELS).map(([k, label]) => (
                  <option key={k} value={k}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
                学校名・区分名
              </label>
              <input
                type="text"
                value={schoolName}
                onChange={(e) => setSchoolName(e.target.value)}
                list="upload-school-suggestions"
                placeholder="例: 公立共通テスト / ○○高等学校"
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
              />
              <datalist id="upload-school-suggestions">
                <option value="公立共通テスト" />
                {prefSchools.map((s) => (
                  <option key={s.id} value={s.name} />
                ))}
              </datalist>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-300">
              メモ（任意・自校作成校名やA/B問題区分など）
            </label>
            <input
              type="text"
              value={memo}
              onChange={(e) => setMemo(e.target.value)}
              placeholder="例: C問題（発展） / 前期推薦 作文テーマ等"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-800"
            />
          </div>

          {/* ファイル選択ボタン */}
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-blue-200 bg-blue-50/50 p-5 text-center transition hover:bg-blue-50 dark:border-blue-800 dark:bg-blue-950/20 dark:hover:bg-blue-950/40">
            <Upload className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            <span className="mt-1.5 text-xs font-semibold text-blue-700 dark:text-blue-300">
              クリックしてPDF・音声ファイルを選択（複数可）
            </span>
            <span className="mt-0.5 text-[11px] text-slate-500">
              例: 2025_東京都_数学_問題.pdf や R7_英語_正答.pdf などから自動判定します
            </span>
            <input
              type="file"
              multiple
              accept=".pdf,application/pdf,audio/*"
              onChange={handleFileInput}
              className="hidden"
            />
          </label>

          {/* 登録予定ファイル一覧 */}
          {items.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold text-slate-700 dark:text-slate-300">
                登録ファイル設定 ({items.length}件)
              </h3>
              <div className="space-y-2">
                {items.map((item) => (
                  <div
                    key={item.tempId}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs dark:border-slate-700 dark:bg-slate-800/60"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-semibold text-slate-900 dark:text-white">
                        {item.file.name}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {formatBytes(item.file.size)}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <select
                        value={item.year}
                        onChange={(e) =>
                          setItems((prev) =>
                            prev.map((p) =>
                              p.tempId === item.tempId
                                ? { ...p, year: Number(e.target.value) }
                                : p,
                            ),
                          )
                        }
                        className="rounded border border-slate-200 bg-white px-2 py-1 text-xs dark:border-slate-600 dark:bg-slate-900"
                      >
                        {AVAILABLE_YEARS.map((y) => (
                          <option key={y} value={y}>
                            {y}年度
                          </option>
                        ))}
                      </select>

                      <select
                        value={item.subject}
                        onChange={(e) =>
                          setItems((prev) =>
                            prev.map((p) =>
                              p.tempId === item.tempId
                                ? { ...p, subject: e.target.value as SubjectId }
                                : p,
                            ),
                          )
                        }
                        className="rounded border border-slate-200 bg-white px-2 py-1 text-xs dark:border-slate-600 dark:bg-slate-900"
                      >
                        {SUBJECT_LIST.map((s) => (
                          <option key={s} value={s}>
                            {SUBJECT_LABELS[s]}
                          </option>
                        ))}
                      </select>

                      <select
                        value={item.documentRole}
                        onChange={(e) =>
                          setItems((prev) =>
                            prev.map((p) =>
                              p.tempId === item.tempId
                                ? { ...p, documentRole: e.target.value as DocumentRole }
                                : p,
                            ),
                          )
                        }
                        className="rounded border border-slate-200 bg-white px-2 py-1 text-xs dark:border-slate-600 dark:bg-slate-900"
                      >
                        {Object.entries(DOCUMENT_ROLE_LABELS).map(([k, label]) => (
                          <option key={k} value={k}>
                            {label}
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        onClick={() =>
                          setItems((prev) => prev.filter((p) => p.tempId !== item.tempId))
                        }
                        className="rounded p-1 text-slate-400 hover:text-rose-600"
                        aria-label="リストから除外"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center justify-end gap-2 border-t border-slate-200 pt-3 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              キャンセル
            </button>
            <button
              type="submit"
              disabled={items.length === 0 || isSaving}
              className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-blue-700 disabled:opacity-50"
            >
              {isSaving ? '保存中...' : `${items.length}件を保存する`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
