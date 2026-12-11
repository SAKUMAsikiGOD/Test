import {
  BookOpen,
  DatabaseBackup,
  Moon,
  Plus,
  School,
  Search,
  Sun,
  X,
} from 'lucide-react';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onOpenUpload: () => void;
  onOpenAddSchool: () => void;
  onOpenBackup: () => void;
  onResetHome: () => void;
  totalFilesCount: number;
}

export function Header({
  searchQuery,
  onSearchChange,
  darkMode,
  onToggleDarkMode,
  onOpenUpload,
  onOpenAddSchool,
  onOpenBackup,
  onResetHome,
  totalFilesCount,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/90">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={onResetHome}
          className="flex items-center gap-3 text-left transition hover:opacity-85"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base font-bold tracking-tight text-slate-900 sm:text-lg dark:text-white">
                47都道府県 高校入試過去問ポータル
              </h1>
              <span className="hidden rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700 sm:inline-block dark:bg-blue-950 dark:text-blue-300">
                保存 {totalFilesCount}件
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              公立共通テスト・私立推薦/一般 公式リンク検索＆PDF閲覧・ZIP一括DL
            </p>
          </div>
        </button>

        <div className="order-3 w-full sm:order-2 sm:max-w-xs md:max-w-sm lg:max-w-md">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="都道府県・学校名・教科・年度で検索..."
              aria-label="過去問や都道府県を検索"
              className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2 pr-9 pl-9 text-sm text-slate-900 placeholder-slate-400 transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:focus:bg-slate-800"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="検索をクリア"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <div className="order-2 flex items-center gap-2 sm:order-3">
          <button
            type="button"
            onClick={onOpenUpload}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-blue-700 sm:text-sm"
          >
            <Plus className="h-4 w-4" />
            <span>PDF登録</span>
          </button>

          <button
            type="button"
            onClick={onOpenAddSchool}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-medium text-slate-700 transition hover:bg-slate-50 sm:text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            title="私立高校（推薦入試・一般入試）を追加"
          >
            <School className="h-4 w-4 text-indigo-500" />
            <span className="hidden md:inline">私立校追加</span>
          </button>

          <button
            type="button"
            onClick={onOpenBackup}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            title="バックアップ・復元・GitHub同梱設定"
            aria-label="バックアップと復元"
          >
            <DatabaseBackup className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onToggleDarkMode}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            title={darkMode ? 'ライトモードへ切替' : 'ダークモードへ切替'}
            aria-label="カラーテーマ切替"
          >
            {darkMode ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  );
}
