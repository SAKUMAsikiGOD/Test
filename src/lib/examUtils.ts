import {
  DOCUMENT_ROLE_LABELS,
  EXAM_CATEGORY_SHORT_LABELS,
  SUBJECT_LABELS,
} from '../data/constants';
import type { OfficialExamPdfLink } from '../data/officialExamPdfs';
import { PREFECTURE_BY_CODE } from '../data/prefectures';
import type {
  DocumentRole,
  ExamCategory,
  ExamFileRecord,
  ExamFilterState,
  PrefectureCatalogEntry,
  SubjectId,
} from '../types/exam';

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function sanitizeFilePart(value: string): string {
  return value.replace(/[\\/:*?"<>|]/g, '_').trim();
}

export function formatExamDownloadName(file: ExamFileRecord): string {
  const pref = PREFECTURE_BY_CODE[file.prefCode]?.name ?? file.prefCode;
  const cat = EXAM_CATEGORY_SHORT_LABELS[file.examCategory];
  const subj = SUBJECT_LABELS[file.subject];
  const role = DOCUMENT_ROLE_LABELS[file.documentRole];
  const extMatch = file.fileName.match(/(\.[a-zA-Z0-9]+)$/);
  const ext = extMatch ? extMatch[1] : '.pdf';
  return sanitizeFilePart(`${pref}_${file.schoolName}_${cat}_${file.year}年度_${subj}_${role}`) + ext;
}

export function filterPrefectures(
  prefectures: PrefectureCatalogEntry[],
  filter: Pick<ExamFilterState, 'region' | 'prefCode' | 'searchQuery'>,
): PrefectureCatalogEntry[] {
  const q = filter.searchQuery.trim().toLowerCase();
  return prefectures.filter((pref) => {
    if (filter.region !== 'all' && pref.region !== filter.region) {
      return false;
    }
    if (filter.prefCode !== 'all' && pref.code !== filter.prefCode) {
      return false;
    }
    if (q) {
      const target =
        `${pref.name} ${pref.shortName} ${pref.region} ${pref.boardName} ${pref.examTitle}`.toLowerCase();
      return target.includes(q);
    }
    return true;
  });
}

export function filterExamFiles(
  files: ExamFileRecord[],
  filter: ExamFilterState,
  prefecturesMap: Record<string, PrefectureCatalogEntry> = PREFECTURE_BY_CODE,
): ExamFileRecord[] {
  const q = filter.searchQuery.trim().toLowerCase();
  return files
    .filter((file) => {
      const pref = prefecturesMap[file.prefCode];
      if (filter.region !== 'all' && pref?.region !== filter.region) {
        return false;
      }
      if (filter.prefCode !== 'all' && file.prefCode !== filter.prefCode) {
        return false;
      }
      if (filter.examCategory !== 'all' && file.examCategory !== filter.examCategory) {
        return false;
      }
      if (filter.subject !== 'all' && file.subject !== filter.subject) {
        return false;
      }
      if (filter.year !== 'all' && file.year !== filter.year) {
        return false;
      }
      if (q) {
        const text = [
          pref?.name ?? '',
          file.schoolName,
          file.fileName,
          file.memo ?? '',
          SUBJECT_LABELS[file.subject],
          EXAM_CATEGORY_SHORT_LABELS[file.examCategory],
          String(file.year),
        ]
          .join(' ')
          .toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    })
    .sort((a, b) => b.year - a.year || b.createdAt.localeCompare(a.createdAt));
}

export interface GuessedFileMeta {
  year?: number;
  subject?: SubjectId;
  documentRole?: DocumentRole;
  examCategory?: ExamCategory;
}

/**
 * アップロードされたファイル名から年度・教科・ファイル種別・入試区分を推測する
 */
export function guessMetadataFromFileName(fileName: string): GuessedFileMeta {
  const lower = fileName.toLowerCase();
  const result: GuessedFileMeta = {};

  // 西暦4桁 (2015-2030)
  const seireki = fileName.match(/(20[12][0-9])/);
  if (seireki) {
    result.year = Number(seireki[1]);
  } else {
    // 令和 (R5, R6, R7, R8, 令和7 など)
    const reiwa = fileName.match(/(?:r|令和)\s*([1-9][0-9]?)/i);
    if (reiwa) {
      result.year = 2018 + Number(reiwa[1]);
    }
  }

  // 教科
  if (/国語|kokugo|japanese/.test(lower)) result.subject = 'japanese';
  else if (/数学|sugaku|math/.test(lower)) result.subject = 'math';
  else if (/英語|eigo|english|リスニング/.test(lower)) result.subject = 'english';
  else if (/理科|rika|science/.test(lower)) result.subject = 'science';
  else if (/社会|shakai|social/.test(lower)) result.subject = 'social';
  else if (/作文|小論文|essay/.test(lower)) result.subject = 'essay';
  else if (/適性|総合|aptitude/.test(lower)) result.subject = 'aptitude';

  // 種別
  if (/正答|解答解説|解答例|答え|answer_key|seito|kaitou/.test(lower)) {
    result.documentRole = 'answer_key';
  } else if (/解答用紙|answer_sheet|youshi/.test(lower)) {
    result.documentRole = 'answer_sheet';
  } else if (/リスニング|放送|音声|script|listening/.test(lower)) {
    result.documentRole = 'listening_script';
  } else if (/問題|mondai|question/.test(lower)) {
    result.documentRole = 'question';
  }

  // 入試区分
  if (/推薦|suisen/.test(lower)) {
    result.examCategory = 'private_recommendation';
  } else if (/私立|一般|ippan/.test(lower) && !/公立|都立|県立|府立|道立/.test(lower)) {
    result.examCategory = 'private_general';
  } else if (/公立|共通|都立|県立|府立|道立|学力検査/.test(lower)) {
    result.examCategory = 'public_common';
  }

  return result;
}

export function filterOfficialPdfs(
  pdfs: OfficialExamPdfLink[],
  filter: ExamFilterState,
  prefecturesMap: Record<string, PrefectureCatalogEntry> = PREFECTURE_BY_CODE,
): OfficialExamPdfLink[] {
  if (filter.examCategory === 'private_recommendation' || filter.examCategory === 'private_general') {
    return [];
  }
  const q = filter.searchQuery.trim().toLowerCase();
  return pdfs
    .filter((pdf) => {
      const pref = prefecturesMap[pdf.prefCode];
      if (filter.region !== 'all' && pref?.region !== filter.region) {
        return false;
      }
      if (filter.prefCode !== 'all' && pdf.prefCode !== filter.prefCode) {
        return false;
      }
      if (filter.subject !== 'all' && pdf.subject !== filter.subject) {
        return false;
      }
      if (filter.year !== 'all' && pdf.year !== filter.year) {
        return false;
      }
      if (q) {
        const text = [
          pref?.name ?? '',
          pdf.title,
          SUBJECT_LABELS[pdf.subject],
          DOCUMENT_ROLE_LABELS[pdf.documentRole],
          String(pdf.year),
        ]
          .join(' ')
          .toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    })
    .sort((a, b) => b.year - a.year || a.prefCode.localeCompare(b.prefCode));
}
