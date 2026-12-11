import { DOCUMENT_ROLE_LABELS, EXAM_CATEGORY_LABELS, SUBJECT_LABELS } from '../data/constants';
import { PREFECTURE_BY_CODE } from '../data/prefectures';
import type { DocumentRole, ExamCategory, ExamFileRecord, SubjectId } from '../types/exam';

function buildMinimalAsciiPdf(lines: string[]): Blob {
  const escaped = lines.map((l) =>
    l.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)'),
  );
  const textOps = escaped
    .map((line, i) => `${i === 0 ? 'BT /F1 14 Tf 50 760 Td' : '0 -24 Td'} (${line}) Tj`)
    .join('\n') + '\nET';

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${textOps.length} >>\nstream\n${textOps}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }
  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const off of offsets) {
    pdf += `${String(off).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

function buildJpegEmbeddedPdf(jpegBytes: Uint8Array, widthPx: number, heightPx: number): Blob {
  const pageW = 595;
  const pageH = 842;
  const contentStream = `q\n${pageW} 0 0 ${pageH} 0 0 cm\n/Im1 Do\nQ\n`;

  const encoder = new TextEncoder();
  const chunks: Uint8Array[] = [];
  let currentOffset = 0;
  const offsets: number[] = [];

  const pushStr = (s: string) => {
    const bytes = encoder.encode(s);
    chunks.push(bytes);
    currentOffset += bytes.length;
  };
  const pushBytes = (bytes: Uint8Array) => {
    chunks.push(bytes);
    currentOffset += bytes.length;
  };

  pushStr('%PDF-1.4\n');

  offsets.push(currentOffset);
  pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  offsets.push(currentOffset);
  pushStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

  offsets.push(currentOffset);
  pushStr(
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Contents 4 0 R /Resources << /XObject << /Im1 5 0 R >> >> >>\nendobj\n`,
  );

  offsets.push(currentOffset);
  pushStr(
    `4 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}endstream\nendobj\n`,
  );

  offsets.push(currentOffset);
  pushStr(
    `5 0 obj\n<< /Type /XObject /Subtype /Image /Width ${widthPx} /Height ${heightPx} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`,
  );
  pushBytes(jpegBytes);
  pushStr('\nendstream\nendobj\n');

  const xrefOffset = currentOffset;
  pushStr(`xref\n0 ${offsets.length + 1}\n0000000000 65535 f \n`);
  for (const off of offsets) {
    pushStr(`${String(off).padStart(10, '0')} 00000 n \n`);
  }
  pushStr(`trailer\n<< /Size ${offsets.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`);

  return new Blob(chunks as BlobPart[], { type: 'application/pdf' });
}

/**
 * Canvas を用いて日本語対応の模擬サンプルPDF（問題・正答）をブラウザ内で生成する。
 * 著作権フリーの動作確認用サンプルです。
 */
