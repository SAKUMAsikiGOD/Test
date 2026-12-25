import { useCallback, useEffect, useMemo, useState } from 'react';
import { AdBannerSlot } from './components/AdBannerSlot';
import { AddPrivateSchoolModal } from './components/AddPrivateSchoolModal';
import { BackupRestoreModal } from './components/BackupRestoreModal';
import { Header } from './components/Header';
import { JapanRegionBrowser } from './components/JapanRegionBrowser';
import { LegalInfoModal, type LegalModalTab } from './components/LegalInfoModal';
import { PdfViewerModal } from './components/PdfViewerModal';
import { PrefectureExamWorkspace } from './components/PrefectureExamWorkspace';
import { UploadExamModal } from './components/UploadExamModal';
import { ADSENSE_CONFIG, SITE_LEGAL_INFO } from './config/monetization';
import { OFFICIAL_EXAM_PDFS } from './data/officialExamPdfs';
import { PREFECTURE_BY_CODE, PREFECTURES } from './data/prefectures';
import { DEFAULT_PRIVATE_SCHOOLS } from './data/privateSchools';
import { filterExamFiles, filterOfficialPdfs, filterPrefectures } from './lib/examUtils';
import { ensureAdSenseScriptLoaded } from './lib/monetizationUtils';
import { createDemoExamPair } from './lib/samplePdfGenerator';
import {
  clearUrlOverride,
  deleteCustomSchool,
  deleteLocalExamFile,
  fetchHostedPdfManifest,
  getAllCustomSchools,
  getAllLocalExamFiles,
  getAllUrlOverrides,
  saveCustomSchool,
  saveLocalExamFile,
  saveUrlOverride,
  updateExamFileStudyMeta,
} from './lib/storage';
import { downloadExamFilesAsZip, downloadSingleExamFile } from './lib/zipDownload';
import type {
  ExamCategory,
  ExamFileRecord,
  RegionName,
  SchoolEntry,
  StudyStatus,
  SubjectId,
} from './types/exam';

function readInitialPrefFromUrl(): string | 'all' {
  if (typeof window === 'undefined') return 'all';
  const params = new URLSearchParams(window.location.search);
  const pref = params.get('pref');
  if (pref && PREFECTURE_BY_CODE[pref]) return pref;
  return 'all';
}

