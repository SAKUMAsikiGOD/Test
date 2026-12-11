import JSZip from 'jszip';
import {
  DOCUMENT_ROLE_LABELS,
  EXAM_CATEGORY_SHORT_LABELS,
  SUBJECT_LABELS,
} from '../data/constants';
import { PREFECTURE_BY_CODE } from '../data/prefectures';
import type { ExamFileRecord } from '../types/exam';
import { formatExamDownloadName, sanitizeFilePart } from './examUtils';

export async function resolveExamFileBlob(file: ExamFileRecord): Promise<Blob> {
  if (file.blob) {
    return file.blob;
  }
  if (file.hostedUrl) {
    const res = await fetch(file.hostedUrl);
    if (!res.ok) {
      throw new Error(`ファイルの取得に失敗しました (${res.status})`);
    }
    return res.blob();
  }
  throw new Error('ファイルデータが見つかりません。');
}

export function triggerBlobDownload(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function downloadSingleExamFile(file: ExamFileRecord): Promise<void> {
  const blob = await resolveExamFileBlob(file);
  const downloadName = formatExamDownloadName(file);
  triggerBlobDownload(blob, downloadName);
}

export async function buildExamFilesZipBlob(files: ExamFileRecord[]): Promise<Blob> {
  const zip = new JSZip();

  for (const file of files) {
    const blob = await resolveExamFileBlob(file);
    const prefName = sanitizeFilePart(PREFECTURE_BY_CODE[file.prefCode]?.name ?? file.prefCode);
    const schoolDir = sanitizeFilePart(
      `${file.schoolName}_${EXAM_CATEGORY_SHORT_LABELS[file.examCategory]}`,
    );
    const subj = sanitizeFilePart(SUBJECT_LABELS[file.subject]);
    const role = sanitizeFilePart(DOCUMENT_ROLE_LABELS[file.documentRole]);
    const extMatch = file.fileName.match(/(\.[a-zA-Z0-9]+)$/);
    const ext = extMatch ? extMatch[1] : '.pdf';
    const pathInZip = `${prefName}/${schoolDir}/${file.year}年度_${subj}_${role}_${file.id.slice(0, 6)}${ext}`;

    zip.file(pathInZip, blob);
  }

  return zip.generateAsync({ type: 'blob' });
}

export async function downloadExamFilesAsZip(
  files: ExamFileRecord[],
  zipFileName = '高校入試過去問アーカイブ.zip',
): Promise<void> {
  if (files.length === 0) return;
  const zipBlob = await buildExamFilesZipBlob(files);
  triggerBlobDownload(zipBlob, zipFileName);
}
