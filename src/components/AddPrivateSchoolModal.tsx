import { useEffect, useState } from 'react';
import { School, X } from 'lucide-react';
import { PREFECTURES } from '../data/prefectures';
import type { ExamCategory, SchoolEntry } from '../types/exam';

interface AddPrivateSchoolModalProps {
  isOpen: boolean;
  defaultPrefCode: string;
  onClose: () => void;
  onSaveSchool: (school: SchoolEntry) => Promise<void>;
}

export function AddPrivateSchoolModal({
  isOpen,
  defaultPrefCode,
  onClose,
  onSaveSchool,
}: AddPrivateSchoolModalProps) {
  const [prefCode, setPrefCode] = useState(defaultPrefCode || '13');
  const [name, setName] = useState('');
  const [hasRecommendation, setHasRecommendation] = useState(true);
  const [hasGeneral, setHasGeneral] = useState(true);
  const [officialPastExamUrl, setOfficialPastExamUrl] = useState('');
  const [note, setNote] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setPrefCode(defaultPrefCode || '13');
      setName('');
      setHasRecommendation(true);
      setHasGeneral(true);
      setOfficialPastExamUrl('');
      setNote('');
    }
  }, [isOpen, defaultPrefCode]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const supportedCategories: ExamCategory[] = [];
    if (hasRecommendation) supportedCategories.push('private_recommendation');
    if (hasGeneral) supportedCategories.push('private_general');
    if (supportedCategories.length === 0) supportedCategories.push('private_general');

    setIsSaving(true);
    try {
      await onSaveSchool({
        id: `private-${prefCode}-${Date.now()}`,
        prefCode,
        name: name.trim(),
        schoolType: 'private',
        supportedCategories,
        officialPastExamUrl: officialPastExamUrl.trim() || undefined,
        note: note.trim() || undefined,
        isCustom: true,
      });
      onClose();
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="私立高校を追加"
    >
      <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <School className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              私立高校（推薦・一般入試）を登録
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

        <form onSubmit={handleSubmit} className="space-y-4 p-5 text-xs">
          <div>
            <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-300">
              都道府県
            </label>
            <select
              value={prefCode}
              onChange={(e) => setPrefCode(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-medium dark:border-slate-700 dark:bg-slate-800"
            >
              {PREFECTURES.map((p) => (
                <option key={p.code} value={p.code}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-300">
              私立高校名 <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="例: ○○学園高等学校"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
            />
          </div>

          <div>
            <span className="mb-1.5 block font-semibold text-slate-700 dark:text-slate-300">
              対象入試区分
            </span>
            <div className="flex flex-wrap gap-4">
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={hasRecommendation}
                  onChange={(e) => setHasRecommendation(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-indigo-600"
                />
                <span>私立（推薦入試）</span>
              </label>
              <label className="inline-flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={hasGeneral}
                  onChange={(e) => setHasGeneral(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-indigo-600"
                />
                <span>私立（一般入試）</span>
              </label>
            </div>
          </div>

          <div>
            <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-300">
              公式過去問ページURL（任意）
            </label>
            <input
              type="url"
              value={officialPastExamUrl}
              onChange={(e) => setOfficialPastExamUrl(e.target.value)}
              placeholder="https://example.ed.jp/admission/past_exam/"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
            />
          </div>

          <div>
            <label className="mb-1 block font-semibold text-slate-700 dark:text-slate-300">
              メモ・出題傾向（任意）
            </label>
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="例: 推薦は適性検査＋面接、一般は国数英3教科など"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-700 dark:bg-slate-800"
            />
          </div>

          <div className="flex justify-end gap-2 border-t border-slate-200 pt-3 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-200 px-4 py-2 font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
            >
              キャンセル
            </button>
            <button
              type="submit"
              disabled={!name.trim() || isSaving}
              className="rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              {isSaving ? '登録中...' : '登録する'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