export async function generateSamplePdfBlob(params: {
  prefName: string;
  schoolName: string;
  examCategory: ExamCategory;
  year: number;
  subject: SubjectId;
  documentRole: DocumentRole;
}): Promise<Blob> {
  const categoryLabel = EXAM_CATEGORY_LABELS[params.examCategory];
  const subjectLabel = SUBJECT_LABELS[params.subject];
  const roleLabel = DOCUMENT_ROLE_LABELS[params.documentRole];

  if (typeof document === 'undefined') {
    return buildMinimalAsciiPdf([
      'High School Entrance Exam Sample PDF',
      `Prefecture: ${params.prefName}`,
      `Year: ${params.year}`,
    ]);
  }

  const width = 1190;
  const height = 1684;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    return buildMinimalAsciiPdf([
      'High School Entrance Exam Sample PDF',
      `Year: ${params.year}`,
    ]);
  }

  // 白紙背景
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, width, height);

  // ヘッダー枠
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(70, 70, width - 140, 150);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 34px "Noto Sans JP", "Yu Gothic", sans-serif';
  ctx.fillText(`${params.year}年度 ${params.prefName} ${params.schoolName}`, 105, 130);
  ctx.font = '26px "Noto Sans JP", "Yu Gothic", sans-serif';
  ctx.fillStyle = '#93c5fd';
  ctx.fillText(`${categoryLabel}  |  教科：${subjectLabel}  |  ${roleLabel}（動作確認用サンプル）`, 105, 185);

  // 注意書きバナー
  ctx.fillStyle = '#eff6ff';
  ctx.fillRect(70, 250, width - 140, 90);
  ctx.strokeStyle = '#3b82f6';
  ctx.lineWidth = 2;
  ctx.strokeRect(70, 250, width - 140, 90);
  ctx.fillStyle = '#1e3a8a';
  ctx.font = '22px "Noto Sans JP", "Yu Gothic", sans-serif';
  ctx.fillText(
    '※これはサイトの閲覧・2画面比較・ZIP一括ダウンロード機能をすぐ試すための生成サンプルPDFです。',
    95,
    303,
  );

  // 本文コンテンツ
  ctx.fillStyle = '#1e293b';
  ctx.font = 'bold 28px "Noto Sans JP", "Yu Gothic", sans-serif';

  if (params.documentRole === 'answer_key') {
    ctx.fillText(`【${subjectLabel} 正答・採点基準サンプル】`, 70, 410);
    ctx.font = '24px "Noto Sans JP", "Yu Gothic", sans-serif';
    const answerLines = [
      '大問 1（基礎・小問集合）',
      '  問1: ア   （配点 4点）  解説：基本公式および用語の定義を確認します。',
      '  問2: 12   （配点 4点）  解説：連立条件を整理して代入計算を行います。',
      '  問3: ウ   （配点 5点）  解説：資料の読み取りと因果関係に注目します。',
      '',
      '大問 2（読解・応用問題）',
      '  問1: x = 4, y = -2  （配点 6点）',
      '  問2: 記述解答例「前後の文脈から筆者の主張の転換点に着目しているため。」（配点 8点）',
      '',
      '大問 3（総合・思考力問題）',
      '  問1: 36 π cm²  （配点 6点）',
      '  問2: エ   （配点 7点）',
    ];
    answerLines.forEach((line, idx) => {
      ctx.fillText(line, 80, 475 + idx * 54);
    });
  } else {
    ctx.fillText(`【${subjectLabel} 試験問題サンプル】 試験時間：50分 / 満点：100点`, 70, 410);
    ctx.font = '24px "Noto Sans JP", "Yu Gothic", sans-serif';
    const questionLines = [
      '注意：実際の都道府県・私立高校の過去問PDFは、公式サイト等からダウンロードした',
      'ファイルを画面上の「PDFを追加」ボタンやドラッグ＆ドロップから登録してご利用ください。',
      '',
      '1. 次の各問いに答えなさい。',
      '  (1) 基本知識に関する設問の例題です。適切な選択肢をア〜エから1つ選びなさい。',
      '  (2) 計算・表現力に関する設問の例題です。途中の考え方も整理して答えなさい。',
      '  (3) グラフおよび資料を読み取る複合問題の例題です。',
      '',
      '2. 次の文章・条件を読み、後の問いに答えなさい。',
      '  (1) 設問条件Aを満たす値を求めなさい。',
      '  (2) 下線部について、その理由を30字以内で記述しなさい。',
      '',
      '3. 総合問題：図形・実験データ・長文読解を組み合わせた応用課題に取り組みましょう。',
    ];
    questionLines.forEach((line, idx) => {
      ctx.fillText(line, 80, 475 + idx * 54);
    });
  }

  // フッター
  ctx.fillStyle = '#64748b';
  ctx.font = '20px "Noto Sans JP", "Yu Gothic", sans-serif';
  ctx.fillText('47都道府県 高校入試過去問ポータル＆アーカイブ — Sample Preview PDF', 70, height - 70);

  const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
  const base64 = dataUrl.split(',')[1];
  const binary = atob(base64);
  const jpegBytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    jpegBytes[i] = binary.charCodeAt(i);
  }
  return buildJpegEmbeddedPdf(jpegBytes, width, height);
}

export async function createDemoExamPair(prefCode = '13'): Promise<ExamFileRecord[]> {
  const pref = PREFECTURE_BY_CODE[prefCode] ?? PREFECTURE_BY_CODE['13'];
  const now = new Date().toISOString();

  const qBlob = await generateSamplePdfBlob({
    prefName: pref.name,
    schoolName: '公立共通テスト（サンプル）',
    examCategory: 'public_common',
    year: 2026,
    subject: 'math',
    documentRole: 'question',
  });

  const aBlob = await generateSamplePdfBlob({
    prefName: pref.name,
    schoolName: '公立共通テスト（サンプル）',
    examCategory: 'public_common',
    year: 2026,
    subject: 'math',
    documentRole: 'answer_key',
  });

  return [
    {
      id: `demo-q-${pref.code}-${Date.now()}`,
      source: 'local',
      prefCode: pref.code,
      schoolName: '公立共通テスト（サンプル）',
      examCategory: 'public_common',
      year: 2026,
      subject: 'math',
      documentRole: 'question',
      fileName: `${pref.name}_2026_数学_問題サンプル.pdf`,
      mimeType: 'application/pdf',
      fileSize: qBlob.size,
      blob: qBlob,
      status: 'in_progress',
      memo: '閲覧・2画面比較・ZIPダウンロードの動作確認用サンプル問題',
      createdAt: now,
    },
    {
      id: `demo-a-${pref.code}-${Date.now() + 1}`,
      source: 'local',
      prefCode: pref.code,
      schoolName: '公立共通テスト（サンプル）',
      examCategory: 'public_common',
      year: 2026,
      subject: 'math',
      documentRole: 'answer_key',
      fileName: `${pref.name}_2026_数学_正答サンプル.pdf`,
      mimeType: 'application/pdf',
      fileSize: aBlob.size,
      blob: aBlob,
      status: 'unstarted',
      memo: '問題と並べて2画面比較ができるサンプル正答表',
      createdAt: now,
    },
  ];
}