export function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('exam-archive-theme') === 'dark';
  });

  const [localFiles, setLocalFiles] = useState<ExamFileRecord[]>([]);
  const [hostedFiles, setHostedFiles] = useState<ExamFileRecord[]>([]);
  const [customSchools, setCustomSchools] = useState<SchoolEntry[]>([]);
  const [urlOverrides, setUrlOverrides] = useState<Record<string, string>>({});

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState<RegionName | 'all'>('all');
  const [selectedPrefCode, setSelectedPrefCode] = useState<string | 'all'>(readInitialPrefFromUrl);
  const [examCategory, setExamCategory] = useState<ExamCategory | 'all'>('all');
  const [subject, setSubject] = useState<SubjectId | 'all'>('all');
  const [year, setYear] = useState<number | 'all'>('all');

  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [droppedUploadFiles, setDroppedUploadFiles] = useState<File[] | undefined>(undefined);
  const [addSchoolModalOpen, setAddSchoolModalOpen] = useState(false);
  const [backupModalOpen, setBackupModalOpen] = useState(false);
  const [legalModalState, setLegalModalState] = useState<{
    isOpen: boolean;
    tab: LegalModalTab;
  }>({
    isOpen: false,
    tab: 'privacy',
  });

  const [viewerState, setViewerState] = useState<{
    isOpen: boolean;
    left: ExamFileRecord | null;
    right: ExamFileRecord | null;
    splitMode: boolean;
  }>({
    isOpen: false,
    left: null,
    right: null,
    splitMode: false,
  });

  const [isCreatingDemo, setIsCreatingDemo] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('exam-archive-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const loadAllData = useCallback(async () => {
    const [locals, hosted, schools, overrides] = await Promise.all([
      getAllLocalExamFiles(),
      fetchHostedPdfManifest(),
      getAllCustomSchools(),
      getAllUrlOverrides(),
    ]);
    setLocalFiles(locals);
    setHostedFiles(hosted);
    setCustomSchools(schools);
    setUrlOverrides(overrides);
  }, []);

  useEffect(() => {
    loadAllData();
  }, [loadAllData]);

  useEffect(() => {
    ensureAdSenseScriptLoaded();
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    if (selectedPrefCode === 'all') {
      url.searchParams.delete('pref');
    } else {
      url.searchParams.set('pref', selectedPrefCode);
    }
    window.history.replaceState({}, '', url.toString());
  }, [selectedPrefCode]);

  const allFiles = useMemo(() => [...hostedFiles, ...localFiles], [hostedFiles, localFiles]);

  const allSchools = useMemo(() => {
    const merged = [...DEFAULT_PRIVATE_SCHOOLS, ...customSchools];
    return merged.filter((s) => {
      if (selectedPrefCode !== 'all' && s.prefCode !== selectedPrefCode) return false;
      if (selectedRegion !== 'all') {
        const pref = PREFECTURE_BY_CODE[s.prefCode];
        if (pref?.region !== selectedRegion) return false;
      }
      if (examCategory === 'private_recommendation' || examCategory === 'private_general') {
        return s.supportedCategories.includes(examCategory);
      }
      return true;
    });
  }, [customSchools, selectedPrefCode, selectedRegion, examCategory]);

  const fileCountByPref = useMemo(() => {
    const map: Record<string, number> = {};
    for (const f of allFiles) {
      map[f.prefCode] = (map[f.prefCode] ?? 0) + 1;
    }
    return map;
  }, [allFiles]);

  const officialPdfCountByPref = useMemo(() => {
    const map: Record<string, number> = {};
    for (const p of OFFICIAL_EXAM_PDFS) {
      map[p.prefCode] = (map[p.prefCode] ?? 0) + 1;
    }
    return map;
  }, []);

  const matchingPrefectures = useMemo(
    () =>
      filterPrefectures(PREFECTURES, {
        region: selectedRegion,
        prefCode: selectedPrefCode,
        searchQuery,
      }),
    [selectedRegion, selectedPrefCode, searchQuery],
  );

  const filteredFiles = useMemo(
    () =>
      filterExamFiles(allFiles, {
        searchQuery,
        region: selectedRegion,
        prefCode: selectedPrefCode,
        examCategory,
        subject,
        year,
      }),
    [allFiles, searchQuery, selectedRegion, selectedPrefCode, examCategory, subject, year],
  );

  const filteredOfficialPdfs = useMemo(
    () =>
      filterOfficialPdfs(OFFICIAL_EXAM_PDFS, {
        searchQuery,
        region: selectedRegion,
        prefCode: selectedPrefCode,
        examCategory,
        subject,
        year,
      }),
    [searchQuery, selectedRegion, selectedPrefCode, examCategory, subject, year],
  );

  const selectedPrefecture =
    selectedPrefCode !== 'all' ? (PREFECTURE_BY_CODE[selectedPrefCode] ?? null) : null;

  const handleCreateDemoSample = async () => {
    setIsCreatingDemo(true);
    try {
      const targetPref = selectedPrefCode !== 'all' ? selectedPrefCode : '13';
      const demoPair = await createDemoExamPair(targetPref);
      for (const rec of demoPair) {
        await saveLocalExamFile(rec);
      }
      await loadAllData();
      setSelectedPrefCode(targetPref);
      showToast(
        `${PREFECTURE_BY_CODE[targetPref]?.name ?? ''}の体験用サンプルPDF（問題＋正答）を追加しました！`,
      );
    } finally {
      setIsCreatingDemo(false);
    }
  };

  const handleSaveFiles = async (records: ExamFileRecord[]) => {
    for (const r of records) {
      await saveLocalExamFile(r);
    }
    await loadAllData();
    showToast(`${records.length}件のファイルを保存しました。`);
  };

  const handleDeleteFile = async (id: string) => {
    await deleteLocalExamFile(id);
    await loadAllData();
    showToast('ファイルを削除しました。');
  };

  const handleUpdateStatus = async (id: string, status: StudyStatus) => {
    await updateExamFileStudyMeta(id, { status });
    await loadAllData();
  };

  const handleSaveSchool = async (school: SchoolEntry) => {
    await saveCustomSchool(school);
    await loadAllData();
    showToast(`「${school.name}」を登録しました。`);
  };

  const handleDeleteSchool = async (schoolId: string) => {
    await deleteCustomSchool(schoolId);
    await loadAllData();
    showToast('登録校を削除しました。');
  };

  const handleSaveUrlOverride = async (prefCode: string, url: string) => {
    await saveUrlOverride(prefCode, url);
    await loadAllData();
    showToast('公式URLを更新しました。');
  };

  const handleResetUrlOverride = async (prefCode: string) => {
    await clearUrlOverride(prefCode);
    await loadAllData();
    showToast('公式URLを初期設定に戻しました。');
  };

  const handleDownloadSingle = async (file: ExamFileRecord) => {
    await downloadSingleExamFile(file);
    showToast(`「${file.fileName}」をダウンロードしました。`);
  };

  const handleDownloadZip = async (targets: ExamFileRecord[]) => {
    const label = selectedPrefecture ? `${selectedPrefecture.name}_過去問` : '全国高校入試_過去問';
    await downloadExamFilesAsZip(targets, `${label}_${targets.length}件.zip`);
    showToast(`${targets.length}件をZIPアーカイブとしてダウンロードしました。`);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((d) => !d)}
        onOpenUpload={() => {
          setDroppedUploadFiles(undefined);
          setUploadModalOpen(true);
        }}
        onOpenAddSchool={() => setAddSchoolModalOpen(true)}
        onOpenBackup={() => setBackupModalOpen(true)}
        onResetHome={() => {
          setSelectedRegion('all');
          setSelectedPrefCode('all');
          setSearchQuery('');
          setExamCategory('all');
          setSubject('all');
          setYear('all');
        }}
        totalFilesCount={allFiles.length}
      />

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
        <JapanRegionBrowser
          selectedPrefCode={selectedPrefCode}
          selectedRegion={selectedRegion}
          onSelectPrefecture={(code) => setSelectedPrefCode(code)}
          onSelectRegion={(reg) => setSelectedRegion(reg)}
          fileCountByPref={fileCountByPref}
          officialPdfCountByPref={officialPdfCountByPref}
          onCreateDemoSample={handleCreateDemoSample}
          isCreatingDemo={isCreatingDemo}
        />

        <PrefectureExamWorkspace
          selectedPrefecture={selectedPrefecture}
          matchingPrefectures={matchingPrefectures}
          onSelectPrefecture={(code) => setSelectedPrefCode(code)}
          urlOverride={selectedPrefecture ? urlOverrides[selectedPrefecture.code] : undefined}
          onSaveUrlOverride={handleSaveUrlOverride}
          onResetUrlOverride={handleResetUrlOverride}
          examCategory={examCategory}
          onChangeExamCategory={setExamCategory}
          subject={subject}
          onChangeSubject={setSubject}
          year={year}
          onChangeYear={setYear}
          officialPdfs={filteredOfficialPdfs}
          files={filteredFiles}
          schools={allSchools}
          onOpenUploadModal={(dropped) => {
            setDroppedUploadFiles(dropped);
            setUploadModalOpen(true);
          }}
          onOpenAddSchool={() => setAddSchoolModalOpen(true)}
          onDeleteSchool={handleDeleteSchool}
          onViewFile={(file) =>
            setViewerState({
              isOpen: true,
              left: file,
              right: null,
              splitMode: false,
            })
          }
          onCompareFiles={(left, right) =>
            setViewerState({
              isOpen: true,
              left,
              right: right ?? null,
              splitMode: true,
            })
          }
          onDownloadSingle={handleDownloadSingle}
          onDownloadZip={handleDownloadZip}
          onDeleteFile={handleDeleteFile}
          onUpdateStatus={handleUpdateStatus}
        />

        <AdBannerSlot
          slotId={ADSENSE_CONFIG.slots.footerTop}
          format="horizontal"
          label="スポンサー広告"
        />
      </main>

      <footer className="mt-12 border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 px-4">
          <p>
            47都道府県 高校入試過去問ポータル＆アーカイブ — 公式リンクは各都道府県教育委員会ページへ接続し、取り込んだPDFはお使いのブラウザ（IndexedDB）に安全に保存されます。
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] font-medium">
            <button
              type="button"
              onClick={() => setLegalModalState({ isOpen: true, tab: 'privacy' })}
              className="text-slate-600 underline-offset-4 hover:text-blue-600 hover:underline dark:text-slate-300 dark:hover:text-blue-400"
            >
              プライバシーポリシー（広告・Cookie）
            </button>
            <button
              type="button"
              onClick={() => setLegalModalState({ isOpen: true, tab: 'disclaimer' })}
              className="text-slate-600 underline-offset-4 hover:text-blue-600 hover:underline dark:text-slate-300 dark:hover:text-blue-400"
            >
              免責事項・著作権について
            </button>
            <button
              type="button"
              onClick={() => setLegalModalState({ isOpen: true, tab: 'contact' })}
              className="text-slate-600 underline-offset-4 hover:text-blue-600 hover:underline dark:text-slate-300 dark:hover:text-blue-400"
            >
              運営者情報・お問い合わせ
            </button>
          </div>
          <p className="text-[11px] text-slate-400 dark:text-slate-500">
            © {new Date().getFullYear()} {SITE_LEGAL_INFO.operatorName}
          </p>
        </div>
      </footer>

      <PdfViewerModal
        isOpen={viewerState.isOpen}
        allFiles={allFiles}
        initialLeftFile={viewerState.left}
        initialRightFile={viewerState.right}
        initialSplitMode={viewerState.splitMode}
        onClose={() => setViewerState((s) => ({ ...s, isOpen: false }))}
      />

      <UploadExamModal
        isOpen={uploadModalOpen}
        defaultPrefCode={selectedPrefCode !== 'all' ? selectedPrefCode : '13'}
        defaultCategory={examCategory !== 'all' ? examCategory : 'public_common'}
        initialFiles={droppedUploadFiles}
        schools={[...DEFAULT_PRIVATE_SCHOOLS, ...customSchools]}
        onClose={() => setUploadModalOpen(false)}
        onSaveFiles={handleSaveFiles}
      />

      <AddPrivateSchoolModal
        isOpen={addSchoolModalOpen}
        defaultPrefCode={selectedPrefCode !== 'all' ? selectedPrefCode : '13'}
        onClose={() => setAddSchoolModalOpen(false)}
        onSaveSchool={handleSaveSchool}
      />

      <BackupRestoreModal
        isOpen={backupModalOpen}
        onClose={() => setBackupModalOpen(false)}
        onRestored={loadAllData}
      />

      <LegalInfoModal
        isOpen={legalModalState.isOpen}
        initialTab={legalModalState.tab}
        onClose={() => setLegalModalState((s) => ({ ...s, isOpen: false }))}
      />

      {toast && (
        <div
          role="status"
          className="fixed right-4 bottom-4 z-50 rounded-xl bg-slate-900 px-4 py-3 text-xs font-semibold text-white shadow-lg dark:bg-blue-600"
        >
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
