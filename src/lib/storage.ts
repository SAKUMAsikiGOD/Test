import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import type {
  ExamFileRecord,
  HostedPdfManifestItem,
  SchoolEntry,
  StudyStatus,
} from '../types/exam';

interface UrlOverrideRecord {
  prefCode: string;
  officialPastExamUrl: string;
  updatedAt: string;
}

interface ExamArchiveDB extends DBSchema {
  examFiles: {
    key: string;
    value: ExamFileRecord;
    indexes: {
      'by-prefCode': string;
      'by-examCategory': string;
      'by-year': number;
    };
  };
  customSchools: {
    key: string;
    value: SchoolEntry;
    indexes: {
      'by-prefCode': string;
    };
  };
  urlOverrides: {
    key: string;
    value: UrlOverrideRecord;
  };
}

const DB_NAME = 'highschool-exam-archive-db';
const DB_VERSION = 1;

let dbPromise: Promise<IDBPDatabase<ExamArchiveDB>> | null = null;

function getDb(): Promise<IDBPDatabase<ExamArchiveDB>> {
  if (!dbPromise) {
    dbPromise = openDB<ExamArchiveDB>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('examFiles')) {
          const store = db.createObjectStore('examFiles', { keyPath: 'id' });
          store.createIndex('by-prefCode', 'prefCode');
          store.createIndex('by-examCategory', 'examCategory');
          store.createIndex('by-year', 'year');
        }
        if (!db.objectStoreNames.contains('customSchools')) {
          const schoolStore = db.createObjectStore('customSchools', { keyPath: 'id' });
          schoolStore.createIndex('by-prefCode', 'prefCode');
        }
        if (!db.objectStoreNames.contains('urlOverrides')) {
          db.createObjectStore('urlOverrides', { keyPath: 'prefCode' });
        }
      },
    });
  }
  return dbPromise;
}

export async function getAllLocalExamFiles(): Promise<ExamFileRecord[]> {
  const db = await getDb();
  return db.getAll('examFiles');
}

export async function saveLocalExamFile(record: ExamFileRecord): Promise<void> {
  const db = await getDb();
  await db.put('examFiles', record);
}

export async function updateExamFileStudyMeta(
  id: string,
  updates: { status?: StudyStatus; memo?: string },
): Promise<ExamFileRecord | undefined> {
  const db = await getDb();
  const existing = await db.get('examFiles', id);
  if (!existing) return undefined;
  const updated: ExamFileRecord = {
    ...existing,
    ...updates,
  };
  await db.put('examFiles', updated);
  return updated;
}

export async function deleteLocalExamFile(id: string): Promise<void> {
  const db = await getDb();
  await db.delete('examFiles', id);
}

export async function getAllCustomSchools(): Promise<SchoolEntry[]> {
  const db = await getDb();
  return db.getAll('customSchools');
}

export async function saveCustomSchool(school: SchoolEntry): Promise<void> {
  const db = await getDb();
  await db.put('customSchools', school);
}

export async function deleteCustomSchool(id: string): Promise<void> {
  const db = await getDb();
  await db.delete('customSchools', id);
}

export async function getAllUrlOverrides(): Promise<Record<string, string>> {
  const db = await getDb();
  const list = await db.getAll('urlOverrides');
  return Object.fromEntries(list.map((r) => [r.prefCode, r.officialPastExamUrl]));
}

export async function saveUrlOverride(prefCode: string, officialPastExamUrl: string): Promise<void> {
  const db = await getDb();
  await db.put('urlOverrides', {
    prefCode,
    officialPastExamUrl,
    updatedAt: new Date().toISOString(),
  });
}

export async function clearUrlOverride(prefCode: string): Promise<void> {
  const db = await getDb();
  await db.delete('urlOverrides', prefCode);
}

export async function fetchHostedPdfManifest(): Promise<ExamFileRecord[]> {
  try {
    const res = await fetch('./data/hosted-pdfs.json', { cache: 'no-cache' });
    if (!res.ok) return [];
    const json = (await res.json()) as { items?: HostedPdfManifestItem[] };
    if (!Array.isArray(json.items)) return [];
    return json.items.map((item) => ({
      id: item.id,
      source: 'hosted',
      prefCode: item.prefCode,
      schoolName: item.schoolName,
      schoolId: item.schoolId,
      examCategory: item.examCategory,
      year: item.year,
      subject: item.subject,
      documentRole: item.documentRole,
      fileName: item.fileName,
      mimeType: item.mimeType || 'application/pdf',
      fileSize: item.fileSize,
      hostedUrl: item.url,
      status: 'unstarted',
      memo: item.memo,
      createdAt: item.createdAt || new Date().toISOString(),
    }));
  } catch {
    return [];
  }
}

export interface BackupPayload {
  version: 1;
  exportedAt: string;
  customSchools: SchoolEntry[];
  urlOverrides: Record<string, string>;
  files: Array<
    Omit<ExamFileRecord, 'blob'> & {
      dataBase64?: string;
    }
  >;
}

async function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const res = typeof reader.result === 'string' ? reader.result : '';
      const commaIdx = res.indexOf(',');
      resolve(commaIdx >= 0 ? res.slice(commaIdx + 1) : res);
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

function base64ToBlob(base64: string, mimeType: string): Blob {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mimeType });
}

export async function exportArchiveBackup(includeBlobs = true): Promise<BackupPayload> {
  const [files, customSchools, urlOverrides] = await Promise.all([
    getAllLocalExamFiles(),
    getAllCustomSchools(),
    getAllUrlOverrides(),
  ]);

  const serializedFiles = await Promise.all(
    files.map(async ({ blob, ...rest }) => ({
      ...rest,
      dataBase64: includeBlobs && blob ? await blobToBase64(blob) : undefined,
    })),
  );

  return {
    version: 1,
    exportedAt: new Date().toISOString(),
    customSchools,
    urlOverrides,
    files: serializedFiles,
  };
}

export async function importArchiveBackup(payload: BackupPayload): Promise<{
  importedFiles: number;
  importedSchools: number;
}> {
  if (!payload || payload.version !== 1) {
    throw new Error('対応していないバックアップファイル形式です。');
  }

  let importedSchools = 0;
  for (const school of payload.customSchools ?? []) {
    await saveCustomSchool(school);
    importedSchools += 1;
  }

  for (const [prefCode, url] of Object.entries(payload.urlOverrides ?? {})) {
    await saveUrlOverride(prefCode, url);
  }

  let importedFiles = 0;
  for (const item of payload.files ?? []) {
    const { dataBase64, ...meta } = item;
    if (!dataBase64) continue;
    const blob = base64ToBlob(dataBase64, meta.mimeType || 'application/pdf');
    await saveLocalExamFile({
      ...meta,
      source: 'local',
      blob,
    });
    importedFiles += 1;
  }

  return { importedFiles, importedSchools };
}
