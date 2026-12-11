import { useState, type ChangeEvent } from 'react';
import { DatabaseBackup, Download, FileCode2, Upload, X } from 'lucide-react';
import {
  exportArchiveBackup,
  importArchiveBackup,
  type BackupPayload,
} from '../lib/storage';
import { triggerBlobDownload } from '../lib/zipDownload';

interface BackupRestoreModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRestored: () => Promise<void>;
}

export function BackupRestoreModal({
  isOpen,
  onClose,
  onRestored,
}: BackupRestoreModalProps) {
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const handleExport = async () => {
    setIsProcessing(true);
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const payload = await exportArchiveBackup(true);
      const blob = new Blob([JSON.stringify(payload, null, 2)], {
        type: 'application/json',
      });
      const dateStr = new Date().toISOString().slice(0, 10);
      triggerBlobDownload(blob, `exam-archive-backup-${dateStr}.json`);
      setStatusMessage(
        `バックアップを作成しました（過去問 ${payload.files.length}件、私立登録 ${payload.customSchools.length}校）。`,
      );
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'エクスポートに失敗しました。');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleImport = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsProcessing(true);
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as BackupPayload;
      const res = await importArchiveBackup(parsed);
      await onRestored();
      setStatusMessage(
        `復元が完了しました（ファイル ${res.importedFiles}件、私立高校 ${res.importedSchools}校）。`,
      );
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : 'バックアップファイルの読み込みに失敗しました。',
      );
    } finally {
      setIsProcessing(false);
      e.target.value = '';
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="バックアップとGitHub同梱設定"
    >
      <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <DatabaseBackup className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              データバックアップ・復元 ＆ GitHub公開案内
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

        <div className="space-y-4 p-5 text-xs">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              ブラウザ保存データのバックアップ・別端末移行
            </h3>
            <p className="mt-1 text-slate-600 dark:text-slate-400">
              登録したPDF・学習進捗・私立高校・カスタムURLを1つのJSONファイルに出力し、別PCのブラウザへ復元できます。
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleExport}
                disabled={isProcessing}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
              >
                <Download className="h-4 w-4" />
                <span>バックアップを書き出す (.json)</span>
              </button>

              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800">
                <Upload className="h-4 w-4" />
                <span>バックアップから復元</span>
                <input
                  type="file"
                  accept="application/json,.json"
                  onChange={handleImport}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 dark:border-blue-900/50 dark:bg-blue-950/20">
            <div className="flex items-center gap-2">
              <FileCode2 className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              <h3 className="text-sm font-bold text-blue-950 dark:text-blue-200">
                GitHub Pages で全閲覧者にPDFを同梱配布する場合
              </h3>
            </div>
            <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-300">
              著作権上問題のない自作資料や許諾済みPDFをリポジトリ内の{' '}
              <code className="rounded bg-white px-1 py-0.5 font-mono dark:bg-slate-900">
                public/pdfs/
              </code>{' '}
              に配置し、{' '}
              <code className="rounded bg-white px-1 py-0.5 font-mono dark:bg-slate-900">
                public/data/hosted-pdfs.json
              </code>{' '}
              へ追記して GitHub へプッシュすると、サイトを開いた全ユーザーが最初から閲覧・ダウンロードできるようになります。
            </p>
          </div>

          {statusMessage && (
            <div className="rounded-lg bg-emerald-50 p-3 font-medium text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200">
              {statusMessage}
            </div>
          )}

          {errorMessage && (
            <div className="rounded-lg bg-rose-50 p-3 font-medium text-rose-800 dark:bg-rose-950/50 dark:text-rose-200">
              {errorMessage}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
