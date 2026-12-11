import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const prefecturesFile = path.resolve(__dirname, '../src/data/prefectures.ts');
const officialPdfsFile = path.resolve(__dirname, '../src/data/officialExamPdfs.ts');

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

async function extractPrefectures() {
  const source = await fs.readFile(prefecturesFile, 'utf8');
  const entries = [];
  const blockRegex =
    /\{\s*code:\s*'(\d{2})',\s*name:\s*'([^']+)',[\s\S]*?officialPastExamUrl:\s*'([^']+)',\s*officialInfoUrl:\s*'([^']+)'/g;
  let match;
  while ((match = blockRegex.exec(source)) !== null) {
    entries.push({
      code: match[1],
      name: match[2],
      officialPastExamUrl: match[3],
      officialInfoUrl: match[4],
    });
  }
  return entries;
}

async function extractOfficialPdfs() {
  const source = await fs.readFile(officialPdfsFile, 'utf8');
  const marker = 'export const OFFICIAL_EXAM_PDFS: OfficialExamPdfLink[] = ';
  const idx = source.indexOf(marker);
  if (idx < 0) return [];
  const jsonPart = source.slice(idx + marker.length).trim().replace(/;$/, '');
  return JSON.parse(jsonPart);
}

async function checkUrl(url, useHeadFirst = false) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  try {
    let res = await fetch(url, {
      method: useHeadFirst ? 'HEAD' : 'GET',
      redirect: 'follow',
      signal: controller.signal,
      headers: {
        'User-Agent': UA,
        'Accept-Language': 'ja,en;q=0.9',
      },
    });
    if (useHeadFirst && (res.status === 405 || res.status === 403 || res.status === 404)) {
      res = await fetch(url, {
        method: 'GET',
        redirect: 'follow',
        signal: controller.signal,
        headers: { 'User-Agent': UA },
      });
    }
    return { ok: res.ok, status: res.status, finalUrl: res.url };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      error: err instanceof Error ? err.message : String(err),
    };
  } finally {
    clearTimeout(timeout);
  }
}

async function main() {
  const checkPdfs = process.argv.includes('--pdfs');
  const prefs = await extractPrefectures();
  console.log(`チェック対象都道府県数: ${prefs.length}`);

  const failures = [];
  const concurrency = 6;

  for (let i = 0; i < prefs.length; i += concurrency) {
    const batch = prefs.slice(i, i + concurrency);
    const results = await Promise.all(
      batch.map(async (p) => {
        const res = await checkUrl(p.officialPastExamUrl, false);
        return { ...p, ...res };
      }),
    );

    for (const r of results) {
      if (r.ok) {
        console.log(`[OK ${r.status}] ${r.code} ${r.name}: ${r.officialPastExamUrl}`);
      } else {
        console.warn(
          `[NG ${r.status}] ${r.code} ${r.name}: ${r.officialPastExamUrl} (${r.error ?? 'HTTP error'})`,
        );
        failures.push(r);
      }
    }
  }

  console.log(`\n都道府県URL検証完了: 成功 ${prefs.length - failures.length} / ${prefs.length}`);

  if (checkPdfs) {
    const pdfs = await extractOfficialPdfs();
    console.log(`\n公式PDF直リンクチェック開始: ${pdfs.length} 件`);
    const pdfFailures = [];
    for (let i = 0; i < pdfs.length; i += 12) {
      const batch = pdfs.slice(i, i + 12);
      const results = await Promise.all(
        batch.map(async (p) => {
          const res = await checkUrl(p.url, true);
          return { ...p, ...res };
        }),
      );
      for (const r of results) {
        if (!r.ok) {
          console.warn(`[PDF NG ${r.status}] ${r.prefCode} ${r.title}: ${r.url}`);
          pdfFailures.push(r);
        }
      }
    }
    console.log(`公式PDF直リンク検証完了: 成功 ${pdfs.length - pdfFailures.length} / ${pdfs.length}`);
    if (pdfFailures.length > 0) process.exitCode = 1;
  }

  if (failures.length > 0) {
    process.exitCode = 1;
  }
}

main();
