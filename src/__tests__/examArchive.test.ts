import JSZip from 'jszip';
import { describe, expect, it } from 'vitest';
import { ADSENSE_CONFIG, AFFILIATE_CONFIG, SITE_LEGAL_INFO } from '../config/monetization';
import { OFFICIAL_EXAM_PDFS } from '../data/officialExamPdfs';
import { PREFECTURES, PREFECTURE_BY_CODE } from '../data/prefectures';
import {
  filterExamFiles,
  filterOfficialPdfs,
  filterPrefectures,
  formatExamDownloadName,
  guessMetadataFromFileName,
} from '../lib/examUtils';
import {
  buildAmazonSearchUrl,
  buildRakutenSearchUrl,
  getPastExamBookKeyword,
} from '../lib/monetizationUtils';
import { buildExamFilesZipBlob } from '../lib/zipDownload';
import type { ExamFileRecord } from '../types/exam';

describe('47都道府県カタログの網羅性検証', () => {
  it('JISコード 01〜47 の47都道府県がすべて重複なく登録されている', () => {
    expect(PREFECTURES).toHaveLength(47);
    const codes = new Set(PREFECTURES.map((p) => p.code));
    expect(codes.size).toBe(47);

    for (let i = 1; i <= 47; i += 1) {
      const code = String(i).padStart(2, '0');
      const pref = PREFECTURE_BY_CODE[code];
      expect(pref).toBeDefined();
      expect(pref.officialPastExamUrl).toMatch(/^https?:\/\//);
      expect(pref.officialInfoUrl).toMatch(/^https?:\/\//);
      expect(pref.subjects.length).toBeGreaterThanOrEqual(5);
    }
  });
});

describe('検索・フィルタリングロジック', () => {
  const sampleFiles: ExamFileRecord[] = [
    {
      id: '1',
      source: 'local',
      prefCode: '13',
      schoolName: '公立共通テスト',
      examCategory: 'public_common',
      year: 2026,
      subject: 'math',
      documentRole: 'question',
      fileName: 'tokyo_2026_math.pdf',
      mimeType: 'application/pdf',
      fileSize: 1024,
      blob: new Blob(['%PDF-1.4 test'], { type: 'application/pdf' }),
      status: 'unstarted',
      createdAt: '2026-03-01T00:00:00Z',
    },
    {
      id: '2',
      source: 'local',
      prefCode: '27',
      schoolName: 'サンプル私立高校',
      examCategory: 'private_recommendation',
      year: 2025,
      subject: 'essay',
      documentRole: 'question',
      fileName: 'osaka_suisen_2025_essay.pdf',
      mimeType: 'application/pdf',
      fileSize: 2048,
      blob: new Blob(['%PDF-1.4 test2'], { type: 'application/pdf' }),
      status: 'completed',
      createdAt: '2025-02-01T00:00:00Z',
    },
  ];

  it('地方・都道府県キーワードで都道府県を絞り込める', () => {
    const kanto = filterPrefectures(PREFECTURES, {
      region: '関東',
      prefCode: 'all',
      searchQuery: '',
    });
    expect(kanto).toHaveLength(7);

    const tokyo = filterPrefectures(PREFECTURES, {
      region: 'all',
      prefCode: 'all',
      searchQuery: '都立',
    });
    expect(tokyo.some((p) => p.code === '13')).toBe(true);
  });

  it('入試区分（公立共通・私立推薦）と教科でファイルを絞り込める', () => {
    const publicOnly = filterExamFiles(sampleFiles, {
      searchQuery: '',
      region: 'all',
      prefCode: 'all',
      examCategory: 'public_common',
      subject: 'all',
      year: 'all',
    });
    expect(publicOnly).toHaveLength(1);
    expect(publicOnly[0].id).toBe('1');

    const privateRec = filterExamFiles(sampleFiles, {
      searchQuery: '',
      region: 'all',
      prefCode: 'all',
      examCategory: 'private_recommendation',
      subject: 'essay',
      year: 2025,
    });
    expect(privateRec).toHaveLength(1);
    expect(privateRec[0].id).toBe('2');
  });

  it('ファイル名から年度・教科・種別・区分を自動推測できる', () => {
    const guessed = guessMetadataFromFileName('R7_東京都立_英語_正答.pdf');
    expect(guessed.year).toBe(2025);
    expect(guessed.subject).toBe('english');
    expect(guessed.documentRole).toBe('answer_key');
    expect(guessed.examCategory).toBe('public_common');

    const suisen = guessMetadataFromFileName('2026_私立推薦_数学_問題.pdf');
    expect(suisen.year).toBe(2026);
    expect(suisen.subject).toBe('math');
    expect(suisen.documentRole).toBe('question');
    expect(suisen.examCategory).toBe('private_recommendation');
  });
});

describe('ZIPアーカイブ生成とダウンロード名整形', () => {
  it('ダウンロードファイル名を都道府県・区分・年度・教科で整形し、ZIP内に階層化して格納できる', async () => {
    const rec: ExamFileRecord = {
      id: 'abc12345',
      source: 'local',
      prefCode: '13',
      schoolName: '公立共通テスト',
      examCategory: 'public_common',
      year: 2026,
      subject: 'japanese',
      documentRole: 'question',
      fileName: 'kokugo.pdf',
      mimeType: 'application/pdf',
      fileSize: 12,
      blob: new Blob(['%PDF-1.4\n'], { type: 'application/pdf' }),
      status: 'unstarted',
      createdAt: '2026-03-01T00:00:00Z',
    };

    const name = formatExamDownloadName(rec);
    expect(name).toBe('東京都_公立共通テスト_公立共通_2026年度_国語_問題冊子.pdf');

    const zipBlob = await buildExamFilesZipBlob([rec]);
    const loaded = await JSZip.loadAsync(await zipBlob.arrayBuffer());
    const fileEntries = Object.values(loaded.files)
      .filter((entry) => !entry.dir)
      .map((entry) => entry.name);
    expect(fileEntries).toHaveLength(1);
    expect(fileEntries[0]).toContain('東京都/公立共通テスト_公立共通/2026年度_国語_問題冊子_abc123.pdf');
  });
});

describe('公式PDF直接リンクカタログ', () => {
  it('すべての公式PDFエントリがHTTPS URLを持ち、都道府県・教科・年度で絞り込める', () => {
    expect(OFFICIAL_EXAM_PDFS.length).toBeGreaterThan(200);
    for (const item of OFFICIAL_EXAM_PDFS) {
      expect(item.url).toMatch(/^https:\/\//);
      expect(PREFECTURE_BY_CODE[item.prefCode]).toBeDefined();
      if (/国語|国－/.test(item.title)) expect(item.subject).toBe('japanese');
      if (/数学|数－/.test(item.title)) expect(item.subject).toBe('math');
      if (/社会|社－/.test(item.title)) expect(item.subject).toBe('social');
      if (/理科|理－/.test(item.title)) expect(item.subject).toBe('science');
      if (/英語|英－/.test(item.title)) expect(item.subject).toBe('english');
    }

    const tokyoMath = filterOfficialPdfs(OFFICIAL_EXAM_PDFS, {
      searchQuery: '',
      region: 'all',
      prefCode: '13',
      examCategory: 'public_common',
      subject: 'math',
      year: 'all',
    });
    expect(tokyoMath.length).toBeGreaterThanOrEqual(6);
    expect(tokyoMath.every((x) => x.prefCode === '13' && x.subject === 'math')).toBe(true);
    const years = new Set(tokyoMath.map((x) => x.year));
    expect(years.size).toBeGreaterThanOrEqual(3);
  });
});

describe('収益化・アフィリエイト・広告設定ヘルパー', () => {
  it('都道府県コードから市販過去問題集の検索キーワードを生成できる', () => {
    expect(getPastExamBookKeyword('13')).toBe('東京都 公立高校 入試 過去問題集');
    expect(getPastExamBookKeyword('all')).toBe('高校入試 過去問題集 赤本');
  });

  it('Amazon / 楽天のアフィリエイト検索URLを設定IDに応じて生成できる', () => {
    const plainAmazon = buildAmazonSearchUrl('東京都 高校入試 過去問題集');
    expect(plainAmazon).toContain('https://www.amazon.co.jp/s?');
    expect(plainAmazon).not.toContain('tag=');

    const taggedAmazon = buildAmazonSearchUrl('東京都 高校入試 過去問題集', 'sakuma-22');
    expect(taggedAmazon).toContain('tag=sakuma-22');

    const plainRakuten = buildRakutenSearchUrl('東京都 高校入試 過去問題集');
    expect(plainRakuten).toContain('https://books.rakuten.co.jp/search?');

    const taggedRakuten = buildRakutenSearchUrl(
      '東京都 高校入試 過去問題集',
      '1234abcd.5678efgh'
    );
    expect(taggedRakuten).toContain('https://hb.afl.rakuten.co.jp/hgc/1234abcd.5678efgh/');
  });

  it('広告設定・法的情報の初期テンプレートが安全に定義されている', () => {
    expect(typeof ADSENSE_CONFIG.enabled).toBe('boolean');
    if (ADSENSE_CONFIG.enabled) {
      expect(ADSENSE_CONFIG.clientId).toMatch(/^ca-pub-\d{16}$/);
      if (ADSENSE_CONFIG.slots.workspaceBottom) {
        expect(ADSENSE_CONFIG.slots.workspaceBottom).toMatch(/^\d+$/);
      }
    }
    expect(AFFILIATE_CONFIG.customOffers.length).toBeGreaterThanOrEqual(1);
    expect(SITE_LEGAL_INFO.siteName.length).toBeGreaterThan(0);
  });
});
