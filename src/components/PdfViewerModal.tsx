import { useEffect, useState } from 'react';
import { Columns2, Download, ExternalLink, FileText, Maximize2, X } from 'lucide-react';
import { DOCUMENT_ROLE_LABELS, SUBJECT_LABELS } from '../data/constants';
import { PREFECTURE_BY_CODE } from '../data/prefectures';
import { downloadSingleExamFile } from '../lib/zipDownload';
import type { ExamFileRecord } from '../types/exam';

interface PdfViewerModalProps {
  isOpen: boolean;
  allFiles: ExamFileRecord[];
  initialLeftFile: ExamFileRecord | null;
  initialRightFile?: ExamFileRecord | null;
  initialSplitMode?: boolean;
  onClose: () => void;
}

function useObjectUrl(file: ExamFileRecord | null): string | null {
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!file) {
      setUrl(null);
      return;
    }
    if (file.hostedUrl) {
      setUrl(file.hostedUrl);
      return;
    }
    if (!file.blob) {
      setUrl(null);
      return;
    }
    const objectUrl = URL.createObjectURL(file.blob);
    setUrl(objectUrl);
    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [file]);

  return url;
}

function ViewerPane({
  file,
  allFiles,
  onSelectFile,
  label,
}: {
  file: ExamFileRecord | null;
  allFiles: ExamFileRecord[];
  onSelectFile: (id: string) => void;
  label: string;
}) {
  const url = useObjectUrl(file);
  const isAudio = file?.mimeType.startsWith('audio/');

  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-950">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-white px-3 py-2 dark:border-slate-700 dark:bg-slate-900">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <span className="shrink-0 rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {label}
          </span>
          <select
            value={file?.id ?? ''}
            onChange={(e) => onSelectFile(e.target.value)}
            aria-label={`${label}のファイル選択`}
            className="min-w-0 flex-1 truncate rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-medium text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            <option value="">-- ファイルを選択 --</option>
            {allFiles.map((f) => {
              const pref = PREFECTURE_BY_CODE[f.prefCode]?.shortName ?? f.prefCode;
              return (
                <option key={f.id} value={f.id}>
                  [{pref}] {f.year}年度 {SUBJECT_LABELS[f.subject]} (
                  {DOCUMENT_ROLE_LABELS[f.documentRole]}) - {f.fileName}
                </option>
              );
            })}
          </select>
        </div>

        {file && url && (
          <div className="flex items-center gap-1.5">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              title="新しいタブで開く"
            >
              <ExternalLink className="h-3 w-3" />
              <span className="hidden sm:inline">別タブ</span>
            </a>
            <button
              type="button"
              onClick={() => downloadSingleExamFile(file)}
              className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-blue-700"
            >
              <Download className="h-3 w-3" />
              <span>保存</span>
            </button>
          </div>
        )}
      </div>

      <div className="relative flex-1 overflow-hidden bg-slate-200 dark:bg-slate-950">
        {!file || !url ? (
          <div className="flex h-full flex-col items-center justify-center p-6 text-center text-slate-500">
            <FileText className="h-10 w-10 text-slate-400" />
            <p className="mt-2 text-xs font-medium">上のドロップダウンから表示するPDFを選択してください</p>
          </div>
        ) : isAudio ? (
          <div className="flex h-full flex-col items-center justify-center p-8 text-center">
            <p className="mb-4 text-sm font-bold text-slate-800 dark:text-slate-200">
              {file.fileName}
            </p>
            <audio controls src={url} className="w-full max-w-md" />
          </div>
        ) : (
          <iframe
            title={file.fileName}
            src={url}
            className="h-full w-full border-0 bg-white"
          />
        )}
      </div>
    </div>
  );
}

export function PdfViewerModal({
  isOpen,
  allFiles,
  initialLeftFile,
  initialRightFile = null,
  initialSplitMode = false,
  onClose,
}: PdfViewerModalProps) {
  const [splitMode, setSplitMode] = useState(initialSplitMode);
  const [leftId, setLeftId] = useState<string>(initialLeftFile?.id ?? '');
  const [rightId, setRightId] = useState<string>(initialRightFile?.id ?? '');

  useEffect(() => {
    if (isOpen) {
      setSplitMode(initialSplitMode);
      setLeftId(initialLeftFile?.id ?? '');
      setRightId(initialRightFile?.id ?? '');
    }
  }, [isOpen, initialLeftFile, initialRightFile, initialSplitMode]);

  if (!isOpen) return null;

  const leftFile = allFiles.find((f) => f.id === leftId) ?? null;
  const rightFile = allFiles.find((f) => f.id === rightId) ?? null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-slate-950/75 p-2 backdrop-blur-xs sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="過去問PDFビューア"
    >
      <div className="mx-auto flex h-full w-full max-w-7xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-4 py-2.5 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              過去問ビューア {splitMode ? '（2画面比較モード）' : '（単体閲覧）'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSplitMode((v) => !v)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                splitMode
                  ? 'bg-blue-600 text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              {splitMode ? <Maximize2 className="h-3.5 w-3.5" /> : <Columns2 className="h-3.5 w-3.5" />}
              <span>{splitMode ? '単体表示に戻す' : '2画面で問題と正答を比較'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              aria-label="ビューアを閉じる"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex min-h-0 flex-1 flex-col gap-3 p-3 md:flex-row">
          <ViewerPane
            file={leftFile}
            allFiles={allFiles}
            onSelectFile={setLeftId}
            label={splitMode ? '左ペイン（問題など）' : '閲覧ファイル'}
          />
          {splitMode && (
            <ViewerPane
              file={rightFile}
              allFiles={allFiles}
              onSelectFile={setRightId}
              label="右ペイン（正答・解説など）"
            />
          )}
        </div>
      </div>
    </div>
  );
}
