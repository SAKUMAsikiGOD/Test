import { Headphones, MapPin, Sparkles } from 'lucide-react';
import { REGIONS } from '../data/constants';
import { PREFECTURES } from '../data/prefectures';
import type { PrefectureCatalogEntry, RegionName } from '../types/exam';

interface JapanRegionBrowserProps {
  selectedPrefCode: string | 'all';
  selectedRegion: RegionName | 'all';
  onSelectPrefecture: (prefCode: string | 'all') => void;
  onSelectRegion: (region: RegionName | 'all') => void;
  fileCountByPref: Record<string, number>;
  officialPdfCountByPref: Record<string, number>;
  onCreateDemoSample: () => void;
  isCreatingDemo: boolean;
}

const REGION_ACCENTS: Record<RegionName, string> = {
  '北海道・東北': 'border-sky-200 bg-sky-50/70 text-sky-900 dark:border-sky-900/60 dark:bg-sky-950/30 dark:text-sky-200',
  関東: 'border-blue-200 bg-blue-50/70 text-blue-900 dark:border-blue-900/60 dark:bg-blue-950/30 dark:text-blue-200',
  中部: 'border-emerald-200 bg-emerald-50/70 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-200',
  近畿: 'border-indigo-200 bg-indigo-50/70 text-indigo-900 dark:border-indigo-900/60 dark:bg-indigo-950/30 dark:text-indigo-200',
  中国: 'border-amber-200 bg-amber-50/70 text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200',
  四国: 'border-teal-200 bg-teal-50/70 text-teal-900 dark:border-teal-900/60 dark:bg-teal-950/30 dark:text-teal-200',
  '九州・沖縄': 'border-rose-200 bg-rose-50/70 text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-200',
};

export function JapanRegionBrowser({
  selectedPrefCode,
  selectedRegion,
  onSelectPrefecture,
  onSelectRegion,
  fileCountByPref,
  officialPdfCountByPref,
  onCreateDemoSample,
  isCreatingDemo,
}: JapanRegionBrowserProps) {
  const prefsByRegion = REGIONS.reduce<Record<RegionName, PrefectureCatalogEntry[]>>(
    (acc, region) => {
      acc[region] = PREFECTURES.filter((p) => p.region === region);
      return acc;
    },
    {} as Record<RegionName, PrefectureCatalogEntry[]>,
  );

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2.5">
          <MapPin className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          <div>
            <h2 className="text-sm font-bold text-slate-900 sm:text-base dark:text-white">
              全国47都道府県から探す
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              都道府県をクリックすると教育委員会公式過去問ページと保存済みPDFが表示されます
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onCreateDemoSample}
            disabled={isCreatingDemo}
            className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100 disabled:opacity-50 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300 dark:hover:bg-blue-900/60"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{isCreatingDemo ? 'サンプル生成中...' : '体験用サンプルPDF（問題＋正答）を追加'}</span>
          </button>

          {selectedPrefCode !== 'all' && (
            <button
              type="button"
              onClick={() => onSelectPrefecture('all')}
              className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              全国表示に戻す
            </button>
          )}
        </div>
      </div>

      {/* 地方タブ */}
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => {
            onSelectRegion('all');
            onSelectPrefecture('all');
          }}
          className={`rounded-full px-3 py-1 text-xs font-medium transition ${
            selectedRegion === 'all' && selectedPrefCode === 'all'
              ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
              : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700'
          }`}
        >
          全国 (47)
        </button>
        {REGIONS.map((region) => (
          <button
            key={region}
            type="button"
            onClick={() => {
              onSelectRegion(region);
              onSelectPrefecture('all');
            }}
            className={`rounded-full px-3 py-1 text-xs font-medium transition ${
              selectedRegion === region
                ? 'bg-blue-600 text-white'
                : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100 dark:bg-slate-900 dark:text-slate-300 dark:ring-slate-700'
            }`}
          >
            {region} ({prefsByRegion[region].length})
          </button>
        ))}
      </div>

      {/* 地方別グリッド */}
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {REGIONS.filter((r) => selectedRegion === 'all' || selectedRegion === r).map((region) => (
          <div
            key={region}
            className={`rounded-xl border p-3 ${REGION_ACCENTS[region]}`}
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-bold tracking-wide">{region}</span>
              <span className="text-[11px] opacity-75">
                {prefsByRegion[region].length}都道府県
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {prefsByRegion[region].map((pref) => {
                const count = fileCountByPref[pref.code] ?? 0;
                const officialCount = officialPdfCountByPref[pref.code] ?? 0;
                const isSelected = selectedPrefCode === pref.code;
                return (
                  <button
                    key={pref.code}
                    type="button"
                    onClick={() => onSelectPrefecture(pref.code)}
                    title={`${pref.name}（公式PDF直リンク ${officialCount}件 / 保存済み ${count}件）`}
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                      isSelected
                        ? 'bg-blue-600 text-white shadow-sm ring-2 ring-blue-400/50'
                        : 'bg-white/95 text-slate-800 shadow-2xs hover:bg-white dark:bg-slate-900/90 dark:text-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span>{pref.shortName}</span>
                    {pref.hasListeningInfo && (
                      <Headphones
                        className={`h-3 w-3 ${isSelected ? 'text-blue-100' : 'text-slate-400'}`}
                        aria-label="リスニング公開あり"
                      />
                    )}
                    {officialCount > 0 && (
                      <span
                        className={`rounded-full px-1.5 py-0.2 text-[10px] font-bold ${
                          isSelected
                            ? 'bg-white/25 text-white'
                            : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                        }`}
                      >
                        PDF {officialCount}
                      </span>
                    )}
                    {count > 0 && (
                      <span
                        className={`rounded-full px-1.5 py-0.2 text-[10px] font-bold ${
                          isSelected
                            ? 'bg-white/25 text-white'
                            : 'bg-blue-100 text-blue-700 dark:bg-blue-900/60 dark:text-blue-200'
                        }`}
                      >
                        保存 {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
