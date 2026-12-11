import type { DocumentRole, SubjectId } from '../types/exam';

export interface OfficialExamPdfLink {
  id: string;
  prefCode: string;
  year: number;
  subject: SubjectId;
  documentRole: DocumentRole;
  title: string;
  url: string;
}

/**
 * 各都道府県教育委員会等の公式サイトから収集・疎通検証済みの過去3年分中心の直接PDFリンク一覧
 */
export const OFFICIAL_EXAM_PDFS: OfficialExamPdfLink[] = [
  {
    "id": "official-01-1",
    "prefCode": "01",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "question",
    "title": "国語 問題",
    "url": "https://www.koukou.hokkaido-c.ed.jp/gakuryokukensa/r08gakuryoku/r08nyuusi_kokugo.pdf"
  },
  {
    "id": "official-01-2",
    "prefCode": "01",
    "year": 2026,
    "subject": "math",
    "documentRole": "question",
    "title": "数学 問題",
    "url": "https://www.koukou.hokkaido-c.ed.jp/gakuryokukensa/r08gakuryoku/r08nyuusi_suugaku.pdf"
  },
  {
    "id": "official-01-3",
    "prefCode": "01",
    "year": 2026,
    "subject": "social",
    "documentRole": "question",
    "title": "社会 問題",
    "url": "https://www.koukou.hokkaido-c.ed.jp/gakuryokukensa/r08gakuryoku/r08nyuusi_syakai.pdf"
  },
  {
    "id": "official-01-4",
    "prefCode": "01",
    "year": 2026,
    "subject": "science",
    "documentRole": "question",
    "title": "理科 問題",
    "url": "https://www.koukou.hokkaido-c.ed.jp/gakuryokukensa/r08gakuryoku/r08nyuusi_rika.pdf"
  },
  {
    "id": "official-01-5",
    "prefCode": "01",
    "year": 2026,
    "subject": "english",
    "documentRole": "question",
    "title": "英語 問題",
    "url": "https://www.koukou.hokkaido-c.ed.jp/gakuryokukensa/r08gakuryoku/r08nyuusi_eigo.pdf"
  },
  {
    "id": "official-01-6",
    "prefCode": "01",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "国語 正答",
    "url": "https://www.koukou.hokkaido-c.ed.jp/gakuryokukensa/r08gakuryoku/r08nyuusi_kokugok.pdf"
  },
  {
    "id": "official-01-7",
    "prefCode": "01",
    "year": 2026,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "数学 正答",
    "url": "https://www.koukou.hokkaido-c.ed.jp/gakuryokukensa/r08gakuryoku/r08nyuusi_suugakuk.pdf"
  },
  {
    "id": "official-01-8",
    "prefCode": "01",
    "year": 2026,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "社会 正答",
    "url": "https://www.koukou.hokkaido-c.ed.jp/gakuryokukensa/r08gakuryoku/r08nyuusi_syakaik.pdf"
  },
  {
    "id": "official-01-9",
    "prefCode": "01",
    "year": 2026,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "理科 正答",
    "url": "https://www.koukou.hokkaido-c.ed.jp/gakuryokukensa/r08gakuryoku/r08nyuusi_rikak.pdf"
  },
  {
    "id": "official-01-10",
    "prefCode": "01",
    "year": 2026,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "英語 正答",
    "url": "https://www.koukou.hokkaido-c.ed.jp/gakuryokukensa/r08gakuryoku/r08nyuusi_eigok.pdf"
  },
  {
    "id": "official-01-11",
    "prefCode": "01",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "question",
    "title": "国語 問題",
    "url": "https://www.koukou.hokkaido-c.ed.jp/gakuryokukensa/r07gakuryoku/r07nyuusi_kokugo.pdf"
  },
  {
    "id": "official-01-12",
    "prefCode": "01",
    "year": 2025,
    "subject": "math",
    "documentRole": "question",
    "title": "数学 問題",
    "url": "https://www.koukou.hokkaido-c.ed.jp/gakuryokukensa/r07gakuryoku/r07nyuusi_suugaku.pdf"
  },
  {
    "id": "official-01-13",
    "prefCode": "01",
    "year": 2025,
    "subject": "social",
    "documentRole": "question",
    "title": "社会 問題",
    "url": "https://www.koukou.hokkaido-c.ed.jp/gakuryokukensa/r07gakuryoku/r07nyuusi_syakai.pdf"
  },
  {
    "id": "official-01-14",
    "prefCode": "01",
    "year": 2025,
    "subject": "science",
    "documentRole": "question",
    "title": "理科 問題",
    "url": "https://www.koukou.hokkaido-c.ed.jp/gakuryokukensa/r07gakuryoku/r07nyuusi_rika.pdf"
  },
  {
    "id": "official-01-15",
    "prefCode": "01",
    "year": 2025,
    "subject": "english",
    "documentRole": "question",
    "title": "英語 問題",
    "url": "https://www.koukou.hokkaido-c.ed.jp/gakuryokukensa/r07gakuryoku/r07nyuusi_eigo.pdf"
  },
  {
    "id": "official-01-16",
    "prefCode": "01",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "国語 正答",
    "url": "https://www.koukou.hokkaido-c.ed.jp/gakuryokukensa/r07gakuryoku/r07nyuusi_kokugok.pdf"
  },
  {
    "id": "official-01-17",
    "prefCode": "01",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "数学 正答",
    "url": "https://www.koukou.hokkaido-c.ed.jp/gakuryokukensa/r07gakuryoku/r07nyuusi_suugakuk.pdf"
  },
  {
    "id": "official-01-18",
    "prefCode": "01",
    "year": 2025,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "社会 正答",
    "url": "https://www.koukou.hokkaido-c.ed.jp/gakuryokukensa/r07gakuryoku/r07nyuusi_syakaik.pdf"
  },
  {
    "id": "official-01-19",
    "prefCode": "01",
    "year": 2025,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "理科 正答",
    "url": "https://www.koukou.hokkaido-c.ed.jp/gakuryokukensa/r07gakuryoku/r07nyuusi_rikak.pdf"
  },
  {
    "id": "official-01-20",
    "prefCode": "01",
    "year": 2025,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "英語 正答",
    "url": "https://www.koukou.hokkaido-c.ed.jp/gakuryokukensa/r07gakuryoku/r07nyuusi_eigok.pdf"
  },
  {
    "id": "official-01-21",
    "prefCode": "01",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "question",
    "title": "国語 問題",
    "url": "https://www.koukou.hokkaido-c.ed.jp/gakuryokukensa/r06gakuryoku/r06nyuusi_kokugo.pdf"
  },
  {
    "id": "official-01-22",
    "prefCode": "01",
    "year": 2024,
    "subject": "math",
    "documentRole": "question",
    "title": "数学 問題",
    "url": "https://www.koukou.hokkaido-c.ed.jp/gakuryokukensa/r06gakuryoku/r06nyuusi_suugaku.pdf"
  },
  {
    "id": "official-01-23",
    "prefCode": "01",
    "year": 2024,
    "subject": "social",
    "documentRole": "question",
    "title": "社会 問題",
    "url": "https://www.koukou.hokkaido-c.ed.jp/gakuryokukensa/r06gakuryoku/r06nyuusi_syakai.pdf"
  },
  {
    "id": "official-01-24",
    "prefCode": "01",
    "year": 2024,
    "subject": "science",
    "documentRole": "question",
    "title": "理科 問題",
    "url": "https://www.koukou.hokkaido-c.ed.jp/gakuryokukensa/r06gakuryoku/r06nyuusi_rika.pdf"
  },
  {
    "id": "official-01-25",
    "prefCode": "01",
    "year": 2024,
    "subject": "english",
    "documentRole": "question",
    "title": "英語 問題",
    "url": "https://www.koukou.hokkaido-c.ed.jp/gakuryokukensa/r06gakuryoku/r06nyuusi_eigo.pdf"
  },
  {
    "id": "official-01-26",
    "prefCode": "01",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "国語 正答",
    "url": "https://www.koukou.hokkaido-c.ed.jp/gakuryokukensa/r06gakuryoku/r06nyuusi_kokugok.pdf"
  },
  {
    "id": "official-01-27",
    "prefCode": "01",
    "year": 2024,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "数学 正答",
    "url": "https://www.koukou.hokkaido-c.ed.jp/gakuryokukensa/r06gakuryoku/r06nyuusi_suugakuk.pdf"
  },
  {
    "id": "official-01-28",
    "prefCode": "01",
    "year": 2024,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "社会 正答",
    "url": "https://www.koukou.hokkaido-c.ed.jp/gakuryokukensa/r06gakuryoku/r06nyuusi_syakaik.pdf"
  },
  {
    "id": "official-01-29",
    "prefCode": "01",
    "year": 2024,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "理科 正答",
    "url": "https://www.koukou.hokkaido-c.ed.jp/gakuryokukensa/r06gakuryoku/r06nyuusi_rikak.pdf"
  },
  {
    "id": "official-01-30",
    "prefCode": "01",
    "year": 2024,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "英語 正答",
    "url": "https://www.koukou.hokkaido-c.ed.jp/gakuryokukensa/r06gakuryoku/r06nyuusi_eigok.pdf"
  },
  {
    "id": "official-02-31",
    "prefCode": "02",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "question",
    "title": "国語(問題の4・5は非公開)",
    "url": "https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-gakyo/files/R8kokugo-mondai.pdf"
  },
  {
    "id": "official-02-32",
    "prefCode": "02",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "listening_script",
    "title": "国語 放送台本",
    "url": "https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-gakyo/files/R8kokugo-daihon.pdf"
  },
  {
    "id": "official-02-33",
    "prefCode": "02",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "国語 解答用紙",
    "url": "https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-gakyo/files/R8kokugo-kaitou.pdf"
  },
  {
    "id": "official-02-34",
    "prefCode": "02",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "国語 採点基準",
    "url": "https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-gakyo/files/R8kokugo-saiten.pdf"
  },
  {
    "id": "official-02-35",
    "prefCode": "02",
    "year": 2026,
    "subject": "english",
    "documentRole": "question",
    "title": "英語 問題",
    "url": "https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-gakyo/files/R8eigo-mondai.pdf"
  },
  {
    "id": "official-02-36",
    "prefCode": "02",
    "year": 2026,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "英語 放送台本",
    "url": "https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-gakyo/files/R8eigo-daihon.pdf"
  },
  {
    "id": "official-02-37",
    "prefCode": "02",
    "year": 2026,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "英語 解答用紙",
    "url": "https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-gakyo/files/R8eigo-kaitou.pdf"
  },
  {
    "id": "official-02-38",
    "prefCode": "02",
    "year": 2026,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "英語 採点基準",
    "url": "https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-gakyo/files/R8eigo-saiten.pdf"
  },
  {
    "id": "official-02-39",
    "prefCode": "02",
    "year": 2026,
    "subject": "math",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-gakyo/files/R8suugaku-mondai.pdf"
  },
  {
    "id": "official-02-40",
    "prefCode": "02",
    "year": 2026,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-gakyo/files/R8suugaku-kaitou.pdf"
  },
  {
    "id": "official-02-41",
    "prefCode": "02",
    "year": 2026,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "採点基準",
    "url": "https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-gakyo/files/R8suugaku-saiten.pdf"
  },
  {
    "id": "official-02-42",
    "prefCode": "02",
    "year": 2026,
    "subject": "social",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-gakyo/files/R8syakai-mondai.pdf"
  },
  {
    "id": "official-02-43",
    "prefCode": "02",
    "year": 2026,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-gakyo/files/R8syakai-kaitou.pdf"
  },
  {
    "id": "official-02-44",
    "prefCode": "02",
    "year": 2026,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "採点基準",
    "url": "https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-gakyo/files/R8syakai-saiten.pdf"
  },
  {
    "id": "official-02-45",
    "prefCode": "02",
    "year": 2026,
    "subject": "science",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-gakyo/files/R8rika-mondai.pdf"
  },
  {
    "id": "official-02-46",
    "prefCode": "02",
    "year": 2026,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-gakyo/files/R8rika-kaitou.pdf"
  },
  {
    "id": "official-02-47",
    "prefCode": "02",
    "year": 2026,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "採点基準",
    "url": "https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-gakyo/files/R8rika-saiten.pdf"
  },
  {
    "id": "official-02-48",
    "prefCode": "02",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "question",
    "title": "国語(問題の4・5・６は非公開)",
    "url": "https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-gakyo/files/R7kokugo-mondai.pdf.pdf"
  },
  {
    "id": "official-02-49",
    "prefCode": "02",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "listening_script",
    "title": "国語 放送台本",
    "url": "https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-gakyo/files/R7kokugo-daihon.pdf.pdf"
  },
  {
    "id": "official-02-50",
    "prefCode": "02",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "国語 解答用紙",
    "url": "https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-gakyo/files/R7kokugo-kaitou.pdf.pdf"
  },
  {
    "id": "official-02-51",
    "prefCode": "02",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "国語 採点基準",
    "url": "https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-gakyo/files/R7kokugo-saiten.pdf"
  },
  {
    "id": "official-02-52",
    "prefCode": "02",
    "year": 2025,
    "subject": "english",
    "documentRole": "question",
    "title": "英語 問題",
    "url": "https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-gakyo/files/R7eigo-mondai.pdf"
  },
  {
    "id": "official-02-53",
    "prefCode": "02",
    "year": 2025,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "英語 放送台本",
    "url": "https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-gakyo/files/R7eigo-daihon.pdf"
  },
  {
    "id": "official-02-54",
    "prefCode": "02",
    "year": 2025,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "英語 解答用紙",
    "url": "https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-gakyo/files/R7eigo-kaitou.pdf"
  },
  {
    "id": "official-02-55",
    "prefCode": "02",
    "year": 2025,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "英語 採点基準",
    "url": "https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-gakyo/files/R7eigo-saiten.pdf"
  },
  {
    "id": "official-02-56",
    "prefCode": "02",
    "year": 2025,
    "subject": "math",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-gakyo/files/R7suugaku-mondai.pdf"
  },
  {
    "id": "official-02-57",
    "prefCode": "02",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-gakyo/files/R7suugaku-kaitou.pdf"
  },
  {
    "id": "official-02-58",
    "prefCode": "02",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "採点基準",
    "url": "https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-gakyo/files/R7suugaku-saiten.pdf"
  },
  {
    "id": "official-02-59",
    "prefCode": "02",
    "year": 2025,
    "subject": "social",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-gakyo/files/R7syakai-mondai.pdf"
  },
  {
    "id": "official-02-60",
    "prefCode": "02",
    "year": 2025,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-gakyo/files/R7syakai-kaitou.pdf"
  },
  {
    "id": "official-02-61",
    "prefCode": "02",
    "year": 2025,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "採点基準",
    "url": "https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-gakyo/files/R7syakai-saiten.pdf"
  },
  {
    "id": "official-02-62",
    "prefCode": "02",
    "year": 2025,
    "subject": "science",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-gakyo/files/R7rika-mondai.pdf"
  },
  {
    "id": "official-02-63",
    "prefCode": "02",
    "year": 2025,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-gakyo/files/R7rika-kaitou.pdf"
  },
  {
    "id": "official-02-64",
    "prefCode": "02",
    "year": 2025,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "採点基準",
    "url": "https://www.pref.aomori.lg.jp/soshiki/kyoiku/e-gakyo/files/R7rika-saiten.pdf"
  },
  {
    "id": "official-04-65",
    "prefCode": "04",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.miyagi.jp/documents/64478/r08_honshi_01_ja_1_m.pdf"
  },
  {
    "id": "official-04-66",
    "prefCode": "04",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.miyagi.jp/documents/64478/r08_honshi_01_ja_2_k.pdf"
  },
  {
    "id": "official-04-67",
    "prefCode": "04",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.pref.miyagi.jp/documents/64478/r08_honshi_01_ja_3_s.pdf"
  },
  {
    "id": "official-04-68",
    "prefCode": "04",
    "year": 2026,
    "subject": "math",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.miyagi.jp/documents/64478/r08_honshi_02_ma_1_m.pdf"
  },
  {
    "id": "official-04-69",
    "prefCode": "04",
    "year": 2026,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.miyagi.jp/documents/64478/r08_honshi_02_ma_2_k.pdf"
  },
  {
    "id": "official-04-70",
    "prefCode": "04",
    "year": 2026,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.pref.miyagi.jp/documents/64478/r08_honshi_02_ma_3_s.pdf"
  },
  {
    "id": "official-04-71",
    "prefCode": "04",
    "year": 2026,
    "subject": "social",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.miyagi.jp/documents/64478/r08_honshi_03_so_1_m.pdf"
  },
  {
    "id": "official-04-72",
    "prefCode": "04",
    "year": 2026,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.miyagi.jp/documents/64478/r08_honshi_03_so_2_k.pdf"
  },
  {
    "id": "official-04-73",
    "prefCode": "04",
    "year": 2026,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.pref.miyagi.jp/documents/64478/r08_honshi_03_so_3_s.pdf"
  },
  {
    "id": "official-04-74",
    "prefCode": "04",
    "year": 2026,
    "subject": "english",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.miyagi.jp/documents/64478/r08_honshi_04_en_1_m.pdf"
  },
  {
    "id": "official-04-75",
    "prefCode": "04",
    "year": 2026,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.miyagi.jp/documents/64478/r08_honshi_04_en_2_k.pdf"
  },
  {
    "id": "official-04-76",
    "prefCode": "04",
    "year": 2026,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "「放送によるテスト」台本",
    "url": "https://www.pref.miyagi.jp/documents/64478/r08_honshi_04_en_3_d.pdf"
  },
  {
    "id": "official-04-77",
    "prefCode": "04",
    "year": 2026,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.pref.miyagi.jp/documents/64478/r08_honshi_04_en_4_s.pdf"
  },
  {
    "id": "official-04-78",
    "prefCode": "04",
    "year": 2026,
    "subject": "science",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.miyagi.jp/documents/64478/r08_honshi_05_sc_1_m.pdf"
  },
  {
    "id": "official-04-79",
    "prefCode": "04",
    "year": 2026,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.miyagi.jp/documents/64478/r08_honshi_05_sc_2_k.pdf"
  },
  {
    "id": "official-04-80",
    "prefCode": "04",
    "year": 2026,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.pref.miyagi.jp/documents/64478/r08_honshi_05_sc_3_s.pdf"
  },
  {
    "id": "official-04-81",
    "prefCode": "04",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.miyagi.jp/documents/60100/01_1_r07_ja.pdf"
  },
  {
    "id": "official-04-82",
    "prefCode": "04",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.miyagi.jp/documents/60100/01_2_r07_ja_k.pdf"
  },
  {
    "id": "official-04-83",
    "prefCode": "04",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.pref.miyagi.jp/documents/60100/01_3_r07_ja_a.pdf"
  },
  {
    "id": "official-04-84",
    "prefCode": "04",
    "year": 2025,
    "subject": "math",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.miyagi.jp/documents/60100/02_1_r07_ma.pdf"
  },
  {
    "id": "official-04-85",
    "prefCode": "04",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.miyagi.jp/documents/60100/02_2_r07_ma_k.pdf"
  },
  {
    "id": "official-04-86",
    "prefCode": "04",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.pref.miyagi.jp/documents/60100/02_3_r07_ma_a.pdf"
  },
  {
    "id": "official-04-87",
    "prefCode": "04",
    "year": 2025,
    "subject": "social",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.miyagi.jp/documents/60100/03_1_r07_so.pdf"
  },
  {
    "id": "official-04-88",
    "prefCode": "04",
    "year": 2025,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.miyagi.jp/documents/60100/03_2_r07_so_k.pdf"
  },
  {
    "id": "official-04-89",
    "prefCode": "04",
    "year": 2025,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.pref.miyagi.jp/documents/60100/03_3_r07_so_a.pdf"
  },
  {
    "id": "official-04-90",
    "prefCode": "04",
    "year": 2025,
    "subject": "english",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.miyagi.jp/documents/60100/04_1_r07_en.pdf"
  },
  {
    "id": "official-04-91",
    "prefCode": "04",
    "year": 2025,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.miyagi.jp/documents/60100/04_2_r07_en_k.pdf"
  },
  {
    "id": "official-04-92",
    "prefCode": "04",
    "year": 2025,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "「放送によるテスト」台本",
    "url": "https://www.pref.miyagi.jp/documents/60100/04_4_r07_en_daihon.pdf"
  },
  {
    "id": "official-04-93",
    "prefCode": "04",
    "year": 2025,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.pref.miyagi.jp/documents/60100/04_3_r07_en_a.pdf"
  },
  {
    "id": "official-04-94",
    "prefCode": "04",
    "year": 2025,
    "subject": "science",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.miyagi.jp/documents/60100/05_1_r07_sc.pdf"
  },
  {
    "id": "official-04-95",
    "prefCode": "04",
    "year": 2025,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.miyagi.jp/documents/60100/05_2_r07_sc_k.pdf"
  },
  {
    "id": "official-04-96",
    "prefCode": "04",
    "year": 2025,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.pref.miyagi.jp/documents/60100/05_3_r07_sc_a.pdf"
  },
  {
    "id": "official-04-97",
    "prefCode": "04",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.miyagi.jp/documents/60101/11-r6_kokugo.pdf"
  },
  {
    "id": "official-04-98",
    "prefCode": "04",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.miyagi.jp/documents/60101/12-r6_kokugo_k.pdf"
  },
  {
    "id": "official-04-99",
    "prefCode": "04",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.pref.miyagi.jp/documents/60101/13-r6_kokugo_a.pdf"
  },
  {
    "id": "official-04-100",
    "prefCode": "04",
    "year": 2024,
    "subject": "math",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.miyagi.jp/documents/60101/21-r6_suugaku.pdf"
  },
  {
    "id": "official-04-101",
    "prefCode": "04",
    "year": 2024,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.miyagi.jp/documents/60101/22-r6_suugaku_k.pdf"
  },
  {
    "id": "official-04-102",
    "prefCode": "04",
    "year": 2024,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.pref.miyagi.jp/documents/60101/23-r6_suugaku_a.pdf"
  },
  {
    "id": "official-04-103",
    "prefCode": "04",
    "year": 2024,
    "subject": "social",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.miyagi.jp/documents/60101/31-r6_shakai.pdf"
  },
  {
    "id": "official-04-104",
    "prefCode": "04",
    "year": 2024,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.miyagi.jp/documents/60101/32-r6_shakai_k.pdf"
  },
  {
    "id": "official-04-105",
    "prefCode": "04",
    "year": 2024,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.pref.miyagi.jp/documents/60101/33-r6_shakai_a.pdf"
  },
  {
    "id": "official-04-106",
    "prefCode": "04",
    "year": 2024,
    "subject": "english",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.miyagi.jp/documents/60101/41-r6_eigo.pdf"
  },
  {
    "id": "official-04-107",
    "prefCode": "04",
    "year": 2024,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.miyagi.jp/documents/60101/42-r6_eigo_k.pdf"
  },
  {
    "id": "official-04-108",
    "prefCode": "04",
    "year": 2024,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "「放送によるテスト」台本",
    "url": "https://www.pref.miyagi.jp/documents/60101/43-r6_eigo_daihon.pdf"
  },
  {
    "id": "official-04-109",
    "prefCode": "04",
    "year": 2024,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.pref.miyagi.jp/documents/60101/44-r6_eigo_a.pdf"
  },
  {
    "id": "official-04-110",
    "prefCode": "04",
    "year": 2024,
    "subject": "science",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.miyagi.jp/documents/60101/51-r6_rika.pdf"
  },
  {
    "id": "official-04-111",
    "prefCode": "04",
    "year": 2024,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.miyagi.jp/documents/60101/52-r6_rika_k.pdf"
  },
  {
    "id": "official-04-112",
    "prefCode": "04",
    "year": 2024,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.pref.miyagi.jp/documents/60101/53-r6_rika_a.pdf"
  },
  {
    "id": "official-05-113",
    "prefCode": "05",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "question",
    "title": "学力検査問題 国語",
    "url": "https://www.pref.akita.lg.jp/uploads/public/archive_0000094328_00/%EF%BC%88R8%EF%BC%89%E5%AD%A6%E5%8A%9B%E6%A4%9C%E6%9F%BB%E5%95%8F%E9%A1%8C%E3%80%80%E5%9B%BD%E8%AA%9E.pdf"
  },
  {
    "id": "official-05-114",
    "prefCode": "05",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "解答用紙 国語",
    "url": "https://www.pref.akita.lg.jp/uploads/public/archive_0000094328_00/%EF%BC%88R8%EF%BC%89%E8%A7%A3%E7%AD%94%E7%94%A8%E7%B4%99%E3%80%80%E5%9B%BD%E8%AA%9E.pdf"
  },
  {
    "id": "official-05-115",
    "prefCode": "05",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "採点基準 国語",
    "url": "https://www.pref.akita.lg.jp/uploads/public/archive_0000094328_00/%EF%BC%88R8%EF%BC%89%E6%8E%A1%E7%82%B9%E5%9F%BA%E6%BA%96%E3%80%80%E5%9B%BD%E8%AA%9E.pdf"
  },
  {
    "id": "official-05-116",
    "prefCode": "05",
    "year": 2026,
    "subject": "math",
    "documentRole": "question",
    "title": "学力検査問題 数学",
    "url": "https://www.pref.akita.lg.jp/uploads/public/archive_0000094329_00/%EF%BC%88R8%EF%BC%89%E5%AD%A6%E5%8A%9B%E6%A4%9C%E6%9F%BB%E5%95%8F%E9%A1%8C%E3%80%80%E6%95%B0%E5%AD%A6.pdf"
  },
  {
    "id": "official-05-117",
    "prefCode": "05",
    "year": 2026,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "解答用紙 数学",
    "url": "https://www.pref.akita.lg.jp/uploads/public/archive_0000094329_00/%EF%BC%88R8%EF%BC%89%E8%A7%A3%E7%AD%94%E7%94%A8%E7%B4%99%E3%80%80%E6%95%B0%E5%AD%A6.pdf"
  },
  {
    "id": "official-05-118",
    "prefCode": "05",
    "year": 2026,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "採点基準 数学",
    "url": "https://www.pref.akita.lg.jp/uploads/public/archive_0000094329_00/%EF%BC%88R8%EF%BC%89%E6%8E%A1%E7%82%B9%E5%9F%BA%E6%BA%96%E3%80%80%E6%95%B0%E5%AD%A6.pdf"
  },
  {
    "id": "official-05-119",
    "prefCode": "05",
    "year": 2026,
    "subject": "english",
    "documentRole": "question",
    "title": "学力検査問題 英語",
    "url": "https://www.pref.akita.lg.jp/uploads/public/archive_0000094331_00/%EF%BC%88R8%EF%BC%89%E5%AD%A6%E5%8A%9B%E6%A4%9C%E6%9F%BB%E5%95%8F%E9%A1%8C%E3%80%80%E8%8B%B1%E8%AA%9E.pdf"
  },
  {
    "id": "official-05-120",
    "prefCode": "05",
    "year": 2026,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "リスニングテスト台本",
    "url": "https://www.pref.akita.lg.jp/uploads/public/archive_0000094331_00/%EF%BC%88R8%EF%BC%89%E3%83%AA%E3%82%B9%E3%83%8B%E3%83%B3%E3%82%B0%E3%83%86%E3%82%B9%E3%83%88%E5%8F%B0%E6%9C%AC.pdf"
  },
  {
    "id": "official-05-121",
    "prefCode": "05",
    "year": 2026,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "解答用紙 英語",
    "url": "https://www.pref.akita.lg.jp/uploads/public/archive_0000094331_00/%EF%BC%88R8%EF%BC%89%E8%A7%A3%E7%AD%94%E7%94%A8%E7%B4%99%E3%80%80%E8%8B%B1%E8%AA%9E.pdf"
  },
  {
    "id": "official-05-122",
    "prefCode": "05",
    "year": 2026,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "採点基準 英語",
    "url": "https://www.pref.akita.lg.jp/uploads/public/archive_0000094331_00/%EF%BC%88R8%EF%BC%89%E6%8E%A1%E7%82%B9%E5%9F%BA%E6%BA%96%E3%80%80%E8%8B%B1%E8%AA%9E.pdf"
  },
  {
    "id": "official-05-123",
    "prefCode": "05",
    "year": 2026,
    "subject": "science",
    "documentRole": "question",
    "title": "学力検査問題 理科",
    "url": "https://www.pref.akita.lg.jp/uploads/public/archive_0000094387_00/%EF%BC%88R8%EF%BC%89%E5%AD%A6%E5%8A%9B%E6%A4%9C%E6%9F%BB%E5%95%8F%E9%A1%8C%E3%80%80%E7%90%86%E7%A7%91.pdf"
  },
  {
    "id": "official-05-124",
    "prefCode": "05",
    "year": 2026,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "解答用紙 理科",
    "url": "https://www.pref.akita.lg.jp/uploads/public/archive_0000094387_00/%EF%BC%88R8%EF%BC%89%E8%A7%A3%E7%AD%94%E7%94%A8%E7%B4%99%E3%80%80%E7%90%86%E7%A7%91.pdf"
  },
  {
    "id": "official-05-125",
    "prefCode": "05",
    "year": 2026,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "採点基準 理科",
    "url": "https://www.pref.akita.lg.jp/uploads/public/archive_0000094387_00/%EF%BC%88R8%EF%BC%89%E6%8E%A1%E7%82%B9%E5%9F%BA%E6%BA%96%E3%80%80%E7%90%86%E7%A7%91.pdf"
  },
  {
    "id": "official-05-126",
    "prefCode": "05",
    "year": 2026,
    "subject": "social",
    "documentRole": "question",
    "title": "学力検査問題 社会",
    "url": "https://www.pref.akita.lg.jp/uploads/public/archive_0000094390_00/%EF%BC%88R8%EF%BC%89%E5%AD%A6%E5%8A%9B%E6%A4%9C%E6%9F%BB%E5%95%8F%E9%A1%8C%E3%80%80%E7%A4%BE%E4%BC%9A.pdf"
  },
  {
    "id": "official-05-127",
    "prefCode": "05",
    "year": 2026,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "解答用紙 社会",
    "url": "https://www.pref.akita.lg.jp/uploads/public/archive_0000094390_00/%EF%BC%88R8%EF%BC%89%E8%A7%A3%E7%AD%94%E7%94%A8%E7%B4%99%E3%80%80%E7%A4%BE%E4%BC%9A.pdf"
  },
  {
    "id": "official-05-128",
    "prefCode": "05",
    "year": 2026,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "採点基準 社会",
    "url": "https://www.pref.akita.lg.jp/uploads/public/archive_0000094390_00/%EF%BC%88R8%EF%BC%89%E6%8E%A1%E7%82%B9%E5%9F%BA%E6%BA%96%E3%80%80%E7%A4%BE%E4%BC%9A.pdf"
  },
  {
    "id": "official-05-129",
    "prefCode": "05",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "question",
    "title": "学力検査問題 国語",
    "url": "https://www.pref.akita.lg.jp/uploads/public/archive_0000087347_00/%EF%BC%88R7%EF%BC%89%E5%AD%A6%E5%8A%9B%E6%A4%9C%E6%9F%BB%E5%95%8F%E9%A1%8C%E3%80%80%E5%9B%BD%E8%AA%9E.pdf"
  },
  {
    "id": "official-05-130",
    "prefCode": "05",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "解答用紙 国語",
    "url": "https://www.pref.akita.lg.jp/uploads/public/archive_0000087347_00/%EF%BC%88R7%EF%BC%89%E8%A7%A3%E7%AD%94%E7%94%A8%E7%B4%99%E3%80%80%E5%9B%BD%E8%AA%9E.pdf"
  },
  {
    "id": "official-05-131",
    "prefCode": "05",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "採点基準 国語",
    "url": "https://www.pref.akita.lg.jp/uploads/public/archive_0000087347_00/%EF%BC%88R7%EF%BC%89%E6%8E%A1%E7%82%B9%E5%9F%BA%E6%BA%96%E3%80%80%E5%9B%BD%E8%AA%9E.pdf"
  },
  {
    "id": "official-05-132",
    "prefCode": "05",
    "year": 2025,
    "subject": "math",
    "documentRole": "question",
    "title": "学力検査問題 数学",
    "url": "https://www.pref.akita.lg.jp/uploads/public/archive_0000087348_00/%EF%BC%88R7%EF%BC%89%E5%AD%A6%E5%8A%9B%E6%A4%9C%E6%9F%BB%E5%95%8F%E9%A1%8C%E3%80%80%E6%95%B0%E5%AD%A6.pdf"
  },
  {
    "id": "official-05-133",
    "prefCode": "05",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "解答用紙 数学",
    "url": "https://www.pref.akita.lg.jp/uploads/public/archive_0000087348_00/%EF%BC%88R7%EF%BC%89%E8%A7%A3%E7%AD%94%E7%94%A8%E7%B4%99%E3%80%80%E6%95%B0%E5%AD%A6.pdf"
  },
  {
    "id": "official-05-134",
    "prefCode": "05",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "採点基準 数学",
    "url": "https://www.pref.akita.lg.jp/uploads/public/archive_0000087348_00/%EF%BC%88R7%EF%BC%89%E6%8E%A1%E7%82%B9%E5%9F%BA%E6%BA%96%E3%80%80%E6%95%B0%E5%AD%A6.pdf"
  },
  {
    "id": "official-05-135",
    "prefCode": "05",
    "year": 2025,
    "subject": "english",
    "documentRole": "question",
    "title": "学力検査問題 英語",
    "url": "https://www.pref.akita.lg.jp/uploads/public/archive_0000087349_00/%EF%BC%88R7%EF%BC%89%E5%AD%A6%E5%8A%9B%E6%A4%9C%E6%9F%BB%E5%95%8F%E9%A1%8C%E3%80%80%E8%8B%B1%E8%AA%9E.pdf"
  },
  {
    "id": "official-05-136",
    "prefCode": "05",
    "year": 2025,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "リスニングテスト台本",
    "url": "https://www.pref.akita.lg.jp/uploads/public/archive_0000087349_00/%EF%BC%88R7%EF%BC%89%E3%83%AA%E3%82%B9%E3%83%8B%E3%83%B3%E3%82%B0%E3%83%86%E3%82%B9%E3%83%88%E3%80%80%E5%8F%B0%E6%9C%AC.pdf"
  },
  {
    "id": "official-05-137",
    "prefCode": "05",
    "year": 2025,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "解答用紙 英語",
    "url": "https://www.pref.akita.lg.jp/uploads/public/archive_0000087349_00/%EF%BC%88R7%EF%BC%89%E8%A7%A3%E7%AD%94%E7%94%A8%E7%B4%99%E3%80%80%E8%8B%B1%E8%AA%9E.pdf"
  },
  {
    "id": "official-05-138",
    "prefCode": "05",
    "year": 2025,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "採点基準 英語",
    "url": "https://www.pref.akita.lg.jp/uploads/public/archive_0000087349_00/%EF%BC%88R7%EF%BC%89%E6%8E%A1%E7%82%B9%E5%9F%BA%E6%BA%96%E3%80%80%E8%8B%B1%E8%AA%9E.pdf"
  },
  {
    "id": "official-05-139",
    "prefCode": "05",
    "year": 2025,
    "subject": "science",
    "documentRole": "question",
    "title": "学力検査問題 理科",
    "url": "https://www.pref.akita.lg.jp/uploads/public/archive_0000087355_00/%EF%BC%88R7%EF%BC%89%E5%AD%A6%E5%8A%9B%E6%A4%9C%E6%9F%BB%E5%95%8F%E9%A1%8C%E3%80%80%E7%90%86%E7%A7%91.pdf"
  },
  {
    "id": "official-05-140",
    "prefCode": "05",
    "year": 2025,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "解答用紙 理科",
    "url": "https://www.pref.akita.lg.jp/uploads/public/archive_0000087355_00/%EF%BC%88R7%EF%BC%89%E8%A7%A3%E7%AD%94%E7%94%A8%E7%B4%99%E3%80%80%E7%90%86%E7%A7%91.pdf"
  },
  {
    "id": "official-05-141",
    "prefCode": "05",
    "year": 2025,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "採点基準 理科",
    "url": "https://www.pref.akita.lg.jp/uploads/public/archive_0000087355_00/%EF%BC%88R7%EF%BC%89%E6%8E%A1%E7%82%B9%E5%9F%BA%E6%BA%96%E3%80%80%E7%90%86%E7%A7%91.pdf"
  },
  {
    "id": "official-05-142",
    "prefCode": "05",
    "year": 2025,
    "subject": "social",
    "documentRole": "question",
    "title": "学力検査問題 社会",
    "url": "https://www.pref.akita.lg.jp/uploads/public/archive_0000087356_00/%EF%BC%88R7%EF%BC%89%E5%AD%A6%E5%8A%9B%E6%A4%9C%E6%9F%BB%E5%95%8F%E9%A1%8C%E3%80%80%E7%A4%BE%E4%BC%9A.pdf"
  },
  {
    "id": "official-05-143",
    "prefCode": "05",
    "year": 2025,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "解答用紙 社会",
    "url": "https://www.pref.akita.lg.jp/uploads/public/archive_0000087356_00/%EF%BC%88R7%EF%BC%89%E8%A7%A3%E7%AD%94%E7%94%A8%E7%B4%99%E3%80%80%E7%A4%BE%E4%BC%9A.pdf"
  },
  {
    "id": "official-05-144",
    "prefCode": "05",
    "year": 2025,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "採点基準 社会",
    "url": "https://www.pref.akita.lg.jp/uploads/public/archive_0000087356_00/%EF%BC%88R7%EF%BC%89%E6%8E%A1%E7%82%B9%E5%9F%BA%E6%BA%96%E3%80%80%E7%A4%BE%E4%BC%9A.pdf"
  },
  {
    "id": "official-08-145",
    "prefCode": "08",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "国語 標準解答・留意点",
    "url": "https://kyoiku.pref.ibaraki.jp/wp-content/uploads/2026/02/kokugo.pdf"
  },
  {
    "id": "official-08-146",
    "prefCode": "08",
    "year": 2026,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "社会 標準解答・留意点",
    "url": "https://kyoiku.pref.ibaraki.jp/wp-content/uploads/2026/02/shakai.pdf"
  },
  {
    "id": "official-08-147",
    "prefCode": "08",
    "year": 2026,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "数学 標準解答・留意点",
    "url": "https://kyoiku.pref.ibaraki.jp/wp-content/uploads/2026/02/sugaku.pdf"
  },
  {
    "id": "official-08-148",
    "prefCode": "08",
    "year": 2026,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "理科 標準解答・留意点",
    "url": "https://kyoiku.pref.ibaraki.jp/wp-content/uploads/2026/02/rika.pdf"
  },
  {
    "id": "official-08-149",
    "prefCode": "08",
    "year": 2026,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "英語(聞き取りテスト) 標準解答・留意点",
    "url": "https://kyoiku.pref.ibaraki.jp/wp-content/uploads/2026/02/eigo-kikitori.pdf"
  },
  {
    "id": "official-08-150",
    "prefCode": "08",
    "year": 2026,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "英語(筆記テスト) 標準解答・留意点",
    "url": "https://kyoiku.pref.ibaraki.jp/wp-content/uploads/2026/02/eigo-hikki.pdf"
  },
  {
    "id": "official-08-151",
    "prefCode": "08",
    "year": 2025,
    "subject": "other",
    "documentRole": "answer_key",
    "title": "令和7年度 標準解答",
    "url": "https://kyoiku.pref.ibaraki.jp/wp-content/uploads/2026/02/answer2025.pdf"
  },
  {
    "id": "official-08-152",
    "prefCode": "08",
    "year": 2025,
    "subject": "other",
    "documentRole": "answer_key",
    "title": "令和6年度 標準解答",
    "url": "https://kyoiku.pref.ibaraki.jp/wp-content/uploads/2025/02/answer2024.pdf"
  },
  {
    "id": "official-10-153",
    "prefCode": "10",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "question",
    "title": "R8 問題 (R8-1-1.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/6419"
  },
  {
    "id": "official-10-154",
    "prefCode": "10",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "R8 解答用紙 (R8-1-2.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/6400"
  },
  {
    "id": "official-10-155",
    "prefCode": "10",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "R8 正答 (R8-1-3.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/6401"
  },
  {
    "id": "official-10-156",
    "prefCode": "10",
    "year": 2026,
    "subject": "math",
    "documentRole": "question",
    "title": "R8 問題 (R8-2-1.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/6402"
  },
  {
    "id": "official-10-157",
    "prefCode": "10",
    "year": 2026,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "R8 解答用紙 (R8-2-2.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/6403"
  },
  {
    "id": "official-10-158",
    "prefCode": "10",
    "year": 2026,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "R8 正答 (R8-2-3.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/6404"
  },
  {
    "id": "official-10-159",
    "prefCode": "10",
    "year": 2026,
    "subject": "english",
    "documentRole": "question",
    "title": "R8 問題 (R8-3-1.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/6405"
  },
  {
    "id": "official-10-160",
    "prefCode": "10",
    "year": 2026,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "R8 解答用紙 (R8-3-2.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/6406"
  },
  {
    "id": "official-10-161",
    "prefCode": "10",
    "year": 2026,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "R8 正答 (R8-3-3.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/6408"
  },
  {
    "id": "official-10-162",
    "prefCode": "10",
    "year": 2026,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "R8 リスニング原稿 (R8-3-4.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/6409"
  },
  {
    "id": "official-10-163",
    "prefCode": "10",
    "year": 2026,
    "subject": "social",
    "documentRole": "question",
    "title": "R8 問題 (R8-4-1.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/6420"
  },
  {
    "id": "official-10-164",
    "prefCode": "10",
    "year": 2026,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "R8 解答用紙 (R8-4-2.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/6411"
  },
  {
    "id": "official-10-165",
    "prefCode": "10",
    "year": 2026,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "R8 正答 (R8-4-3.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/6412"
  },
  {
    "id": "official-10-166",
    "prefCode": "10",
    "year": 2026,
    "subject": "science",
    "documentRole": "question",
    "title": "R8 問題 (R8-5-1.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/6413"
  },
  {
    "id": "official-10-167",
    "prefCode": "10",
    "year": 2026,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "R8 解答用紙 (R8-5-2.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/6414"
  },
  {
    "id": "official-10-168",
    "prefCode": "10",
    "year": 2026,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "R8 正答 (R8-5-3.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/6415"
  },
  {
    "id": "official-10-169",
    "prefCode": "10",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "question",
    "title": "R7 問題 (R7-1-1.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/5361"
  },
  {
    "id": "official-10-170",
    "prefCode": "10",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "R7 解答用紙 (R7-1-2.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/5362"
  },
  {
    "id": "official-10-171",
    "prefCode": "10",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "R7 正答 (R7-1-3.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/5363"
  },
  {
    "id": "official-10-172",
    "prefCode": "10",
    "year": 2025,
    "subject": "math",
    "documentRole": "question",
    "title": "R7 問題 (R7-2-1.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/5364"
  },
  {
    "id": "official-10-173",
    "prefCode": "10",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "R7 解答用紙 (R7-2-2.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/5365"
  },
  {
    "id": "official-10-174",
    "prefCode": "10",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "R7 正答 (R7-2-3.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/5366"
  },
  {
    "id": "official-10-175",
    "prefCode": "10",
    "year": 2025,
    "subject": "english",
    "documentRole": "question",
    "title": "R7 問題 (R7-3-1.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/5367"
  },
  {
    "id": "official-10-176",
    "prefCode": "10",
    "year": 2025,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "R7 解答用紙 (R7-3-2.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/5368"
  },
  {
    "id": "official-10-177",
    "prefCode": "10",
    "year": 2025,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "R7 正答 (R7-3-3.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/5369"
  },
  {
    "id": "official-10-178",
    "prefCode": "10",
    "year": 2025,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "R7 リスニング原稿 (R7-3-4.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/5370"
  },
  {
    "id": "official-10-179",
    "prefCode": "10",
    "year": 2025,
    "subject": "social",
    "documentRole": "question",
    "title": "R7 問題 (R7-4-1.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/5371"
  },
  {
    "id": "official-10-180",
    "prefCode": "10",
    "year": 2025,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "R7 解答用紙 (R7-4-2.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/5372"
  },
  {
    "id": "official-10-181",
    "prefCode": "10",
    "year": 2025,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "R7 正答 (R7-4-3.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/5373"
  },
  {
    "id": "official-10-182",
    "prefCode": "10",
    "year": 2025,
    "subject": "science",
    "documentRole": "question",
    "title": "R7 問題 (R7-5-1.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/5374"
  },
  {
    "id": "official-10-183",
    "prefCode": "10",
    "year": 2025,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "R7 解答用紙 (R7-5-2.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/5375"
  },
  {
    "id": "official-10-184",
    "prefCode": "10",
    "year": 2025,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "R7 正答 (R7-5-3.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/5376"
  },
  {
    "id": "official-10-185",
    "prefCode": "10",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "question",
    "title": "R6 問題 (R6-1-1.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/4670"
  },
  {
    "id": "official-10-186",
    "prefCode": "10",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "R6 解答用紙 (R6-1-2.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/4671"
  },
  {
    "id": "official-10-187",
    "prefCode": "10",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "R6 正答 (R6-1-3.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/4672"
  },
  {
    "id": "official-10-188",
    "prefCode": "10",
    "year": 2024,
    "subject": "math",
    "documentRole": "question",
    "title": "R6 問題 (R6-2-1.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/4673"
  },
  {
    "id": "official-10-189",
    "prefCode": "10",
    "year": 2024,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "R6 解答用紙 (R6-2-2.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/4674"
  },
  {
    "id": "official-10-190",
    "prefCode": "10",
    "year": 2024,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "R6 正答 (R6-2-3.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/4675"
  },
  {
    "id": "official-10-191",
    "prefCode": "10",
    "year": 2024,
    "subject": "english",
    "documentRole": "question",
    "title": "R6 問題 (R6-3-1.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/4676"
  },
  {
    "id": "official-10-192",
    "prefCode": "10",
    "year": 2024,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "R6 解答用紙 (R6-3-2.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/4677"
  },
  {
    "id": "official-10-193",
    "prefCode": "10",
    "year": 2024,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "R6 正答 (R6-3-3.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/4669"
  },
  {
    "id": "official-10-194",
    "prefCode": "10",
    "year": 2024,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "R6 リスニング原稿 (R6-3-4.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/4668"
  },
  {
    "id": "official-10-195",
    "prefCode": "10",
    "year": 2024,
    "subject": "social",
    "documentRole": "question",
    "title": "R6 問題 (R6-4-1.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/4678"
  },
  {
    "id": "official-10-196",
    "prefCode": "10",
    "year": 2024,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "R6 解答用紙 (R6-4-2.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/4679"
  },
  {
    "id": "official-10-197",
    "prefCode": "10",
    "year": 2024,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "R6 正答 (R6-4-3.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/4680"
  },
  {
    "id": "official-10-198",
    "prefCode": "10",
    "year": 2024,
    "subject": "science",
    "documentRole": "question",
    "title": "R6 問題 (R6-5-1.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/4681"
  },
  {
    "id": "official-10-199",
    "prefCode": "10",
    "year": 2024,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "R6 解答用紙 (R6-5-2.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/4682"
  },
  {
    "id": "official-10-200",
    "prefCode": "10",
    "year": 2024,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "R6 正答 (R6-5-3.pdf)",
    "url": "https://gunma-boe.gsn.ed.jp/wysiwyg/file/download/507/4683"
  },
  {
    "id": "official-11-201",
    "prefCode": "11",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "国語",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/7946"
  },
  {
    "id": "official-11-202",
    "prefCode": "11",
    "year": 2026,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "社会",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/7947"
  },
  {
    "id": "official-11-203",
    "prefCode": "11",
    "year": 2026,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "数学",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/7948"
  },
  {
    "id": "official-11-204",
    "prefCode": "11",
    "year": 2026,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "理科",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/8003"
  },
  {
    "id": "official-11-205",
    "prefCode": "11",
    "year": 2026,
    "subject": "english",
    "documentRole": "question",
    "title": "英語",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/8004"
  },
  {
    "id": "official-11-206",
    "prefCode": "11",
    "year": 2026,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "リスニング（台本）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/7951"
  },
  {
    "id": "official-11-207",
    "prefCode": "11",
    "year": 2026,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "リスニング（音声）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/7954"
  },
  {
    "id": "official-11-208",
    "prefCode": "11",
    "year": 2026,
    "subject": "math",
    "documentRole": "question",
    "title": "数学（学校選択問題）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/7953"
  },
  {
    "id": "official-11-209",
    "prefCode": "11",
    "year": 2026,
    "subject": "english",
    "documentRole": "question",
    "title": "英語（学校選択問題）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/8005"
  },
  {
    "id": "official-11-210",
    "prefCode": "11",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "国語",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/7955"
  },
  {
    "id": "official-11-211",
    "prefCode": "11",
    "year": 2026,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "社会",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/7956"
  },
  {
    "id": "official-11-212",
    "prefCode": "11",
    "year": 2026,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "数学",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/7957"
  },
  {
    "id": "official-11-213",
    "prefCode": "11",
    "year": 2026,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "理科",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/7958"
  },
  {
    "id": "official-11-214",
    "prefCode": "11",
    "year": 2026,
    "subject": "english",
    "documentRole": "question",
    "title": "英語",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/7959"
  },
  {
    "id": "official-11-215",
    "prefCode": "11",
    "year": 2026,
    "subject": "math",
    "documentRole": "question",
    "title": "数学（学校選択問題）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/7960"
  },
  {
    "id": "official-11-216",
    "prefCode": "11",
    "year": 2026,
    "subject": "english",
    "documentRole": "question",
    "title": "英語(学校選択問題）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/7961"
  },
  {
    "id": "official-11-217",
    "prefCode": "11",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "question",
    "title": "国語",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/7938"
  },
  {
    "id": "official-11-218",
    "prefCode": "11",
    "year": 2026,
    "subject": "social",
    "documentRole": "question",
    "title": "社会",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/7939"
  },
  {
    "id": "official-11-219",
    "prefCode": "11",
    "year": 2026,
    "subject": "math",
    "documentRole": "question",
    "title": "数学",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/7940"
  },
  {
    "id": "official-11-220",
    "prefCode": "11",
    "year": 2026,
    "subject": "science",
    "documentRole": "question",
    "title": "理科",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/7941"
  },
  {
    "id": "official-11-221",
    "prefCode": "11",
    "year": 2026,
    "subject": "english",
    "documentRole": "question",
    "title": "英語",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/7942"
  },
  {
    "id": "official-11-222",
    "prefCode": "11",
    "year": 2026,
    "subject": "math",
    "documentRole": "question",
    "title": "数学（学校選択）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/7943"
  },
  {
    "id": "official-11-223",
    "prefCode": "11",
    "year": 2026,
    "subject": "english",
    "documentRole": "question",
    "title": "英語（学校選択）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/7944"
  },
  {
    "id": "official-11-224",
    "prefCode": "11",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "国語",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/7962"
  },
  {
    "id": "official-11-225",
    "prefCode": "11",
    "year": 2026,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "社会",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/7963"
  },
  {
    "id": "official-11-226",
    "prefCode": "11",
    "year": 2026,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "数学",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/7964"
  },
  {
    "id": "official-11-227",
    "prefCode": "11",
    "year": 2026,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "理科",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/7965"
  },
  {
    "id": "official-11-228",
    "prefCode": "11",
    "year": 2026,
    "subject": "english",
    "documentRole": "question",
    "title": "英語",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/7966"
  },
  {
    "id": "official-11-229",
    "prefCode": "11",
    "year": 2026,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "リスニング（台本）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/7967"
  },
  {
    "id": "official-11-230",
    "prefCode": "11",
    "year": 2026,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "リスニング（音声）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/7970"
  },
  {
    "id": "official-11-231",
    "prefCode": "11",
    "year": 2026,
    "subject": "math",
    "documentRole": "question",
    "title": "数学（学校選択問題）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/7968"
  },
  {
    "id": "official-11-232",
    "prefCode": "11",
    "year": 2026,
    "subject": "english",
    "documentRole": "question",
    "title": "英語（学校選択問題）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/7969"
  },
  {
    "id": "official-11-233",
    "prefCode": "11",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "国語",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/8014"
  },
  {
    "id": "official-11-234",
    "prefCode": "11",
    "year": 2026,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "社会",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/8015"
  },
  {
    "id": "official-11-235",
    "prefCode": "11",
    "year": 2026,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "数学",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/8016"
  },
  {
    "id": "official-11-236",
    "prefCode": "11",
    "year": 2026,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "理科",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/8017"
  },
  {
    "id": "official-11-237",
    "prefCode": "11",
    "year": 2026,
    "subject": "english",
    "documentRole": "question",
    "title": "英語",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/8018"
  },
  {
    "id": "official-11-238",
    "prefCode": "11",
    "year": 2026,
    "subject": "math",
    "documentRole": "question",
    "title": "数学（学校選択問題）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/8019"
  },
  {
    "id": "official-11-239",
    "prefCode": "11",
    "year": 2026,
    "subject": "english",
    "documentRole": "question",
    "title": "英語（学校選択問題）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/8061"
  },
  {
    "id": "official-11-240",
    "prefCode": "11",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "国語",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6684"
  },
  {
    "id": "official-11-241",
    "prefCode": "11",
    "year": 2025,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "社会",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/7172"
  },
  {
    "id": "official-11-242",
    "prefCode": "11",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "数学",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6620"
  },
  {
    "id": "official-11-243",
    "prefCode": "11",
    "year": 2025,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "理科",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6686"
  },
  {
    "id": "official-11-244",
    "prefCode": "11",
    "year": 2025,
    "subject": "english",
    "documentRole": "question",
    "title": "英語",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6622"
  },
  {
    "id": "official-11-245",
    "prefCode": "11",
    "year": 2025,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "リスニング（台本）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6623"
  },
  {
    "id": "official-11-246",
    "prefCode": "11",
    "year": 2025,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "リスニング（音声）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6624"
  },
  {
    "id": "official-11-247",
    "prefCode": "11",
    "year": 2025,
    "subject": "math",
    "documentRole": "question",
    "title": "数学（学校選択問題）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6625"
  },
  {
    "id": "official-11-248",
    "prefCode": "11",
    "year": 2025,
    "subject": "english",
    "documentRole": "question",
    "title": "英語（学校選択問題）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6626"
  },
  {
    "id": "official-11-249",
    "prefCode": "11",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "国語",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6627"
  },
  {
    "id": "official-11-250",
    "prefCode": "11",
    "year": 2025,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "社会",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6628"
  },
  {
    "id": "official-11-251",
    "prefCode": "11",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "数学",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6629"
  },
  {
    "id": "official-11-252",
    "prefCode": "11",
    "year": 2025,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "理科",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6630"
  },
  {
    "id": "official-11-253",
    "prefCode": "11",
    "year": 2025,
    "subject": "english",
    "documentRole": "question",
    "title": "英語",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6631"
  },
  {
    "id": "official-11-254",
    "prefCode": "11",
    "year": 2025,
    "subject": "math",
    "documentRole": "question",
    "title": "数学（学校選択問題）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6632"
  },
  {
    "id": "official-11-255",
    "prefCode": "11",
    "year": 2025,
    "subject": "english",
    "documentRole": "question",
    "title": "英語（学校選択問題）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6633"
  },
  {
    "id": "official-11-256",
    "prefCode": "11",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "question",
    "title": "国語",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6677"
  },
  {
    "id": "official-11-257",
    "prefCode": "11",
    "year": 2025,
    "subject": "social",
    "documentRole": "question",
    "title": "社会",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6678"
  },
  {
    "id": "official-11-258",
    "prefCode": "11",
    "year": 2025,
    "subject": "math",
    "documentRole": "question",
    "title": "数学",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6679"
  },
  {
    "id": "official-11-259",
    "prefCode": "11",
    "year": 2025,
    "subject": "science",
    "documentRole": "question",
    "title": "理科",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6680"
  },
  {
    "id": "official-11-260",
    "prefCode": "11",
    "year": 2025,
    "subject": "english",
    "documentRole": "question",
    "title": "英語",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6681"
  },
  {
    "id": "official-11-261",
    "prefCode": "11",
    "year": 2025,
    "subject": "math",
    "documentRole": "question",
    "title": "数学（学校選択）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6682"
  },
  {
    "id": "official-11-262",
    "prefCode": "11",
    "year": 2025,
    "subject": "english",
    "documentRole": "question",
    "title": "英語（学校選択）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6683"
  },
  {
    "id": "official-11-263",
    "prefCode": "11",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "国語",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6687"
  },
  {
    "id": "official-11-264",
    "prefCode": "11",
    "year": 2025,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "社会",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/7177"
  },
  {
    "id": "official-11-265",
    "prefCode": "11",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "数学",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6639"
  },
  {
    "id": "official-11-266",
    "prefCode": "11",
    "year": 2025,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "理科",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6689"
  },
  {
    "id": "official-11-267",
    "prefCode": "11",
    "year": 2025,
    "subject": "english",
    "documentRole": "question",
    "title": "英語",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6641"
  },
  {
    "id": "official-11-268",
    "prefCode": "11",
    "year": 2025,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "リスニング（台本）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6642"
  },
  {
    "id": "official-11-269",
    "prefCode": "11",
    "year": 2025,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "リスニング（音声）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6645"
  },
  {
    "id": "official-11-270",
    "prefCode": "11",
    "year": 2025,
    "subject": "math",
    "documentRole": "question",
    "title": "数学（学校選択問題）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6643"
  },
  {
    "id": "official-11-271",
    "prefCode": "11",
    "year": 2025,
    "subject": "english",
    "documentRole": "question",
    "title": "英語（学校選択問題）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6644"
  },
  {
    "id": "official-11-272",
    "prefCode": "11",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "国語",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6646"
  },
  {
    "id": "official-11-273",
    "prefCode": "11",
    "year": 2025,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "社会",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6647"
  },
  {
    "id": "official-11-274",
    "prefCode": "11",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "数学",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6648"
  },
  {
    "id": "official-11-275",
    "prefCode": "11",
    "year": 2025,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "理科",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6649"
  },
  {
    "id": "official-11-276",
    "prefCode": "11",
    "year": 2025,
    "subject": "english",
    "documentRole": "question",
    "title": "英語",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6650"
  },
  {
    "id": "official-11-277",
    "prefCode": "11",
    "year": 2025,
    "subject": "math",
    "documentRole": "question",
    "title": "数学（学校選択問題）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6653"
  },
  {
    "id": "official-11-278",
    "prefCode": "11",
    "year": 2025,
    "subject": "english",
    "documentRole": "question",
    "title": "英語（学校選択問題）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/6652"
  },
  {
    "id": "official-11-279",
    "prefCode": "11",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "国語",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5485"
  },
  {
    "id": "official-11-280",
    "prefCode": "11",
    "year": 2024,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "社会",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5486"
  },
  {
    "id": "official-11-281",
    "prefCode": "11",
    "year": 2024,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "数学",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5487"
  },
  {
    "id": "official-11-282",
    "prefCode": "11",
    "year": 2024,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "理科",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5488"
  },
  {
    "id": "official-11-283",
    "prefCode": "11",
    "year": 2024,
    "subject": "english",
    "documentRole": "question",
    "title": "英語",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5489"
  },
  {
    "id": "official-11-284",
    "prefCode": "11",
    "year": 2024,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "リスニング（台本）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5492"
  },
  {
    "id": "official-11-285",
    "prefCode": "11",
    "year": 2024,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "リスニング（音声）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5493"
  },
  {
    "id": "official-11-286",
    "prefCode": "11",
    "year": 2024,
    "subject": "math",
    "documentRole": "question",
    "title": "数学（学校選択）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5490"
  },
  {
    "id": "official-11-287",
    "prefCode": "11",
    "year": 2024,
    "subject": "english",
    "documentRole": "question",
    "title": "英語（学校選択）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5491"
  },
  {
    "id": "official-11-288",
    "prefCode": "11",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "国語",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5494"
  },
  {
    "id": "official-11-289",
    "prefCode": "11",
    "year": 2024,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "社会",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5495"
  },
  {
    "id": "official-11-290",
    "prefCode": "11",
    "year": 2024,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "数学",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5496"
  },
  {
    "id": "official-11-291",
    "prefCode": "11",
    "year": 2024,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "理科",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5497"
  },
  {
    "id": "official-11-292",
    "prefCode": "11",
    "year": 2024,
    "subject": "english",
    "documentRole": "question",
    "title": "英語",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5498"
  },
  {
    "id": "official-11-293",
    "prefCode": "11",
    "year": 2024,
    "subject": "math",
    "documentRole": "question",
    "title": "数学（学校選択問題）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5499"
  },
  {
    "id": "official-11-294",
    "prefCode": "11",
    "year": 2024,
    "subject": "english",
    "documentRole": "question",
    "title": "英語（学校選択問題）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5500"
  },
  {
    "id": "official-11-295",
    "prefCode": "11",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "question",
    "title": "国語",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5502"
  },
  {
    "id": "official-11-296",
    "prefCode": "11",
    "year": 2024,
    "subject": "social",
    "documentRole": "question",
    "title": "社会",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5503"
  },
  {
    "id": "official-11-297",
    "prefCode": "11",
    "year": 2024,
    "subject": "math",
    "documentRole": "question",
    "title": "数学",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5504"
  },
  {
    "id": "official-11-298",
    "prefCode": "11",
    "year": 2024,
    "subject": "science",
    "documentRole": "question",
    "title": "理科",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5505"
  },
  {
    "id": "official-11-299",
    "prefCode": "11",
    "year": 2024,
    "subject": "english",
    "documentRole": "question",
    "title": "英語",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5506"
  },
  {
    "id": "official-11-300",
    "prefCode": "11",
    "year": 2024,
    "subject": "math",
    "documentRole": "question",
    "title": "数学（学校選択）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5507"
  },
  {
    "id": "official-11-301",
    "prefCode": "11",
    "year": 2024,
    "subject": "english",
    "documentRole": "question",
    "title": "英語（学校選択）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5508"
  },
  {
    "id": "official-11-302",
    "prefCode": "11",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "国語",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5509"
  },
  {
    "id": "official-11-303",
    "prefCode": "11",
    "year": 2024,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "社会",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5510"
  },
  {
    "id": "official-11-304",
    "prefCode": "11",
    "year": 2024,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "数学",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5511"
  },
  {
    "id": "official-11-305",
    "prefCode": "11",
    "year": 2024,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "理科",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5842"
  },
  {
    "id": "official-11-306",
    "prefCode": "11",
    "year": 2024,
    "subject": "english",
    "documentRole": "question",
    "title": "英語",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5513"
  },
  {
    "id": "official-11-307",
    "prefCode": "11",
    "year": 2024,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "リスニング台本",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5514"
  },
  {
    "id": "official-11-308",
    "prefCode": "11",
    "year": 2024,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "リスニング（音声）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5515"
  },
  {
    "id": "official-11-309",
    "prefCode": "11",
    "year": 2024,
    "subject": "math",
    "documentRole": "question",
    "title": "数学（学校選択問題）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5517"
  },
  {
    "id": "official-11-310",
    "prefCode": "11",
    "year": 2024,
    "subject": "english",
    "documentRole": "question",
    "title": "英語（学校選択問題）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5518"
  },
  {
    "id": "official-11-311",
    "prefCode": "11",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "国語",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5519"
  },
  {
    "id": "official-11-312",
    "prefCode": "11",
    "year": 2024,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "社会",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5520"
  },
  {
    "id": "official-11-313",
    "prefCode": "11",
    "year": 2024,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "数学",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5521"
  },
  {
    "id": "official-11-314",
    "prefCode": "11",
    "year": 2024,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "理科",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5522"
  },
  {
    "id": "official-11-315",
    "prefCode": "11",
    "year": 2024,
    "subject": "english",
    "documentRole": "question",
    "title": "英語",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5523"
  },
  {
    "id": "official-11-316",
    "prefCode": "11",
    "year": 2024,
    "subject": "math",
    "documentRole": "question",
    "title": "数学（学校選択問題）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5524"
  },
  {
    "id": "official-11-317",
    "prefCode": "11",
    "year": 2024,
    "subject": "english",
    "documentRole": "question",
    "title": "英語（学校選択問題）",
    "url": "https://www.center.spec.ed.jp/wysiwyg/file/download/134/5525"
  },
  {
    "id": "official-12-318",
    "prefCode": "12",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "国語 正解表",
    "url": "https://www.pref.chiba.lg.jp/kyouiku/shidou/nyuushi/koukou/r8/documents/r8kokuans.pdf"
  },
  {
    "id": "official-12-319",
    "prefCode": "12",
    "year": 2026,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "数学 正解表",
    "url": "https://www.pref.chiba.lg.jp/kyouiku/shidou/nyuushi/koukou/r8/documents/r8suuans.pdf"
  },
  {
    "id": "official-12-320",
    "prefCode": "12",
    "year": 2026,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "英語 正解表",
    "url": "https://www.pref.chiba.lg.jp/kyouiku/shidou/nyuushi/koukou/r8/documents/r8eians.pdf"
  },
  {
    "id": "official-12-321",
    "prefCode": "12",
    "year": 2026,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "理科 正解表",
    "url": "https://www.pref.chiba.lg.jp/kyouiku/shidou/nyuushi/koukou/r8/documents/r8rikaans.pdf"
  },
  {
    "id": "official-12-322",
    "prefCode": "12",
    "year": 2026,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "社会 正解表",
    "url": "https://www.pref.chiba.lg.jp/kyouiku/shidou/nyuushi/koukou/r8/documents/r8shakaians.pdf"
  },
  {
    "id": "official-12-323",
    "prefCode": "12",
    "year": 2026,
    "subject": "aptitude",
    "documentRole": "answer_key",
    "title": "思考力を問う問題 正解表",
    "url": "https://www.pref.chiba.lg.jp/kyouiku/shidou/nyuushi/koukou/r8/documents/r8shikouans.pdf"
  },
  {
    "id": "official-12-324",
    "prefCode": "12",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "国語 正解表",
    "url": "https://www.pref.chiba.lg.jp/kyouiku/shidou/press/2024/koukou/documents/r7kokuans.pdf"
  },
  {
    "id": "official-12-325",
    "prefCode": "12",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "数学 正解表",
    "url": "https://www.pref.chiba.lg.jp/kyouiku/shidou/press/2024/koukou/documents/r7suuans.pdf"
  },
  {
    "id": "official-12-326",
    "prefCode": "12",
    "year": 2025,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "英語 正解表",
    "url": "https://www.pref.chiba.lg.jp/kyouiku/shidou/press/2024/koukou/documents/r7eians.pdf"
  },
  {
    "id": "official-12-327",
    "prefCode": "12",
    "year": 2025,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "理科 正解表",
    "url": "https://www.pref.chiba.lg.jp/kyouiku/shidou/press/2024/koukou/documents/r7rikaans.pdf"
  },
  {
    "id": "official-12-328",
    "prefCode": "12",
    "year": 2025,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "社会 正解表",
    "url": "https://www.pref.chiba.lg.jp/kyouiku/shidou/press/2024/koukou/documents/r7shakaians.pdf"
  },
  {
    "id": "official-12-329",
    "prefCode": "12",
    "year": 2025,
    "subject": "aptitude",
    "documentRole": "answer_key",
    "title": "思考力を問う問題 正解表",
    "url": "https://www.pref.chiba.lg.jp/kyouiku/shidou/press/2024/koukou/documents/r7shikoans.pdf"
  },
  {
    "id": "official-13-330",
    "prefCode": "13",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "question",
    "title": "検査問題",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20260408_ko02"
  },
  {
    "id": "official-13-331",
    "prefCode": "13",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "マークシート解答用紙",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20260221_ko103"
  },
  {
    "id": "official-13-332",
    "prefCode": "13",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20260221_ko104"
  },
  {
    "id": "official-13-333",
    "prefCode": "13",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "（参考）採点のポイント",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20260221_ko105"
  },
  {
    "id": "official-13-334",
    "prefCode": "13",
    "year": 2026,
    "subject": "math",
    "documentRole": "question",
    "title": "検査問題",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20260221_su102"
  },
  {
    "id": "official-13-335",
    "prefCode": "13",
    "year": 2026,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "マークシート解答用紙(表)",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20260221_su103_1"
  },
  {
    "id": "official-13-336",
    "prefCode": "13",
    "year": 2026,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "マークシート解答用紙(裏)",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20260221_su103_2"
  },
  {
    "id": "official-13-337",
    "prefCode": "13",
    "year": 2026,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20260221_su104"
  },
  {
    "id": "official-13-338",
    "prefCode": "13",
    "year": 2026,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "（参考）採点のポイント",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20260221_su105"
  },
  {
    "id": "official-13-339",
    "prefCode": "13",
    "year": 2026,
    "subject": "english",
    "documentRole": "question",
    "title": "検査問題",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20260221_ei102"
  },
  {
    "id": "official-13-340",
    "prefCode": "13",
    "year": 2026,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "リスニングCD台本",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20260221_ei103"
  },
  {
    "id": "official-13-341",
    "prefCode": "13",
    "year": 2026,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "マークシート解答用紙",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20260221_ei104"
  },
  {
    "id": "official-13-342",
    "prefCode": "13",
    "year": 2026,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20260221_ei105"
  },
  {
    "id": "official-13-343",
    "prefCode": "13",
    "year": 2026,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "（参考）採点のポイント",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20260221_ei106"
  },
  {
    "id": "official-13-344",
    "prefCode": "13",
    "year": 2026,
    "subject": "social",
    "documentRole": "question",
    "title": "検査問題",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20260221_sh102"
  },
  {
    "id": "official-13-345",
    "prefCode": "13",
    "year": 2026,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "マークシート解答用紙",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20260221_sh103"
  },
  {
    "id": "official-13-346",
    "prefCode": "13",
    "year": 2026,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20260221_sh104"
  },
  {
    "id": "official-13-347",
    "prefCode": "13",
    "year": 2026,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "（参考）採点のポイント",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20260221_sh105"
  },
  {
    "id": "official-13-348",
    "prefCode": "13",
    "year": 2026,
    "subject": "science",
    "documentRole": "question",
    "title": "検査問題",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/20260225_rika_mondai"
  },
  {
    "id": "official-13-349",
    "prefCode": "13",
    "year": 2026,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "マークシート解答用紙",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20260221_ri103"
  },
  {
    "id": "official-13-350",
    "prefCode": "13",
    "year": 2026,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/20260225_rika_seitou"
  },
  {
    "id": "official-13-351",
    "prefCode": "13",
    "year": 2026,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "（参考）採点のポイント",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20260221_ri105"
  },
  {
    "id": "official-13-352",
    "prefCode": "13",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "question",
    "title": "検査問題",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20251222_ko002"
  },
  {
    "id": "official-13-353",
    "prefCode": "13",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "マークシート解答用紙",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20250221_ko003"
  },
  {
    "id": "official-13-354",
    "prefCode": "13",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20250221_ko004"
  },
  {
    "id": "official-13-355",
    "prefCode": "13",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "（参考）採点のポイント",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20250221_ko005"
  },
  {
    "id": "official-13-356",
    "prefCode": "13",
    "year": 2025,
    "subject": "math",
    "documentRole": "question",
    "title": "検査問題",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/yu20250221_su002"
  },
  {
    "id": "official-13-357",
    "prefCode": "13",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "マークシート解答用紙(表)",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/yu20250221_su003_01"
  },
  {
    "id": "official-13-358",
    "prefCode": "13",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "マークシート解答用紙(裏)",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/yu20250221_su003_02"
  },
  {
    "id": "official-13-359",
    "prefCode": "13",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/yu20250221_su004"
  },
  {
    "id": "official-13-360",
    "prefCode": "13",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "（参考）採点のポイント",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/yu20250221_su005"
  },
  {
    "id": "official-13-361",
    "prefCode": "13",
    "year": 2025,
    "subject": "english",
    "documentRole": "question",
    "title": "検査問題",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20250221_ei002"
  },
  {
    "id": "official-13-362",
    "prefCode": "13",
    "year": 2025,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "リスニングCD台本",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20250221_ei003"
  },
  {
    "id": "official-13-363",
    "prefCode": "13",
    "year": 2025,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "マークシート解答用紙",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20250221_ei004"
  },
  {
    "id": "official-13-364",
    "prefCode": "13",
    "year": 2025,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20250221_ei005"
  },
  {
    "id": "official-13-365",
    "prefCode": "13",
    "year": 2025,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "（参考）採点のポイント",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20250221_ei006"
  },
  {
    "id": "official-13-366",
    "prefCode": "13",
    "year": 2025,
    "subject": "social",
    "documentRole": "question",
    "title": "検査問題",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20250221_sh002"
  },
  {
    "id": "official-13-367",
    "prefCode": "13",
    "year": 2025,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "マークシート解答用紙",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20250221_sh003"
  },
  {
    "id": "official-13-368",
    "prefCode": "13",
    "year": 2025,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20250221_sh004"
  },
  {
    "id": "official-13-369",
    "prefCode": "13",
    "year": 2025,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "（参考）採点のポイント",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20250221_sh005"
  },
  {
    "id": "official-13-370",
    "prefCode": "13",
    "year": 2025,
    "subject": "science",
    "documentRole": "question",
    "title": "検査問題",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20250221_ri002"
  },
  {
    "id": "official-13-371",
    "prefCode": "13",
    "year": 2025,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "マークシート解答用紙",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20250221_ri003"
  },
  {
    "id": "official-13-372",
    "prefCode": "13",
    "year": 2025,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20250221_ri004"
  },
  {
    "id": "official-13-373",
    "prefCode": "13",
    "year": 2025,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "（参考）採点のポイント",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/nyu20250221_ri005"
  },
  {
    "id": "official-13-374",
    "prefCode": "13",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "マークシート解答用紙",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/kokugo_mark_2"
  },
  {
    "id": "official-13-375",
    "prefCode": "13",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/kokugo"
  },
  {
    "id": "official-13-376",
    "prefCode": "13",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "（参考）採点のポイント",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/kokugo_p"
  },
  {
    "id": "official-13-377",
    "prefCode": "13",
    "year": 2024,
    "subject": "math",
    "documentRole": "question",
    "title": "検査問題",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/math_mondai_2"
  },
  {
    "id": "official-13-378",
    "prefCode": "13",
    "year": 2024,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "マークシート解答用紙(表)",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/math_mark1"
  },
  {
    "id": "official-13-379",
    "prefCode": "13",
    "year": 2024,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "マークシート解答用紙(裏)",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/math_mark2"
  },
  {
    "id": "official-13-380",
    "prefCode": "13",
    "year": 2024,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/math"
  },
  {
    "id": "official-13-381",
    "prefCode": "13",
    "year": 2024,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "（参考）採点のポイント",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/math_p"
  },
  {
    "id": "official-13-382",
    "prefCode": "13",
    "year": 2024,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "リスニングCD台本",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/listening_2"
  },
  {
    "id": "official-13-383",
    "prefCode": "13",
    "year": 2024,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "マークシート解答用紙",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/eng_mark_2"
  },
  {
    "id": "official-13-384",
    "prefCode": "13",
    "year": 2024,
    "subject": "social",
    "documentRole": "question",
    "title": "検査問題①",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/syakai_1"
  },
  {
    "id": "official-13-385",
    "prefCode": "13",
    "year": 2024,
    "subject": "social",
    "documentRole": "question",
    "title": "検査問題②",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/syakai_2"
  },
  {
    "id": "official-13-386",
    "prefCode": "13",
    "year": 2024,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "マークシート解答用紙",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/shakai_mark"
  },
  {
    "id": "official-13-387",
    "prefCode": "13",
    "year": 2024,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/shakai"
  },
  {
    "id": "official-13-388",
    "prefCode": "13",
    "year": 2024,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "（参考）採点のポイント",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/shakai_p"
  },
  {
    "id": "official-13-389",
    "prefCode": "13",
    "year": 2024,
    "subject": "science",
    "documentRole": "question",
    "title": "検査問題",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/rika_mondai_2"
  },
  {
    "id": "official-13-390",
    "prefCode": "13",
    "year": 2024,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "マークシート解答用紙",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/rika_mark_2"
  },
  {
    "id": "official-13-391",
    "prefCode": "13",
    "year": 2024,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/rika"
  },
  {
    "id": "official-13-392",
    "prefCode": "13",
    "year": 2024,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "（参考）採点のポイント",
    "url": "https://www.kyoiku.metro.tokyo.lg.jp/documents/d/kyoiku/rika_p"
  },
  {
    "id": "official-14-393",
    "prefCode": "14",
    "year": 2026,
    "subject": "english",
    "documentRole": "question",
    "title": "検査問題",
    "url": "https://www.pref.kanagawa.jp/documents/131902/1_r8eigo_zen_mon.pdf"
  },
  {
    "id": "official-14-394",
    "prefCode": "14",
    "year": 2026,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "正答表並びに採点上の注意",
    "url": "https://www.pref.kanagawa.jp/documents/131902/1_r8eigo_zen_sei.pdf"
  },
  {
    "id": "official-14-395",
    "prefCode": "14",
    "year": 2026,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "マークシート解答用紙",
    "url": "https://www.pref.kanagawa.jp/documents/131902/1_r8eigo_zen_kai.pdf"
  },
  {
    "id": "official-14-396",
    "prefCode": "14",
    "year": 2026,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "リスニング台本",
    "url": "https://www.pref.kanagawa.jp/documents/131902/1_r8eigo_daihon.pdf"
  },
  {
    "id": "official-14-397",
    "prefCode": "14",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "question",
    "title": "検査問題",
    "url": "https://www.pref.kanagawa.jp/documents/131902/2_r8kokugo_zen_mon.pdf"
  },
  {
    "id": "official-14-398",
    "prefCode": "14",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "正答表並びに採点上の注意",
    "url": "https://www.pref.kanagawa.jp/documents/131902/2_r8kokugo_zen_sei.pdf"
  },
  {
    "id": "official-14-399",
    "prefCode": "14",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "マークシート解答用紙",
    "url": "https://www.pref.kanagawa.jp/documents/131902/2_r8kokugo_zen_kai.pdf"
  },
  {
    "id": "official-14-400",
    "prefCode": "14",
    "year": 2026,
    "subject": "math",
    "documentRole": "question",
    "title": "検査問題",
    "url": "https://www.pref.kanagawa.jp/documents/131902/3_r8suugaku_zen_mon.pdf"
  },
  {
    "id": "official-14-401",
    "prefCode": "14",
    "year": 2026,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.pref.kanagawa.jp/documents/131902/3_r8suugaku_zen_sei.pdf"
  },
  {
    "id": "official-14-402",
    "prefCode": "14",
    "year": 2026,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "マークシート解答用紙",
    "url": "https://www.pref.kanagawa.jp/documents/131902/3_r8suugaku_zen_kai.pdf"
  },
  {
    "id": "official-14-403",
    "prefCode": "14",
    "year": 2026,
    "subject": "science",
    "documentRole": "question",
    "title": "検査問題",
    "url": "https://www.pref.kanagawa.jp/documents/131902/4_r8rika_zen_mon.pdf"
  },
  {
    "id": "official-14-404",
    "prefCode": "14",
    "year": 2026,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.pref.kanagawa.jp/documents/131902/4_r8rika_zen_sei.pdf"
  },
  {
    "id": "official-14-405",
    "prefCode": "14",
    "year": 2026,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "マークシート解答用紙",
    "url": "https://www.pref.kanagawa.jp/documents/131902/4_r8rika_zen_kai.pdf"
  },
  {
    "id": "official-14-406",
    "prefCode": "14",
    "year": 2026,
    "subject": "social",
    "documentRole": "question",
    "title": "検査問題",
    "url": "https://www.pref.kanagawa.jp/documents/131902/5_r8shakai_zen_mon.pdf"
  },
  {
    "id": "official-14-407",
    "prefCode": "14",
    "year": 2026,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.pref.kanagawa.jp/documents/131902/5_r8shakai_zen_sei.pdf"
  },
  {
    "id": "official-14-408",
    "prefCode": "14",
    "year": 2026,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "マークシート解答用紙",
    "url": "https://www.pref.kanagawa.jp/documents/131902/5_r8shakai_zen_kai.pdf"
  },
  {
    "id": "official-14-409",
    "prefCode": "14",
    "year": 2025,
    "subject": "english",
    "documentRole": "question",
    "title": "検査問題",
    "url": "https://www.pref.kanagawa.jp/documents/118043/1_r7eigo_zen_mon.pdf"
  },
  {
    "id": "official-14-410",
    "prefCode": "14",
    "year": 2025,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "正答表並びに採点上の注意",
    "url": "https://www.pref.kanagawa.jp/documents/118043/1_r7eigo_zen_sei.pdf"
  },
  {
    "id": "official-14-411",
    "prefCode": "14",
    "year": 2025,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "マークシート解答用紙",
    "url": "https://www.pref.kanagawa.jp/documents/118043/1_r7eigo_zen_kai.pdf"
  },
  {
    "id": "official-14-412",
    "prefCode": "14",
    "year": 2025,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "リスニング台本",
    "url": "https://www.pref.kanagawa.jp/documents/118043/1_r7eigo_daihon.pdf"
  },
  {
    "id": "official-14-413",
    "prefCode": "14",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "question",
    "title": "検査問題",
    "url": "https://www.pref.kanagawa.jp/documents/118043/2_r7kokugo_zen_mon.pdf"
  },
  {
    "id": "official-14-414",
    "prefCode": "14",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "正答表並びに採点上の注意",
    "url": "https://www.pref.kanagawa.jp/documents/118043/2_r7kokugo_zen_sei.pdf"
  },
  {
    "id": "official-14-415",
    "prefCode": "14",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "マークシート解答用紙",
    "url": "https://www.pref.kanagawa.jp/documents/118043/2_r7kokugo_zen_kai.pdf"
  },
  {
    "id": "official-14-416",
    "prefCode": "14",
    "year": 2025,
    "subject": "math",
    "documentRole": "question",
    "title": "検査問題",
    "url": "https://www.pref.kanagawa.jp/documents/118043/3_r7suugaku_zen_mon.pdf"
  },
  {
    "id": "official-14-417",
    "prefCode": "14",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.pref.kanagawa.jp/documents/118043/3_r7suugaku_zen_sei.pdf"
  },
  {
    "id": "official-14-418",
    "prefCode": "14",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "マークシート解答用紙",
    "url": "https://www.pref.kanagawa.jp/documents/118043/3_r7suugaku_zen_kai.pdf"
  },
  {
    "id": "official-14-419",
    "prefCode": "14",
    "year": 2025,
    "subject": "science",
    "documentRole": "question",
    "title": "検査問題",
    "url": "https://www.pref.kanagawa.jp/documents/118043/4_r7rika_zen_mon.pdf"
  },
  {
    "id": "official-14-420",
    "prefCode": "14",
    "year": 2025,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.pref.kanagawa.jp/documents/118043/4_r7rika_zen_sei.pdf"
  },
  {
    "id": "official-14-421",
    "prefCode": "14",
    "year": 2025,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "マークシート解答用紙",
    "url": "https://www.pref.kanagawa.jp/documents/118043/4_r7rika_zen_kai.pdf"
  },
  {
    "id": "official-14-422",
    "prefCode": "14",
    "year": 2025,
    "subject": "social",
    "documentRole": "question",
    "title": "検査問題",
    "url": "https://www.pref.kanagawa.jp/documents/118043/5_r7shakai_zen_mon.pdf"
  },
  {
    "id": "official-14-423",
    "prefCode": "14",
    "year": 2025,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.pref.kanagawa.jp/documents/118043/5_r7shakai_zen_sei.pdf"
  },
  {
    "id": "official-14-424",
    "prefCode": "14",
    "year": 2025,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "マークシート解答用紙",
    "url": "https://www.pref.kanagawa.jp/documents/118043/5_r7shakai_zen_kai.pdf"
  },
  {
    "id": "official-14-425",
    "prefCode": "14",
    "year": 2024,
    "subject": "english",
    "documentRole": "question",
    "title": "検査問題",
    "url": "https://www.pref.kanagawa.jp/documents/107635/r6eigo_zen_mon.pdf"
  },
  {
    "id": "official-14-426",
    "prefCode": "14",
    "year": 2024,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "正答表並びに採点上の注意",
    "url": "https://www.pref.kanagawa.jp/documents/107635/r6eigo_zen_sei.pdf"
  },
  {
    "id": "official-14-427",
    "prefCode": "14",
    "year": 2024,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "マークシート解答用紙",
    "url": "https://www.pref.kanagawa.jp/documents/107635/r6eigo_zen_kai.pdf"
  },
  {
    "id": "official-14-428",
    "prefCode": "14",
    "year": 2024,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "リスニング台本",
    "url": "https://www.pref.kanagawa.jp/documents/107635/r6eigo_daihon.pdf"
  },
  {
    "id": "official-14-429",
    "prefCode": "14",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "question",
    "title": "検査問題",
    "url": "https://www.pref.kanagawa.jp/documents/107635/r6kokugo_zen_mon.pdf"
  },
  {
    "id": "official-14-430",
    "prefCode": "14",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "正答表並びに採点上の注意",
    "url": "https://www.pref.kanagawa.jp/documents/107635/r6kokugo_zen_sei.pdf"
  },
  {
    "id": "official-14-431",
    "prefCode": "14",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "マークシート解答用紙",
    "url": "https://www.pref.kanagawa.jp/documents/107635/r6kokugo_zen_kai.pdf"
  },
  {
    "id": "official-14-432",
    "prefCode": "14",
    "year": 2024,
    "subject": "math",
    "documentRole": "question",
    "title": "検査問題",
    "url": "https://www.pref.kanagawa.jp/documents/107635/r6suugaku_zen_mon.pdf"
  },
  {
    "id": "official-14-433",
    "prefCode": "14",
    "year": 2024,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.pref.kanagawa.jp/documents/107635/r6suugaku_zen_sei.pdf"
  },
  {
    "id": "official-14-434",
    "prefCode": "14",
    "year": 2024,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "マークシート解答用紙",
    "url": "https://www.pref.kanagawa.jp/documents/107635/r6suugaku_zen_kai.pdf"
  },
  {
    "id": "official-14-435",
    "prefCode": "14",
    "year": 2024,
    "subject": "science",
    "documentRole": "question",
    "title": "検査問題",
    "url": "https://www.pref.kanagawa.jp/documents/107635/r6rika_zen_mon.pdf"
  },
  {
    "id": "official-14-436",
    "prefCode": "14",
    "year": 2024,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.pref.kanagawa.jp/documents/107635/r6rika_zen_sei.pdf"
  },
  {
    "id": "official-14-437",
    "prefCode": "14",
    "year": 2024,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "マークシート解答用紙",
    "url": "https://www.pref.kanagawa.jp/documents/107635/r6rika_zen_kai.pdf"
  },
  {
    "id": "official-14-438",
    "prefCode": "14",
    "year": 2024,
    "subject": "social",
    "documentRole": "question",
    "title": "検査問題",
    "url": "https://www.pref.kanagawa.jp/documents/107635/r6shakai_zen_mon.pdf"
  },
  {
    "id": "official-14-439",
    "prefCode": "14",
    "year": 2024,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "正答表",
    "url": "https://www.pref.kanagawa.jp/documents/107635/r6shakai_zen_sei.pdf"
  },
  {
    "id": "official-14-440",
    "prefCode": "14",
    "year": 2024,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "マークシート解答用紙",
    "url": "https://www.pref.kanagawa.jp/documents/107635/r6shakai_zen_kai.pdf"
  },
  {
    "id": "official-20-441",
    "prefCode": "20",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "question",
    "title": "問題冊子",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/r8kokugomask.pdf"
  },
  {
    "id": "official-20-442",
    "prefCode": "20",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/r8kokugoyoushi.pdf"
  },
  {
    "id": "official-20-443",
    "prefCode": "20",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "正答・正答例",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/r8kokugoseitou.pdf"
  },
  {
    "id": "official-20-444",
    "prefCode": "20",
    "year": 2026,
    "subject": "math",
    "documentRole": "question",
    "title": "問題冊子",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/r8suugaku.pdf"
  },
  {
    "id": "official-20-445",
    "prefCode": "20",
    "year": 2026,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/r8suugakuyoushi.pdf"
  },
  {
    "id": "official-20-446",
    "prefCode": "20",
    "year": 2026,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "正答・正答例",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/r8suugakuseitou.pdf"
  },
  {
    "id": "official-20-447",
    "prefCode": "20",
    "year": 2026,
    "subject": "social",
    "documentRole": "question",
    "title": "問題冊子",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/r8syakaimask.pdf"
  },
  {
    "id": "official-20-448",
    "prefCode": "20",
    "year": 2026,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/r8syakaiyoushi.pdf"
  },
  {
    "id": "official-20-449",
    "prefCode": "20",
    "year": 2026,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "正答・正答例",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/r8syakaiseitou.pdf"
  },
  {
    "id": "official-20-450",
    "prefCode": "20",
    "year": 2026,
    "subject": "science",
    "documentRole": "question",
    "title": "問題冊子",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/r8rika.pdf"
  },
  {
    "id": "official-20-451",
    "prefCode": "20",
    "year": 2026,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/r8rikayoushi.pdf"
  },
  {
    "id": "official-20-452",
    "prefCode": "20",
    "year": 2026,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "正答・正答例",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/r8rikaseitou.pdf"
  },
  {
    "id": "official-20-453",
    "prefCode": "20",
    "year": 2026,
    "subject": "english",
    "documentRole": "question",
    "title": "問題冊子",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/r8eigo.pdf"
  },
  {
    "id": "official-20-454",
    "prefCode": "20",
    "year": 2026,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/r8eigoyoushi.pdf"
  },
  {
    "id": "official-20-455",
    "prefCode": "20",
    "year": 2026,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "正答・正答例",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/r8eigoseitou.pdf"
  },
  {
    "id": "official-20-456",
    "prefCode": "20",
    "year": 2026,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "リスニングテスト台本",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/r8eigodaihon.pdf"
  },
  {
    "id": "official-20-457",
    "prefCode": "20",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "question",
    "title": "問題冊子",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/kokugo_2.pdf"
  },
  {
    "id": "official-20-458",
    "prefCode": "20",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/kokugoyoushi.pdf"
  },
  {
    "id": "official-20-459",
    "prefCode": "20",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "正答・正答例及び評価基準",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/kokugoseitou.pdf"
  },
  {
    "id": "official-20-460",
    "prefCode": "20",
    "year": 2025,
    "subject": "math",
    "documentRole": "question",
    "title": "問題冊子",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/suugaku.pdf"
  },
  {
    "id": "official-20-461",
    "prefCode": "20",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/suugakuyoushi.pdf"
  },
  {
    "id": "official-20-462",
    "prefCode": "20",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "正答・正答例及び評価基準",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/suugakuseitou.pdf"
  },
  {
    "id": "official-20-463",
    "prefCode": "20",
    "year": 2025,
    "subject": "social",
    "documentRole": "question",
    "title": "問題冊子",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/syakai_1.pdf"
  },
  {
    "id": "official-20-464",
    "prefCode": "20",
    "year": 2025,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/syakaiyoushi.pdf"
  },
  {
    "id": "official-20-465",
    "prefCode": "20",
    "year": 2025,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "正答・正答例及び評価基準",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/syakaiseitou.pdf"
  },
  {
    "id": "official-20-466",
    "prefCode": "20",
    "year": 2025,
    "subject": "science",
    "documentRole": "question",
    "title": "問題冊子",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/rika.pdf"
  },
  {
    "id": "official-20-467",
    "prefCode": "20",
    "year": 2025,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/rikayoushi.pdf"
  },
  {
    "id": "official-20-468",
    "prefCode": "20",
    "year": 2025,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "正答・正答例及び評価基準",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/rikaseitou.pdf"
  },
  {
    "id": "official-20-469",
    "prefCode": "20",
    "year": 2025,
    "subject": "english",
    "documentRole": "question",
    "title": "問題冊子",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/eigo.pdf"
  },
  {
    "id": "official-20-470",
    "prefCode": "20",
    "year": 2025,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/eigoyoushi.pdf"
  },
  {
    "id": "official-20-471",
    "prefCode": "20",
    "year": 2025,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "正答・正答例及び評価基準",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/eigoseitou.pdf"
  },
  {
    "id": "official-20-472",
    "prefCode": "20",
    "year": 2025,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "リスニングテスト台本",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/eigodaihon.pdf"
  },
  {
    "id": "official-20-473",
    "prefCode": "20",
    "year": 2023,
    "subject": "japanese",
    "documentRole": "question",
    "title": "問題冊子",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/2023kokugo.pdf"
  },
  {
    "id": "official-20-474",
    "prefCode": "20",
    "year": 2023,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/2023kokugoyoushi.pdf"
  },
  {
    "id": "official-20-475",
    "prefCode": "20",
    "year": 2023,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "正答・正答例及び評価基準",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/2023kokugoseitou.pdf"
  },
  {
    "id": "official-20-476",
    "prefCode": "20",
    "year": 2023,
    "subject": "math",
    "documentRole": "question",
    "title": "問題冊子",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/2023suugaku.pdf"
  },
  {
    "id": "official-20-477",
    "prefCode": "20",
    "year": 2023,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/2023suugakuyoushi.pdf"
  },
  {
    "id": "official-20-478",
    "prefCode": "20",
    "year": 2023,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "正答・正答例及び評価基準",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/2023suugakuseitou.pdf"
  },
  {
    "id": "official-20-479",
    "prefCode": "20",
    "year": 2023,
    "subject": "social",
    "documentRole": "question",
    "title": "問題冊子",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/2023syakai.pdf"
  },
  {
    "id": "official-20-480",
    "prefCode": "20",
    "year": 2023,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/2023syakaiyoushi.pdf"
  },
  {
    "id": "official-20-481",
    "prefCode": "20",
    "year": 2023,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "正答・正答例及び評価基準",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/2023syakaiseitou.pdf"
  },
  {
    "id": "official-20-482",
    "prefCode": "20",
    "year": 2023,
    "subject": "science",
    "documentRole": "question",
    "title": "問題冊子",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/2023rika.pdf"
  },
  {
    "id": "official-20-483",
    "prefCode": "20",
    "year": 2023,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/2023rikayoushi.pdf"
  },
  {
    "id": "official-20-484",
    "prefCode": "20",
    "year": 2023,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "正答・正答例及び評価基準",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/2023rikaseitou.pdf"
  },
  {
    "id": "official-20-485",
    "prefCode": "20",
    "year": 2023,
    "subject": "english",
    "documentRole": "question",
    "title": "問題冊子",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/2023eigo.pdf"
  },
  {
    "id": "official-20-486",
    "prefCode": "20",
    "year": 2023,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/2023eigoyoushi.pdf"
  },
  {
    "id": "official-20-487",
    "prefCode": "20",
    "year": 2023,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "正答・正答例及び評価基準",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/2023eigoseitou.pdf"
  },
  {
    "id": "official-20-488",
    "prefCode": "20",
    "year": 2023,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "リスニングテスト台本",
    "url": "https://www.pref.nagano.lg.jp/kyoiku/kyogaku/saiyo-nyuushi/shiken/ko/documents/2023eigodaihon.pdf"
  },
  {
    "id": "official-21-489",
    "prefCode": "21",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.gifu.lg.jp/uploaded/attachment/493420.pdf"
  },
  {
    "id": "official-21-490",
    "prefCode": "21",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.gifu.lg.jp/uploaded/attachment/493421.pdf"
  },
  {
    "id": "official-21-491",
    "prefCode": "21",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "正答",
    "url": "https://www.pref.gifu.lg.jp/uploaded/attachment/493422.pdf"
  },
  {
    "id": "official-21-492",
    "prefCode": "21",
    "year": 2026,
    "subject": "math",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.gifu.lg.jp/uploaded/attachment/493424.pdf"
  },
  {
    "id": "official-21-493",
    "prefCode": "21",
    "year": 2026,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.gifu.lg.jp/uploaded/attachment/493425.pdf"
  },
  {
    "id": "official-21-494",
    "prefCode": "21",
    "year": 2026,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "正答",
    "url": "https://www.pref.gifu.lg.jp/uploaded/attachment/493426.pdf"
  },
  {
    "id": "official-21-495",
    "prefCode": "21",
    "year": 2026,
    "subject": "english",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.gifu.lg.jp/uploaded/attachment/493427.pdf"
  },
  {
    "id": "official-21-496",
    "prefCode": "21",
    "year": 2026,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.gifu.lg.jp/uploaded/attachment/493428.pdf"
  },
  {
    "id": "official-21-497",
    "prefCode": "21",
    "year": 2026,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "正答",
    "url": "https://www.pref.gifu.lg.jp/uploaded/attachment/493429.pdf"
  },
  {
    "id": "official-21-498",
    "prefCode": "21",
    "year": 2026,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "放送原稿",
    "url": "https://www.pref.gifu.lg.jp/uploaded/attachment/493430.pdf"
  },
  {
    "id": "official-21-499",
    "prefCode": "21",
    "year": 2026,
    "subject": "science",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.gifu.lg.jp/uploaded/attachment/493432.pdf"
  },
  {
    "id": "official-21-500",
    "prefCode": "21",
    "year": 2026,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.gifu.lg.jp/uploaded/attachment/493444.pdf"
  },
  {
    "id": "official-21-501",
    "prefCode": "21",
    "year": 2026,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "正答",
    "url": "https://www.pref.gifu.lg.jp/uploaded/attachment/493436.pdf"
  },
  {
    "id": "official-21-502",
    "prefCode": "21",
    "year": 2026,
    "subject": "social",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.gifu.lg.jp/uploaded/attachment/493438.pdf"
  },
  {
    "id": "official-21-503",
    "prefCode": "21",
    "year": 2026,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.gifu.lg.jp/uploaded/attachment/493439.pdf"
  },
  {
    "id": "official-21-504",
    "prefCode": "21",
    "year": 2026,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "正答",
    "url": "https://www.pref.gifu.lg.jp/uploaded/attachment/493440.pdf"
  },
  {
    "id": "official-22-505",
    "prefCode": "22",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "question",
    "title": "国語検査問題（令和8年3月4日実施）",
    "url": "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/072/279/88kokugo.pdf"
  },
  {
    "id": "official-22-506",
    "prefCode": "22",
    "year": 2026,
    "subject": "math",
    "documentRole": "question",
    "title": "数学検査問題（令和8年3月4日実施）",
    "url": "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/072/279/8math.pdf"
  },
  {
    "id": "official-22-507",
    "prefCode": "22",
    "year": 2026,
    "subject": "english",
    "documentRole": "question",
    "title": "英語検査問題（令和8年3月4日実施）",
    "url": "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/072/279/8eigo.pdf"
  },
  {
    "id": "official-22-508",
    "prefCode": "22",
    "year": 2026,
    "subject": "social",
    "documentRole": "question",
    "title": "社会検査問題（令和8年3月4日実施）",
    "url": "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/072/279/8syakai.pdf"
  },
  {
    "id": "official-22-509",
    "prefCode": "22",
    "year": 2026,
    "subject": "science",
    "documentRole": "question",
    "title": "理科検査問題（令和8年3月4日実施）",
    "url": "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/072/279/8rika.pdf"
  },
  {
    "id": "official-22-510",
    "prefCode": "22",
    "year": 2026,
    "subject": "other",
    "documentRole": "answer_key",
    "title": "全教科 正答・正答例並びに採点基準及び採点上の留意事項",
    "url": "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/072/279/8seitou.pdf"
  },
  {
    "id": "official-22-511",
    "prefCode": "22",
    "year": 2026,
    "subject": "essay",
    "documentRole": "question",
    "title": "作文問題（令和8年3月4日実施）",
    "url": "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/072/279/8sakubun.pdf"
  },
  {
    "id": "official-22-512",
    "prefCode": "22",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "question",
    "title": "国語検査問題（令和7年3月5日実施）",
    "url": "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/063/460/r7kokugo.pdf"
  },
  {
    "id": "official-22-513",
    "prefCode": "22",
    "year": 2025,
    "subject": "math",
    "documentRole": "question",
    "title": "数学検査問題（令和7年3月5日実施）",
    "url": "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/063/460/r7suugaku.pdf"
  },
  {
    "id": "official-22-514",
    "prefCode": "22",
    "year": 2025,
    "subject": "english",
    "documentRole": "question",
    "title": "英語検査問題（令和7年3月5日実施）",
    "url": "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/063/460/r7eigo.pdf"
  },
  {
    "id": "official-22-515",
    "prefCode": "22",
    "year": 2025,
    "subject": "social",
    "documentRole": "question",
    "title": "社会検査問題（令和7年3月5日実施）",
    "url": "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/063/460/r7syakai2.pdf"
  },
  {
    "id": "official-22-516",
    "prefCode": "22",
    "year": 2025,
    "subject": "science",
    "documentRole": "question",
    "title": "理科検査問題（令和7年3月5日実施）",
    "url": "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/063/460/r7rika.pdf"
  },
  {
    "id": "official-22-517",
    "prefCode": "22",
    "year": 2025,
    "subject": "other",
    "documentRole": "answer_key",
    "title": "全教科 正答・正答例並びに採点基準及び採点上の留意事項",
    "url": "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/063/460/r7seitou.pdf"
  },
  {
    "id": "official-22-518",
    "prefCode": "22",
    "year": 2025,
    "subject": "essay",
    "documentRole": "question",
    "title": "作文問題（令和7年3月5日実施）",
    "url": "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/063/460/r7sakubun.pdf"
  },
  {
    "id": "official-22-519",
    "prefCode": "22",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "question",
    "title": "国語検査問題（令和6年3月5日実施）",
    "url": "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/054/127/r6kokugo.pdf"
  },
  {
    "id": "official-22-520",
    "prefCode": "22",
    "year": 2024,
    "subject": "math",
    "documentRole": "question",
    "title": "数学検査問題（令和6年3月5日実施）",
    "url": "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/054/127/r6suugaku.pdf"
  },
  {
    "id": "official-22-521",
    "prefCode": "22",
    "year": 2024,
    "subject": "english",
    "documentRole": "question",
    "title": "英語検査問題（令和6年3月5日実施）",
    "url": "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/054/127/r6eigo.pdf"
  },
  {
    "id": "official-22-522",
    "prefCode": "22",
    "year": 2024,
    "subject": "social",
    "documentRole": "question",
    "title": "社会検査問題（令和6年3月5日実施）",
    "url": "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/054/127/r6shakai.pdf"
  },
  {
    "id": "official-22-523",
    "prefCode": "22",
    "year": 2024,
    "subject": "science",
    "documentRole": "question",
    "title": "理科検査問題（令和6年3月5日実施）",
    "url": "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/054/127/r6rika.pdf"
  },
  {
    "id": "official-22-524",
    "prefCode": "22",
    "year": 2024,
    "subject": "other",
    "documentRole": "answer_key",
    "title": "全教科 正答・正答例並びに採点基準及び採点上の留意事項",
    "url": "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/054/127/r6seito.pdf"
  },
  {
    "id": "official-22-525",
    "prefCode": "22",
    "year": 2024,
    "subject": "essay",
    "documentRole": "question",
    "title": "作文問題（令和6年3月5日実施）",
    "url": "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/054/127/r6sakubun.pdf"
  },
  {
    "id": "official-23-526",
    "prefCode": "23",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/609757.pdf"
  },
  {
    "id": "official-23-527",
    "prefCode": "23",
    "year": 2026,
    "subject": "math",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/609760.pdf"
  },
  {
    "id": "official-23-528",
    "prefCode": "23",
    "year": 2026,
    "subject": "social",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/609761.pdf"
  },
  {
    "id": "official-23-529",
    "prefCode": "23",
    "year": 2026,
    "subject": "science",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/609763.pdf"
  },
  {
    "id": "official-23-530",
    "prefCode": "23",
    "year": 2026,
    "subject": "english",
    "documentRole": "question",
    "title": "問題（英語・聞き取り）",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/609768.pdf"
  },
  {
    "id": "official-23-531",
    "prefCode": "23",
    "year": 2026,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "台本（英語・聞き取り）",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/609765.pdf"
  },
  {
    "id": "official-23-532",
    "prefCode": "23",
    "year": 2026,
    "subject": "english",
    "documentRole": "question",
    "title": "問題（英語・筆記）",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/609769.pdf"
  },
  {
    "id": "official-23-533",
    "prefCode": "23",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/609864.pdf"
  },
  {
    "id": "official-23-534",
    "prefCode": "23",
    "year": 2026,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/609865.pdf"
  },
  {
    "id": "official-23-535",
    "prefCode": "23",
    "year": 2026,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/609866.pdf"
  },
  {
    "id": "official-23-536",
    "prefCode": "23",
    "year": 2026,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/609867.pdf"
  },
  {
    "id": "official-23-537",
    "prefCode": "23",
    "year": 2026,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "解答用紙（英語・聞き取り）",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/609868.pdf"
  },
  {
    "id": "official-23-538",
    "prefCode": "23",
    "year": 2026,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "解答用紙（英語・筆記）",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/609869.pdf"
  },
  {
    "id": "official-23-539",
    "prefCode": "23",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "正答",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/609772.pdf"
  },
  {
    "id": "official-23-540",
    "prefCode": "23",
    "year": 2026,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "正答",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/609775.pdf"
  },
  {
    "id": "official-23-541",
    "prefCode": "23",
    "year": 2026,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "正答",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/609780.pdf"
  },
  {
    "id": "official-23-542",
    "prefCode": "23",
    "year": 2026,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "正答",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/609782.pdf"
  },
  {
    "id": "official-23-543",
    "prefCode": "23",
    "year": 2026,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "正答",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/609785.pdf"
  },
  {
    "id": "official-23-544",
    "prefCode": "23",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/555143.pdf"
  },
  {
    "id": "official-23-545",
    "prefCode": "23",
    "year": 2025,
    "subject": "math",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/554778.pdf"
  },
  {
    "id": "official-23-546",
    "prefCode": "23",
    "year": 2025,
    "subject": "social",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/554781.pdf"
  },
  {
    "id": "official-23-547",
    "prefCode": "23",
    "year": 2025,
    "subject": "science",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/554784.pdf"
  },
  {
    "id": "official-23-548",
    "prefCode": "23",
    "year": 2025,
    "subject": "english",
    "documentRole": "question",
    "title": "問題（英語・聞き取り）",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/554787.pdf"
  },
  {
    "id": "official-23-549",
    "prefCode": "23",
    "year": 2025,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "台本（英語・聞き取り）",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/554788.pdf"
  },
  {
    "id": "official-23-550",
    "prefCode": "23",
    "year": 2025,
    "subject": "english",
    "documentRole": "question",
    "title": "問題（英語・筆記）",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/558347.pdf"
  },
  {
    "id": "official-23-551",
    "prefCode": "23",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/554776.pdf"
  },
  {
    "id": "official-23-552",
    "prefCode": "23",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/554779.pdf"
  },
  {
    "id": "official-23-553",
    "prefCode": "23",
    "year": 2025,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/554782.pdf"
  },
  {
    "id": "official-23-554",
    "prefCode": "23",
    "year": 2025,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/554785.pdf"
  },
  {
    "id": "official-23-555",
    "prefCode": "23",
    "year": 2025,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "解答用紙（英語・聞き取り）",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/554789.pdf"
  },
  {
    "id": "official-23-556",
    "prefCode": "23",
    "year": 2025,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "解答用紙（英語・筆記）",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/554791.pdf"
  },
  {
    "id": "official-23-557",
    "prefCode": "23",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "正答",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/555144.pdf"
  },
  {
    "id": "official-23-558",
    "prefCode": "23",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "正答",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/554780.pdf"
  },
  {
    "id": "official-23-559",
    "prefCode": "23",
    "year": 2025,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "正答",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/554783.pdf"
  },
  {
    "id": "official-23-560",
    "prefCode": "23",
    "year": 2025,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "正答",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/554786.pdf"
  },
  {
    "id": "official-23-561",
    "prefCode": "23",
    "year": 2025,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "正答",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/554792.pdf"
  },
  {
    "id": "official-23-562",
    "prefCode": "23",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/510311.pdf"
  },
  {
    "id": "official-23-563",
    "prefCode": "23",
    "year": 2024,
    "subject": "math",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/510141.pdf"
  },
  {
    "id": "official-23-564",
    "prefCode": "23",
    "year": 2024,
    "subject": "social",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/510143.pdf"
  },
  {
    "id": "official-23-565",
    "prefCode": "23",
    "year": 2024,
    "subject": "science",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/510940.pdf"
  },
  {
    "id": "official-23-566",
    "prefCode": "23",
    "year": 2024,
    "subject": "english",
    "documentRole": "question",
    "title": "問題（英語・聞き取り）",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/510147.pdf"
  },
  {
    "id": "official-23-567",
    "prefCode": "23",
    "year": 2024,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "台本（英語・聞き取り）",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/510146.pdf"
  },
  {
    "id": "official-23-568",
    "prefCode": "23",
    "year": 2024,
    "subject": "english",
    "documentRole": "question",
    "title": "問題（英語・筆記）",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/510148.pdf"
  },
  {
    "id": "official-23-569",
    "prefCode": "23",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/510149.pdf"
  },
  {
    "id": "official-23-570",
    "prefCode": "23",
    "year": 2024,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/510150.pdf"
  },
  {
    "id": "official-23-571",
    "prefCode": "23",
    "year": 2024,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/510151.pdf"
  },
  {
    "id": "official-23-572",
    "prefCode": "23",
    "year": 2024,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/510152.pdf"
  },
  {
    "id": "official-23-573",
    "prefCode": "23",
    "year": 2024,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "解答用紙（英語・聞き取り）",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/510154.pdf"
  },
  {
    "id": "official-23-574",
    "prefCode": "23",
    "year": 2024,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "解答用紙（英語・筆記）",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/510153.pdf"
  },
  {
    "id": "official-23-575",
    "prefCode": "23",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "正答",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/510155.pdf"
  },
  {
    "id": "official-23-576",
    "prefCode": "23",
    "year": 2024,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "正答",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/510156.pdf"
  },
  {
    "id": "official-23-577",
    "prefCode": "23",
    "year": 2024,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "正答",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/510157.pdf"
  },
  {
    "id": "official-23-578",
    "prefCode": "23",
    "year": 2024,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "正答",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/510158.pdf"
  },
  {
    "id": "official-23-579",
    "prefCode": "23",
    "year": 2024,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "正答",
    "url": "https://www.pref.aichi.jp/uploaded/attachment/510159.pdf"
  },
  {
    "id": "official-24-580",
    "prefCode": "24",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "question",
    "title": "前期選抜 問題用紙",
    "url": "https://www.pref.mie.lg.jp/common/content/001177883.pdf"
  },
  {
    "id": "official-24-581",
    "prefCode": "24",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "前期選抜 解答用紙",
    "url": "https://www.pref.mie.lg.jp/common/content/001177884.pdf"
  },
  {
    "id": "official-24-582",
    "prefCode": "24",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "前期選抜 採点基準",
    "url": "https://www.pref.mie.lg.jp/common/content/001177885.pdf"
  },
  {
    "id": "official-24-583",
    "prefCode": "24",
    "year": 2025,
    "subject": "math",
    "documentRole": "question",
    "title": "前期選抜 問題用紙",
    "url": "https://www.pref.mie.lg.jp/common/content/001177886.pdf"
  },
  {
    "id": "official-24-584",
    "prefCode": "24",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "前期選抜 解答用紙",
    "url": "https://www.pref.mie.lg.jp/common/content/001177887.pdf"
  },
  {
    "id": "official-24-585",
    "prefCode": "24",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "前期選抜 採点基準",
    "url": "https://www.pref.mie.lg.jp/common/content/001177888.pdf"
  },
  {
    "id": "official-24-586",
    "prefCode": "24",
    "year": 2025,
    "subject": "english",
    "documentRole": "question",
    "title": "前期選抜 問題用紙",
    "url": "https://www.pref.mie.lg.jp/common/content/001177889.pdf"
  },
  {
    "id": "official-24-587",
    "prefCode": "24",
    "year": 2025,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "前期選抜 解答用紙",
    "url": "https://www.pref.mie.lg.jp/common/content/001177890.pdf"
  },
  {
    "id": "official-24-588",
    "prefCode": "24",
    "year": 2025,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "前期選抜 採点基準",
    "url": "https://www.pref.mie.lg.jp/common/content/001177891.pdf"
  },
  {
    "id": "official-24-589",
    "prefCode": "24",
    "year": 2025,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "前期選抜 リスニング台本",
    "url": "https://www.pref.mie.lg.jp/common/content/001177892.pdf"
  },
  {
    "id": "official-24-590",
    "prefCode": "24",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "question",
    "title": "後期選抜 問題用紙",
    "url": "https://www.pref.mie.lg.jp/common/content/001184808.pdf"
  },
  {
    "id": "official-24-591",
    "prefCode": "24",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "後期選抜 解答用紙",
    "url": "https://www.pref.mie.lg.jp/common/content/001184809.pdf"
  },
  {
    "id": "official-24-592",
    "prefCode": "24",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "後期選抜 採点基準",
    "url": "https://www.pref.mie.lg.jp/common/content/001184810.pdf"
  },
  {
    "id": "official-24-593",
    "prefCode": "24",
    "year": 2025,
    "subject": "math",
    "documentRole": "question",
    "title": "後期選抜 問題用紙",
    "url": "https://www.pref.mie.lg.jp/common/content/001184811.pdf"
  },
  {
    "id": "official-24-594",
    "prefCode": "24",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "後期選抜 解答用紙",
    "url": "https://www.pref.mie.lg.jp/common/content/001184812.pdf"
  },
  {
    "id": "official-24-595",
    "prefCode": "24",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "後期選抜 採点基準",
    "url": "https://www.pref.mie.lg.jp/common/content/001184813.pdf"
  },
  {
    "id": "official-24-596",
    "prefCode": "24",
    "year": 2025,
    "subject": "social",
    "documentRole": "question",
    "title": "後期選抜 問題用紙",
    "url": "https://www.pref.mie.lg.jp/common/content/001184814.pdf"
  },
  {
    "id": "official-24-597",
    "prefCode": "24",
    "year": 2025,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "後期選抜 解答用紙",
    "url": "https://www.pref.mie.lg.jp/common/content/001184815.pdf"
  },
  {
    "id": "official-24-598",
    "prefCode": "24",
    "year": 2025,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "後期選抜 採点基準",
    "url": "https://www.pref.mie.lg.jp/common/content/001184816.pdf"
  },
  {
    "id": "official-24-599",
    "prefCode": "24",
    "year": 2025,
    "subject": "english",
    "documentRole": "question",
    "title": "後期選抜 問題用紙",
    "url": "https://www.pref.mie.lg.jp/common/content/001184817.pdf"
  },
  {
    "id": "official-24-600",
    "prefCode": "24",
    "year": 2025,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "後期選抜 解答用紙",
    "url": "https://www.pref.mie.lg.jp/common/content/001184818.pdf"
  },
  {
    "id": "official-24-601",
    "prefCode": "24",
    "year": 2025,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "後期選抜 採点基準",
    "url": "https://www.pref.mie.lg.jp/common/content/001184819.pdf"
  },
  {
    "id": "official-24-602",
    "prefCode": "24",
    "year": 2025,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "後期選抜 リスニング台本",
    "url": "https://www.pref.mie.lg.jp/common/content/001184820.pdf"
  },
  {
    "id": "official-24-603",
    "prefCode": "24",
    "year": 2025,
    "subject": "science",
    "documentRole": "question",
    "title": "後期選抜 問題用紙",
    "url": "https://www.pref.mie.lg.jp/common/content/001184821.pdf"
  },
  {
    "id": "official-24-604",
    "prefCode": "24",
    "year": 2025,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "後期選抜 解答用紙",
    "url": "https://www.pref.mie.lg.jp/common/content/001184822.pdf"
  },
  {
    "id": "official-24-605",
    "prefCode": "24",
    "year": 2025,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "後期選抜 採点基準",
    "url": "https://www.pref.mie.lg.jp/common/content/001184823.pdf"
  },
  {
    "id": "official-24-606",
    "prefCode": "24",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "question",
    "title": "前期選抜 問題用紙",
    "url": "https://www.pref.mie.lg.jp/common/content/001118673.pdf"
  },
  {
    "id": "official-24-607",
    "prefCode": "24",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "前期選抜 解答用紙",
    "url": "https://www.pref.mie.lg.jp/common/content/001118674.pdf"
  },
  {
    "id": "official-24-608",
    "prefCode": "24",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "前期選抜 採点基準",
    "url": "https://www.pref.mie.lg.jp/common/content/001118675.pdf"
  },
  {
    "id": "official-24-609",
    "prefCode": "24",
    "year": 2024,
    "subject": "math",
    "documentRole": "question",
    "title": "前期選抜 問題用紙",
    "url": "https://www.pref.mie.lg.jp/common/content/001118676.pdf"
  },
  {
    "id": "official-24-610",
    "prefCode": "24",
    "year": 2024,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "前期選抜 解答用紙",
    "url": "https://www.pref.mie.lg.jp/common/content/001118677.pdf"
  },
  {
    "id": "official-24-611",
    "prefCode": "24",
    "year": 2024,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "前期選抜 採点基準",
    "url": "https://www.pref.mie.lg.jp/common/content/001118678.pdf"
  },
  {
    "id": "official-24-612",
    "prefCode": "24",
    "year": 2024,
    "subject": "english",
    "documentRole": "question",
    "title": "前期選抜 問題用紙",
    "url": "https://www.pref.mie.lg.jp/common/content/001118813.pdf"
  },
  {
    "id": "official-24-613",
    "prefCode": "24",
    "year": 2024,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "前期選抜 解答用紙",
    "url": "https://www.pref.mie.lg.jp/common/content/001118680.pdf"
  },
  {
    "id": "official-24-614",
    "prefCode": "24",
    "year": 2024,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "前期選抜 採点基準",
    "url": "https://www.pref.mie.lg.jp/common/content/001118681.pdf"
  },
  {
    "id": "official-24-615",
    "prefCode": "24",
    "year": 2024,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "前期選抜 リスニング台本",
    "url": "https://www.pref.mie.lg.jp/common/content/001118682.pdf"
  },
  {
    "id": "official-24-616",
    "prefCode": "24",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "question",
    "title": "後期選抜 問題用紙",
    "url": "https://www.pref.mie.lg.jp/common/content/001125157.pdf"
  },
  {
    "id": "official-24-617",
    "prefCode": "24",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "後期選抜 解答用紙",
    "url": "https://www.pref.mie.lg.jp/common/content/001125158.pdf"
  },
  {
    "id": "official-24-618",
    "prefCode": "24",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "後期選抜 採点基準",
    "url": "https://www.pref.mie.lg.jp/common/content/001125159.pdf"
  },
  {
    "id": "official-24-619",
    "prefCode": "24",
    "year": 2024,
    "subject": "math",
    "documentRole": "question",
    "title": "後期選抜 問題用紙",
    "url": "https://www.pref.mie.lg.jp/common/content/001125160.pdf"
  },
  {
    "id": "official-24-620",
    "prefCode": "24",
    "year": 2024,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "後期選抜 解答用紙",
    "url": "https://www.pref.mie.lg.jp/common/content/001125161.pdf"
  },
  {
    "id": "official-24-621",
    "prefCode": "24",
    "year": 2024,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "後期選抜 採点基準",
    "url": "https://www.pref.mie.lg.jp/common/content/001125162.pdf"
  },
  {
    "id": "official-24-622",
    "prefCode": "24",
    "year": 2024,
    "subject": "social",
    "documentRole": "question",
    "title": "後期選抜 問題用紙",
    "url": "https://www.pref.mie.lg.jp/common/content/001125163.pdf"
  },
  {
    "id": "official-24-623",
    "prefCode": "24",
    "year": 2024,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "後期選抜 解答用紙",
    "url": "https://www.pref.mie.lg.jp/common/content/001125164.pdf"
  },
  {
    "id": "official-24-624",
    "prefCode": "24",
    "year": 2024,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "後期選抜 採点基準",
    "url": "https://www.pref.mie.lg.jp/common/content/001125165.pdf"
  },
  {
    "id": "official-24-625",
    "prefCode": "24",
    "year": 2024,
    "subject": "english",
    "documentRole": "question",
    "title": "後期選抜 問題用紙",
    "url": "https://www.pref.mie.lg.jp/common/content/001125166.pdf"
  },
  {
    "id": "official-24-626",
    "prefCode": "24",
    "year": 2024,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "後期選抜 解答用紙",
    "url": "https://www.pref.mie.lg.jp/common/content/001125167.pdf"
  },
  {
    "id": "official-24-627",
    "prefCode": "24",
    "year": 2024,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "後期選抜 採点基準",
    "url": "https://www.pref.mie.lg.jp/common/content/001125168.pdf"
  },
  {
    "id": "official-24-628",
    "prefCode": "24",
    "year": 2024,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "後期選抜 リスニング台本",
    "url": "https://www.pref.mie.lg.jp/common/content/001125169.pdf"
  },
  {
    "id": "official-24-629",
    "prefCode": "24",
    "year": 2024,
    "subject": "science",
    "documentRole": "question",
    "title": "後期選抜 問題用紙",
    "url": "https://www.pref.mie.lg.jp/common/content/001125173.pdf"
  },
  {
    "id": "official-24-630",
    "prefCode": "24",
    "year": 2024,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "後期選抜 解答用紙",
    "url": "https://www.pref.mie.lg.jp/common/content/001125174.pdf"
  },
  {
    "id": "official-24-631",
    "prefCode": "24",
    "year": 2024,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "後期選抜 採点基準",
    "url": "https://www.pref.mie.lg.jp/common/content/001125175.pdf"
  },
  {
    "id": "official-25-632",
    "prefCode": "25",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "question",
    "title": "R06_一般選抜学力検査問題（国語）",
    "url": "https://www.pref.shiga.lg.jp/documents/16948/5530395_1.pdf"
  },
  {
    "id": "official-25-633",
    "prefCode": "25",
    "year": 2024,
    "subject": "math",
    "documentRole": "question",
    "title": "R06_一般選抜学力検査問題（数学）",
    "url": "https://www.pref.shiga.lg.jp/documents/16948/5530396_1.pdf"
  },
  {
    "id": "official-25-634",
    "prefCode": "25",
    "year": 2024,
    "subject": "social",
    "documentRole": "question",
    "title": "R06_一般選抜学力検査問題（社会）",
    "url": "https://www.pref.shiga.lg.jp/documents/16948/5530397_1.pdf"
  },
  {
    "id": "official-25-635",
    "prefCode": "25",
    "year": 2024,
    "subject": "science",
    "documentRole": "question",
    "title": "R06_一般選抜学力検査問題（理科）",
    "url": "https://www.pref.shiga.lg.jp/documents/16948/5530398_1.pdf"
  },
  {
    "id": "official-25-636",
    "prefCode": "25",
    "year": 2024,
    "subject": "english",
    "documentRole": "question",
    "title": "R06_一般選抜学力検査問題（英語）",
    "url": "https://www.pref.shiga.lg.jp/documents/16948/5605092.pdf"
  },
  {
    "id": "official-25-637",
    "prefCode": "25",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "R06_一般選抜学力検査正答例（国語）",
    "url": "https://www.pref.shiga.lg.jp/documents/16948/5530400_1.pdf"
  },
  {
    "id": "official-25-638",
    "prefCode": "25",
    "year": 2024,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "R06_一般選抜学力検査正答例（数学）",
    "url": "https://www.pref.shiga.lg.jp/documents/16948/5530401_1.pdf"
  },
  {
    "id": "official-25-639",
    "prefCode": "25",
    "year": 2024,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "R06_一般選抜学力検査正答例（社会）",
    "url": "https://www.pref.shiga.lg.jp/documents/16948/5530402_1.pdf"
  },
  {
    "id": "official-25-640",
    "prefCode": "25",
    "year": 2024,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "R06_一般選抜学力検査正答例（理科）",
    "url": "https://www.pref.shiga.lg.jp/documents/16948/5530403_1.pdf"
  },
  {
    "id": "official-25-641",
    "prefCode": "25",
    "year": 2024,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "R06_一般選抜学力検査正答例（英語）",
    "url": "https://www.pref.shiga.lg.jp/documents/16948/5530404_1.pdf"
  },
  {
    "id": "official-25-642",
    "prefCode": "25",
    "year": 2023,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "R05_一般選抜学力検査＿正答例（国語）",
    "url": "https://www.pref.shiga.lg.jp/documents/16948/5448880_1.pdf"
  },
  {
    "id": "official-25-643",
    "prefCode": "25",
    "year": 2023,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "R05_一般選抜学力検査＿正答例（数学）",
    "url": "https://www.pref.shiga.lg.jp/documents/16948/5448881_1.pdf"
  },
  {
    "id": "official-25-644",
    "prefCode": "25",
    "year": 2023,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "R05_一般選抜学力検査＿正答例（社会）",
    "url": "https://www.pref.shiga.lg.jp/documents/16948/5448882_1.pdf"
  },
  {
    "id": "official-25-645",
    "prefCode": "25",
    "year": 2023,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "R05_一般選抜学力検査＿正答例（理科）",
    "url": "https://www.pref.shiga.lg.jp/documents/16948/5448883_1.pdf"
  },
  {
    "id": "official-25-646",
    "prefCode": "25",
    "year": 2023,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "R05_一般選抜学力検査＿正答例（英語）",
    "url": "https://www.pref.shiga.lg.jp/documents/16948/5448884_1.pdf"
  },
  {
    "id": "official-26-647",
    "prefCode": "26",
    "year": 2023,
    "subject": "japanese",
    "documentRole": "question",
    "title": "前期選抜 国語",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2022/12/%E5%89%8D%E6%9C%9F-%E5%9B%BD%E8%AA%9E.pdf"
  },
  {
    "id": "official-26-648",
    "prefCode": "26",
    "year": 2023,
    "subject": "math",
    "documentRole": "question",
    "title": "前期選抜 数学",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2022/12/%E5%89%8D%E6%9C%9F-%E6%95%B0%E5%AD%A6.pdf"
  },
  {
    "id": "official-26-649",
    "prefCode": "26",
    "year": 2023,
    "subject": "english",
    "documentRole": "question",
    "title": "前期選抜 筆記",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2022/12/%E5%89%8D%E6%9C%9F-%E8%8B%B1%E8%AA%9E.pdf"
  },
  {
    "id": "official-26-650",
    "prefCode": "26",
    "year": 2023,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "前期選抜 リスニング",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2022/12/%E5%89%8D%E6%9C%9F-%E8%8B%B1%E8%AA%9E%EF%BC%88%E3%83%AA%E3%82%B9%E3%83%8B%E3%83%B3%E3%82%B0%EF%BC%89.pdf"
  },
  {
    "id": "official-26-651",
    "prefCode": "26",
    "year": 2023,
    "subject": "japanese",
    "documentRole": "question",
    "title": "中期選抜 国語",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2022/12/%E4%B8%AD%E6%9C%9F-%E5%9B%BD%E8%AA%9E.pdf"
  },
  {
    "id": "official-26-652",
    "prefCode": "26",
    "year": 2023,
    "subject": "social",
    "documentRole": "question",
    "title": "中期選抜 社会",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2022/12/%E4%B8%AD%E6%9C%9F-%E7%A4%BE%E4%BC%9A.pdf"
  },
  {
    "id": "official-26-653",
    "prefCode": "26",
    "year": 2023,
    "subject": "math",
    "documentRole": "question",
    "title": "中期選抜 数学",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2022/12/%E4%B8%AD%E6%9C%9F-%E6%95%B0%E5%AD%A6.pdf"
  },
  {
    "id": "official-26-654",
    "prefCode": "26",
    "year": 2023,
    "subject": "science",
    "documentRole": "question",
    "title": "中期選抜 理科",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2022/12/%E4%B8%AD%E6%9C%9F-%E7%90%86%E7%A7%91.pdf"
  },
  {
    "id": "official-26-655",
    "prefCode": "26",
    "year": 2023,
    "subject": "english",
    "documentRole": "question",
    "title": "中期選抜 筆記",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2022/12/%E4%B8%AD%E6%9C%9F-%E8%8B%B1%E8%AA%9E.pdf"
  },
  {
    "id": "official-26-656",
    "prefCode": "26",
    "year": 2023,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "中期選抜 リスニング",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2022/12/%E4%B8%AD%E6%9C%9F-%E8%8B%B1%E8%AA%9E%EF%BC%88%E3%83%AA%E3%82%B9%E3%83%8B%E3%83%B3%E3%82%B0%EF%BC%89.pdf"
  },
  {
    "id": "official-26-657",
    "prefCode": "26",
    "year": 2023,
    "subject": "japanese",
    "documentRole": "question",
    "title": "前期選抜 国語",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2022/12/%E5%89%8D%E6%9C%9F%E3%80%80%E5%9B%BD%E8%AA%9E.pdf"
  },
  {
    "id": "official-26-658",
    "prefCode": "26",
    "year": 2023,
    "subject": "math",
    "documentRole": "question",
    "title": "前期選抜 数学",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2022/12/%E5%89%8D%E6%9C%9F%E3%80%80%E6%95%B0%E5%AD%A6.pdf"
  },
  {
    "id": "official-26-659",
    "prefCode": "26",
    "year": 2023,
    "subject": "english",
    "documentRole": "question",
    "title": "前期選抜 筆記",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2022/12/%E5%89%8D%E6%9C%9F%E3%80%80%E8%8B%B1%E8%AA%9E%EF%BC%88%E7%AD%86%E8%A8%98%EF%BC%89.pdf"
  },
  {
    "id": "official-26-660",
    "prefCode": "26",
    "year": 2023,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "前期選抜 リスニング",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2022/12/%E5%89%8D%E6%9C%9F%E3%80%80%E8%8B%B1%E8%AA%9E%EF%BC%88%E3%83%AA%E3%82%B9%E3%83%8B%E3%83%B3%E3%82%B0%EF%BC%89.pdf"
  },
  {
    "id": "official-26-661",
    "prefCode": "26",
    "year": 2023,
    "subject": "japanese",
    "documentRole": "question",
    "title": "中期選抜 国語",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2022/12/%E4%B8%AD%E6%9C%9F%E3%80%80%E5%9B%BD%E8%AA%9E.pdf"
  },
  {
    "id": "official-26-662",
    "prefCode": "26",
    "year": 2023,
    "subject": "social",
    "documentRole": "question",
    "title": "中期選抜 社会",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2022/12/%E4%B8%AD%E6%9C%9F%E3%80%80%E7%A4%BE%E4%BC%9A.pdf"
  },
  {
    "id": "official-26-663",
    "prefCode": "26",
    "year": 2023,
    "subject": "math",
    "documentRole": "question",
    "title": "中期選抜 数学",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2022/12/%E4%B8%AD%E6%9C%9F%E3%80%80%E6%95%B0%E5%AD%A6.pdf"
  },
  {
    "id": "official-26-664",
    "prefCode": "26",
    "year": 2023,
    "subject": "science",
    "documentRole": "question",
    "title": "中期選抜 理科",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2022/12/%E4%B8%AD%E6%9C%9F%E3%80%80%E7%90%86%E7%A7%91.pdf"
  },
  {
    "id": "official-26-665",
    "prefCode": "26",
    "year": 2023,
    "subject": "english",
    "documentRole": "question",
    "title": "中期選抜 筆記",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2022/12/%E4%B8%AD%E6%9C%9F%E3%80%80%E8%8B%B1%E8%AA%9E%EF%BC%88%E7%AD%86%E8%A8%98%EF%BC%89.pdf"
  },
  {
    "id": "official-26-666",
    "prefCode": "26",
    "year": 2023,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "中期選抜 リスニング",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2022/12/%E4%B8%AD%E6%9C%9F%E3%80%80%E8%8B%B1%E8%AA%9E%EF%BC%88%E3%83%AA%E3%82%B9%E3%83%8B%E3%83%B3%E3%82%B0%EF%BC%89.pdf"
  },
  {
    "id": "official-26-667",
    "prefCode": "26",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "question",
    "title": "前期選抜 国語",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2024/04/%E4%BB%A4%E5%92%8C6%E5%B9%B4%E5%BA%A6-%E5%89%8D%E6%9C%9F-%E5%9B%BD%E8%AA%9E.pdf"
  },
  {
    "id": "official-26-668",
    "prefCode": "26",
    "year": 2024,
    "subject": "math",
    "documentRole": "question",
    "title": "前期選抜 数学",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2024/04/%E4%BB%A4%E5%92%8C6%E5%B9%B4%E5%BA%A6-%E5%89%8D%E6%9C%9F-%E6%95%B0%E5%AD%A6.pdf"
  },
  {
    "id": "official-26-669",
    "prefCode": "26",
    "year": 2024,
    "subject": "english",
    "documentRole": "question",
    "title": "前期選抜 筆記",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2024/04/%E4%BB%A4%E5%92%8C6%E5%B9%B4%E5%BA%A6-%E5%89%8D%E6%9C%9F-%E8%8B%B1%E8%AA%9E.pdf"
  },
  {
    "id": "official-26-670",
    "prefCode": "26",
    "year": 2024,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "前期選抜 リスニング",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2024/04/%E4%BB%A4%E5%92%8C6%E5%B9%B4%E5%BA%A6-%E5%89%8D%E6%9C%9F-%E8%8B%B1%E8%AA%9E%E3%83%AA%E3%82%B9%E3%83%8B%E3%83%B3%E3%82%B0.pdf"
  },
  {
    "id": "official-26-671",
    "prefCode": "26",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "question",
    "title": "中期選抜 国語",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2024/04/%E4%BB%A4%E5%92%8C6%E5%B9%B4%E5%BA%A6-%E4%B8%AD%E6%9C%9F-%E5%9B%BD%E8%AA%9E.pdf"
  },
  {
    "id": "official-26-672",
    "prefCode": "26",
    "year": 2024,
    "subject": "social",
    "documentRole": "question",
    "title": "中期選抜 社会",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2024/04/%E4%BB%A4%E5%92%8C6%E5%B9%B4%E5%BA%A6-%E4%B8%AD%E6%9C%9F-%E7%A4%BE%E4%BC%9A.pdf"
  },
  {
    "id": "official-26-673",
    "prefCode": "26",
    "year": 2024,
    "subject": "math",
    "documentRole": "question",
    "title": "中期選抜 数学",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2024/04/%E4%BB%A4%E5%92%8C6%E5%B9%B4%E5%BA%A6-%E4%B8%AD%E6%9C%9F-%E6%95%B0%E5%AD%A6.pdf"
  },
  {
    "id": "official-26-674",
    "prefCode": "26",
    "year": 2024,
    "subject": "science",
    "documentRole": "question",
    "title": "中期選抜 理科",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2024/04/%E4%BB%A4%E5%92%8C6%E5%B9%B4%E5%BA%A6-%E4%B8%AD%E6%9C%9F-%E7%90%86%E7%A7%91.pdf"
  },
  {
    "id": "official-26-675",
    "prefCode": "26",
    "year": 2024,
    "subject": "english",
    "documentRole": "question",
    "title": "中期選抜 筆記",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2024/04/%E4%BB%A4%E5%92%8C6%E5%B9%B4%E5%BA%A6-%E4%B8%AD%E6%9C%9F-%E8%8B%B1%E8%AA%9E.pdf"
  },
  {
    "id": "official-26-676",
    "prefCode": "26",
    "year": 2024,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "中期選抜 リスニング",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2024/04/%E4%BB%A4%E5%92%8C6%E5%B9%B4%E5%BA%A6-%E4%B8%AD%E6%9C%9F-%E8%8B%B1%E8%AA%9E%E3%83%AA%E3%82%B9%E3%83%8B%E3%83%B3%E3%82%B0.pdf"
  },
  {
    "id": "official-26-677",
    "prefCode": "26",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "question",
    "title": "前期選抜 国語",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2024/03/%E4%BB%A4%E5%92%8C5%E5%B9%B4%E5%BA%A6-%E5%89%8D%E6%9C%9F-%E5%9B%BD%E8%AA%9E.pdf"
  },
  {
    "id": "official-26-678",
    "prefCode": "26",
    "year": 2024,
    "subject": "math",
    "documentRole": "question",
    "title": "前期選抜 数学",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2023/06/%E4%BB%A4%E5%92%8C5%E5%B9%B4%E5%BA%A6-%E5%89%8D%E6%9C%9F-%E6%95%B0%E5%AD%A6.pdf"
  },
  {
    "id": "official-26-679",
    "prefCode": "26",
    "year": 2024,
    "subject": "english",
    "documentRole": "question",
    "title": "前期選抜 筆記",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2023/06/%E4%BB%A4%E5%92%8C5%E5%B9%B4%E5%BA%A6-%E5%89%8D%E6%9C%9F-%E8%8B%B1%E8%AA%9E.pdf"
  },
  {
    "id": "official-26-680",
    "prefCode": "26",
    "year": 2024,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "前期選抜 リスニング",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2023/06/%E4%BB%A4%E5%92%8C5%E5%B9%B4%E5%BA%A6-%E5%89%8D%E6%9C%9F-%E8%8B%B1%E8%AA%9E%E3%83%AA%E3%82%B9%E3%83%8B%E3%83%B3%E3%82%B0.pdf"
  },
  {
    "id": "official-26-681",
    "prefCode": "26",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "question",
    "title": "中期選抜 国語",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2024/03/%E4%BB%A4%E5%92%8C5%E5%B9%B4%E5%BA%A6-%E4%B8%AD%E6%9C%9F-%E5%9B%BD%E8%AA%9E.pdf"
  },
  {
    "id": "official-26-682",
    "prefCode": "26",
    "year": 2024,
    "subject": "social",
    "documentRole": "question",
    "title": "中期選抜 社会",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2023/06/%E4%BB%A4%E5%92%8C5%E5%B9%B4%E5%BA%A6-%E4%B8%AD%E6%9C%9F-%E7%A4%BE%E4%BC%9A.pdf"
  },
  {
    "id": "official-26-683",
    "prefCode": "26",
    "year": 2024,
    "subject": "math",
    "documentRole": "question",
    "title": "中期選抜 数学",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2023/06/%E4%BB%A4%E5%92%8C5%E5%B9%B4%E5%BA%A6-%E4%B8%AD%E6%9C%9F-%E6%95%B0%E5%AD%A6.pdf"
  },
  {
    "id": "official-26-684",
    "prefCode": "26",
    "year": 2024,
    "subject": "science",
    "documentRole": "question",
    "title": "中期選抜 理科",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2023/06/%E4%BB%A4%E5%92%8C5%E5%B9%B4%E5%BA%A6-%E4%B8%AD%E6%9C%9F-%E7%90%86%E7%A7%91.pdf"
  },
  {
    "id": "official-26-685",
    "prefCode": "26",
    "year": 2024,
    "subject": "english",
    "documentRole": "question",
    "title": "中期選抜 筆記",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2023/06/%E4%BB%A4%E5%92%8C5%E5%B9%B4%E5%BA%A6-%E4%B8%AD%E6%9C%9F-%E8%8B%B1%E8%AA%9E.pdf"
  },
  {
    "id": "official-26-686",
    "prefCode": "26",
    "year": 2023,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "中期選抜 リスニング",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2023/06/%E4%BB%A4%E5%92%8C5%E5%B9%B4%E5%BA%A6-%E4%B8%AD%E6%9C%9F-%E8%8B%B1%E8%AA%9E%E3%83%AA%E3%82%B9%E3%83%8B%E3%83%B3%E3%82%B0.pdf"
  },
  {
    "id": "official-26-687",
    "prefCode": "26",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "question",
    "title": "前期選抜 国語",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2024/03/%E4%BB%A4%E5%92%8C4%E5%B9%B4%E5%BA%A6-%E5%89%8D%E6%9C%9F-%E5%9B%BD%E8%AA%9E.pdf"
  },
  {
    "id": "official-26-688",
    "prefCode": "26",
    "year": 2023,
    "subject": "math",
    "documentRole": "question",
    "title": "前期選抜 数学",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2022/12/R4%E9%81%B8%E6%8A%9C%E5%89%8D%E6%9C%9F%E6%95%B0%E5%AD%A6.pdf"
  },
  {
    "id": "official-26-689",
    "prefCode": "26",
    "year": 2023,
    "subject": "english",
    "documentRole": "question",
    "title": "前期選抜 筆記",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2022/12/R4%E9%81%B8%E6%8A%9C%E5%89%8D%E6%9C%9F%E8%8B%B1%E8%AA%9E%E7%AD%86%E8%A8%98.pdf"
  },
  {
    "id": "official-26-690",
    "prefCode": "26",
    "year": 2023,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "前期選抜 リスニング",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2023/01/03-2%E3%80%80%E4%BB%A4%E5%92%8C%EF%BC%94%E5%B9%B4%E5%BA%A6%E3%80%80%E5%89%8D%E6%9C%9F%E3%80%80%E8%8B%B1%E8%AA%9E%E3%83%AA%E3%82%B9%E3%83%8B%E3%83%B3%E3%82%B0-1.pdf"
  },
  {
    "id": "official-26-691",
    "prefCode": "26",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "question",
    "title": "中期選抜 国語",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2024/03/%E4%BB%A4%E5%92%8C4%E5%B9%B4%E5%BA%A6-%E4%B8%AD%E6%9C%9F-%E5%9B%BD%E8%AA%9E.pdf"
  },
  {
    "id": "official-26-692",
    "prefCode": "26",
    "year": 2023,
    "subject": "social",
    "documentRole": "question",
    "title": "中期選抜 社会",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2023/01/02-%E4%BB%A4%E5%92%8C%EF%BC%94%E5%B9%B4%E5%BA%A6%E3%80%80%E4%B8%AD%E6%9C%9F%E3%80%80%E7%A4%BE%E4%BC%9A.pdf"
  },
  {
    "id": "official-26-693",
    "prefCode": "26",
    "year": 2023,
    "subject": "math",
    "documentRole": "question",
    "title": "中期選抜 数学",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2023/01/03-%E4%BB%A4%E5%92%8C%EF%BC%94%E5%B9%B4%E5%BA%A6%E3%80%80%E4%B8%AD%E6%9C%9F%E3%80%80%E6%95%B0%E5%AD%A6.pdf"
  },
  {
    "id": "official-26-694",
    "prefCode": "26",
    "year": 2023,
    "subject": "science",
    "documentRole": "question",
    "title": "中期選抜 理科",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2023/01/04-%E4%BB%A4%E5%92%8C%EF%BC%94%E5%B9%B4%E5%BA%A6%E3%80%80%E4%B8%AD%E6%9C%9F%E3%80%80%E7%90%86%E7%A7%91.pdf"
  },
  {
    "id": "official-26-695",
    "prefCode": "26",
    "year": 2023,
    "subject": "english",
    "documentRole": "question",
    "title": "中期選抜 筆記",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2023/01/05-%E4%BB%A4%E5%92%8C%EF%BC%94%E5%B9%B4%E5%BA%A6%E3%80%80%E4%B8%AD%E6%9C%9F%E3%80%80%E8%8B%B1%E8%AA%9E%E7%AD%86%E8%A8%98.pdf"
  },
  {
    "id": "official-26-696",
    "prefCode": "26",
    "year": 2023,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "中期選抜 リスニング",
    "url": "https://www.kyoto-be.ne.jp/koukyou/cms/wp-content/uploads/2023/01/05-2-%E4%BB%A4%E5%92%8C%EF%BC%94%E5%B9%B4%E5%BA%A6%E3%80%80%E4%B8%AD%E6%9C%9F%E3%80%80%E8%8B%B1%E8%AA%9E%E3%83%AA%E3%82%B9%E3%83%8B%E3%83%B3%E3%82%B0.pdf"
  },
  {
    "id": "official-27-697",
    "prefCode": "27",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "question",
    "title": "[問題]国語〔A問題〕",
    "url": "https://www.pref.osaka.lg.jp/documents/129362/r08ippan-101kokugo-a-mondai.pdf"
  },
  {
    "id": "official-27-698",
    "prefCode": "27",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "[採点資料]国語〔A問題〕",
    "url": "https://www.pref.osaka.lg.jp/documents/129362/r08ippan-101kokugo-a-saishi.pdf"
  },
  {
    "id": "official-27-699",
    "prefCode": "27",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "question",
    "title": "[問題]国語〔B問題〕",
    "url": "https://www.pref.osaka.lg.jp/documents/129362/r08ippan-102kokugo-b-mondai.pdf"
  },
  {
    "id": "official-27-700",
    "prefCode": "27",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "[採点資料]国語〔B問題〕",
    "url": "https://www.pref.osaka.lg.jp/documents/129362/r08ippan-102kokugo-b-saishi.pdf"
  },
  {
    "id": "official-27-701",
    "prefCode": "27",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "question",
    "title": "[問題]国語〔C問題〕",
    "url": "https://www.pref.osaka.lg.jp/documents/129362/r08ippan-103kokugo-c-mondai.pdf"
  },
  {
    "id": "official-27-702",
    "prefCode": "27",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "[採点資料]国語〔C問題〕",
    "url": "https://www.pref.osaka.lg.jp/documents/129362/r08ippan-103kokugo-c-saishi.pdf"
  },
  {
    "id": "official-27-703",
    "prefCode": "27",
    "year": 2026,
    "subject": "math",
    "documentRole": "question",
    "title": "[問題]数学〔A問題〕",
    "url": "https://www.pref.osaka.lg.jp/documents/129362/r08ippan-104suugaku-a-mondai.pdf"
  },
  {
    "id": "official-27-704",
    "prefCode": "27",
    "year": 2026,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "[採点資料]数学〔A問題〕",
    "url": "https://www.pref.osaka.lg.jp/documents/129362/r08ippan-104suugaku-a-saishi.pdf"
  },
  {
    "id": "official-27-705",
    "prefCode": "27",
    "year": 2026,
    "subject": "math",
    "documentRole": "question",
    "title": "[問題]数学〔B問題〕",
    "url": "https://www.pref.osaka.lg.jp/documents/129362/r08ippan-105suugaku-b-mondai.pdf"
  },
  {
    "id": "official-27-706",
    "prefCode": "27",
    "year": 2026,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "[採点資料]数学〔B問題〕",
    "url": "https://www.pref.osaka.lg.jp/documents/129362/r08ippan-105suugaku-b-saishi.pdf"
  },
  {
    "id": "official-27-707",
    "prefCode": "27",
    "year": 2026,
    "subject": "math",
    "documentRole": "question",
    "title": "[問題]数学〔C問題〕",
    "url": "https://www.pref.osaka.lg.jp/documents/129362/r08ippan-106suugaku-c-mondai.pdf"
  },
  {
    "id": "official-27-708",
    "prefCode": "27",
    "year": 2026,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "[採点資料] 数学〔C問題〕",
    "url": "https://www.pref.osaka.lg.jp/documents/129362/r08ippan-106suugaku-c-saishi.pdf"
  },
  {
    "id": "official-27-709",
    "prefCode": "27",
    "year": 2026,
    "subject": "english",
    "documentRole": "question",
    "title": "[問題]英語〔A問題〕",
    "url": "https://www.pref.osaka.lg.jp/documents/129362/r08ippan-107eigo-a-mondai.pdf"
  },
  {
    "id": "official-27-710",
    "prefCode": "27",
    "year": 2026,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "[採点資料]英語〔A問題〕",
    "url": "https://www.pref.osaka.lg.jp/documents/129362/r08ippan-107eigo-a-saishi.pdf"
  },
  {
    "id": "official-27-711",
    "prefCode": "27",
    "year": 2026,
    "subject": "english",
    "documentRole": "question",
    "title": "問題]英語〔B問題〕",
    "url": "https://www.pref.osaka.lg.jp/documents/129362/r08ippan-108eigo-b-mondai.pdf"
  },
  {
    "id": "official-27-712",
    "prefCode": "27",
    "year": 2026,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "[採点資料]英語〔B問題〕",
    "url": "https://www.pref.osaka.lg.jp/documents/129362/r08ippan-108eigo-b-saishi.pdf"
  },
  {
    "id": "official-27-713",
    "prefCode": "27",
    "year": 2026,
    "subject": "english",
    "documentRole": "question",
    "title": "[問題]英語〔C問題〕",
    "url": "https://www.pref.osaka.lg.jp/documents/129362/r08ippan-109eigo-c-mondai.pdf"
  },
  {
    "id": "official-27-714",
    "prefCode": "27",
    "year": 2026,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "[採点資料] 英語〔C問題〕",
    "url": "https://www.pref.osaka.lg.jp/documents/129362/r08ippan-109eigo-c-saishi.pdf"
  },
  {
    "id": "official-27-715",
    "prefCode": "27",
    "year": 2026,
    "subject": "english",
    "documentRole": "question",
    "title": "[問題]英語リスニング〔A・B問題〕",
    "url": "https://www.pref.osaka.lg.jp/documents/129362/r08ippan-110eigo-risuab-mondai.pdf"
  },
  {
    "id": "official-27-716",
    "prefCode": "27",
    "year": 2026,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "[採点資料・スクリプト]",
    "url": "https://www.pref.osaka.lg.jp/documents/129362/r08ippan-110eigo-risuab-saishi.pdf"
  },
  {
    "id": "official-27-717",
    "prefCode": "27",
    "year": 2026,
    "subject": "english",
    "documentRole": "question",
    "title": "[問題]英語リスニング〔C問題〕",
    "url": "https://www.pref.osaka.lg.jp/documents/129362/r08ippan-110eigo-risuc-mondai.pdf"
  },
  {
    "id": "official-27-718",
    "prefCode": "27",
    "year": 2026,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "[採点資料・スクリプト]",
    "url": "https://www.pref.osaka.lg.jp/documents/129362/r08ippan-110eigo-risuc-saishi-sukuriputo.pdf"
  },
  {
    "id": "official-27-719",
    "prefCode": "27",
    "year": 2026,
    "subject": "science",
    "documentRole": "question",
    "title": "[問題]理科",
    "url": "https://www.pref.osaka.lg.jp/documents/129362/r08ippan-111rika-mondai.pdf"
  },
  {
    "id": "official-27-720",
    "prefCode": "27",
    "year": 2026,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "[採点資料]理科",
    "url": "https://www.pref.osaka.lg.jp/documents/129362/r08ippan-111rika-saishi.pdf"
  },
  {
    "id": "official-27-721",
    "prefCode": "27",
    "year": 2026,
    "subject": "social",
    "documentRole": "question",
    "title": "[問題]社会",
    "url": "https://www.pref.osaka.lg.jp/documents/129362/r08ippan-112syakai-mondai.pdf"
  },
  {
    "id": "official-27-722",
    "prefCode": "27",
    "year": 2026,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "[採点資料]社会",
    "url": "https://www.pref.osaka.lg.jp/documents/129362/r08ippan-112syakai-saishi.pdf"
  },
  {
    "id": "official-27-723",
    "prefCode": "27",
    "year": 2026,
    "subject": "essay",
    "documentRole": "question",
    "title": "[問題]小論文",
    "url": "https://www.pref.osaka.lg.jp/documents/129362/r08ippan-113shouronbun-mondai.pdf"
  },
  {
    "id": "official-27-724",
    "prefCode": "27",
    "year": 2026,
    "subject": "essay",
    "documentRole": "answer_key",
    "title": "[採点資料]小論文",
    "url": "https://www.pref.osaka.lg.jp/documents/129362/r08ippan-113shouronbun-saishi.pdf"
  },
  {
    "id": "official-29-725",
    "prefCode": "29",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "question",
    "title": "問題&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/23418/r8_kokugo_mondai.pdf"
  },
  {
    "id": "official-29-726",
    "prefCode": "29",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "解答用紙&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/23418/r8_kokugo_kaitouyoushi.pdf"
  },
  {
    "id": "official-29-727",
    "prefCode": "29",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "正答表&lt;A4用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/23418/r8_kokugo_seitou.pdf"
  },
  {
    "id": "official-29-728",
    "prefCode": "29",
    "year": 2026,
    "subject": "math",
    "documentRole": "question",
    "title": "問題&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/23418/r8_syakai_mondai_mask.pdf"
  },
  {
    "id": "official-29-729",
    "prefCode": "29",
    "year": 2026,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "解答用紙&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/23418/r8_syakai_kaitouyoushi.pdf"
  },
  {
    "id": "official-29-730",
    "prefCode": "29",
    "year": 2026,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "正答表&lt;A4用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/23418/r8_syakai_seitou.pdf"
  },
  {
    "id": "official-29-731",
    "prefCode": "29",
    "year": 2026,
    "subject": "math",
    "documentRole": "question",
    "title": "問題&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/23418/r8_sugaku_mondai_mask.pdf"
  },
  {
    "id": "official-29-732",
    "prefCode": "29",
    "year": 2026,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "解答用紙&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/23418/r8_sugaku_kaitouyoushi.pdf"
  },
  {
    "id": "official-29-733",
    "prefCode": "29",
    "year": 2026,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "正答表&lt;A4用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/23418/r8_sugaku_seitou.pdf"
  },
  {
    "id": "official-29-734",
    "prefCode": "29",
    "year": 2026,
    "subject": "math",
    "documentRole": "question",
    "title": "問題&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/23418/r8_rika_mondai_mask.pdf"
  },
  {
    "id": "official-29-735",
    "prefCode": "29",
    "year": 2026,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "解答用紙&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/23418/r8_rika_kaitouyoushi.pdf"
  },
  {
    "id": "official-29-736",
    "prefCode": "29",
    "year": 2026,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "正答表&lt;A4用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/23418/r8_rika_seitou.pdf"
  },
  {
    "id": "official-29-737",
    "prefCode": "29",
    "year": 2026,
    "subject": "english",
    "documentRole": "question",
    "title": "問題&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/23418/r8_eigo_mondai.pdf"
  },
  {
    "id": "official-29-738",
    "prefCode": "29",
    "year": 2026,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "解答用紙&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/23418/r8_eigo_kaitouyoushi.pdf"
  },
  {
    "id": "official-29-739",
    "prefCode": "29",
    "year": 2026,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "正答表&lt;A4用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/23418/r8_eigo_seitou.pdf"
  },
  {
    "id": "official-29-740",
    "prefCode": "29",
    "year": 2026,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "放送台本&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/23418/r8_eigo_daihon.pdf"
  },
  {
    "id": "official-29-741",
    "prefCode": "29",
    "year": 2026,
    "subject": "essay",
    "documentRole": "question",
    "title": "問題&lt;A4用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/23418/r8_kikoku_sakubun_mondai.pdf"
  },
  {
    "id": "official-29-742",
    "prefCode": "29",
    "year": 2026,
    "subject": "essay",
    "documentRole": "answer_sheet",
    "title": "解答用紙&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/23418/r8_kikoku_sakubun_kaitouyoushi.pdf"
  },
  {
    "id": "official-29-743",
    "prefCode": "29",
    "year": 2026,
    "subject": "math",
    "documentRole": "question",
    "title": "問題&lt;A4用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/23418/r8_seijin_sakubun_mondai_mask.pdf"
  },
  {
    "id": "official-29-744",
    "prefCode": "29",
    "year": 2026,
    "subject": "essay",
    "documentRole": "answer_sheet",
    "title": "解答用紙&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/23418/r8_seijin_sakubun_kaitouyoushi.pdf"
  },
  {
    "id": "official-29-745",
    "prefCode": "29",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "question",
    "title": "問題&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5983/r7_ippan_kokugo_mondai_mask.pdf"
  },
  {
    "id": "official-29-746",
    "prefCode": "29",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "解答用紙&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5983/r7_ipan_japanese_kaitou.pdf"
  },
  {
    "id": "official-29-747",
    "prefCode": "29",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "正答表&lt;A4用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5983/r7_ipan_japanese_seitou.pdf"
  },
  {
    "id": "official-29-748",
    "prefCode": "29",
    "year": 2025,
    "subject": "social",
    "documentRole": "question",
    "title": "問題&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5983/r7_ipan_syakai_mon.pdf"
  },
  {
    "id": "official-29-749",
    "prefCode": "29",
    "year": 2025,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "解答用紙&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5983/r7_ipan_syakai_kaitoupdf.pdf"
  },
  {
    "id": "official-29-750",
    "prefCode": "29",
    "year": 2025,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "正答表&lt;A4用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5983/r7_ipan_syakai_seitou.pdf"
  },
  {
    "id": "official-29-751",
    "prefCode": "29",
    "year": 2025,
    "subject": "math",
    "documentRole": "question",
    "title": "問題&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5983/r7_ipan_math_mon.pdf"
  },
  {
    "id": "official-29-752",
    "prefCode": "29",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "解答用紙&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5983/r7_ipan_math_kaitoupdf.pdf"
  },
  {
    "id": "official-29-753",
    "prefCode": "29",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "正答表&lt;A4用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5983/r7_ipan_math_seitou.pdf"
  },
  {
    "id": "official-29-754",
    "prefCode": "29",
    "year": 2025,
    "subject": "science",
    "documentRole": "question",
    "title": "問題&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5983/r7_ipan_rika_mon.pdf"
  },
  {
    "id": "official-29-755",
    "prefCode": "29",
    "year": 2025,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "解答用紙&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5983/r7_ipan_rika_kaitoupdf.pdf"
  },
  {
    "id": "official-29-756",
    "prefCode": "29",
    "year": 2025,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "正答表&lt;A4用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5983/r7_ipan_rika_seitou.pdf"
  },
  {
    "id": "official-29-757",
    "prefCode": "29",
    "year": 2025,
    "subject": "math",
    "documentRole": "question",
    "title": "問題&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5983/r7_ipan_english_mon_mask.pdf"
  },
  {
    "id": "official-29-758",
    "prefCode": "29",
    "year": 2025,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "解答用紙&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5983/r7_ipan_english_kaitou.pdf"
  },
  {
    "id": "official-29-759",
    "prefCode": "29",
    "year": 2025,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "正答表&lt;A4用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5983/r7_ipan_english_seitou.pdf"
  },
  {
    "id": "official-29-760",
    "prefCode": "29",
    "year": 2025,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "放送台本&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5983/r7_ipan_english_daihon.pdf"
  },
  {
    "id": "official-29-761",
    "prefCode": "29",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "question",
    "title": "問題&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5983/r7_tokusyoku_kokugo_mondai_mask.pdf"
  },
  {
    "id": "official-29-762",
    "prefCode": "29",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "解答用紙&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5983/r7_toku_japanese_kaitou.pdf"
  },
  {
    "id": "official-29-763",
    "prefCode": "29",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "正答表&lt;A4用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5983/r7_toku_japanese_seitou.pdf"
  },
  {
    "id": "official-29-764",
    "prefCode": "29",
    "year": 2025,
    "subject": "math",
    "documentRole": "question",
    "title": "問題&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5983/r7_toku_math_mon.pdf"
  },
  {
    "id": "official-29-765",
    "prefCode": "29",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "解答用紙&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5983/r7_toku_math_kaitou.pdf"
  },
  {
    "id": "official-29-766",
    "prefCode": "29",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "正答表&lt;A4用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5983/r7_toku_math_seitou.pdf"
  },
  {
    "id": "official-29-767",
    "prefCode": "29",
    "year": 2025,
    "subject": "english",
    "documentRole": "question",
    "title": "問題&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5983/r7_toku_english_mon--.pdf"
  },
  {
    "id": "official-29-768",
    "prefCode": "29",
    "year": 2025,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "解答用紙&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5983/r7_toku_english_kaitou.pdf"
  },
  {
    "id": "official-29-769",
    "prefCode": "29",
    "year": 2025,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "正答表&lt;A4用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5983/r7_toku_english_seitou.pdf"
  },
  {
    "id": "official-29-770",
    "prefCode": "29",
    "year": 2025,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "放送台本&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5983/r7_toku_english_daihon.pdf"
  },
  {
    "id": "official-29-771",
    "prefCode": "29",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "question",
    "title": "問題&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5987/1_r6_kokugo_ipan_mondai_20250415_masking_1.pdf"
  },
  {
    "id": "official-29-772",
    "prefCode": "29",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "解答用紙&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5987/1_r6_kokugo_ipan_kaitou.pdf"
  },
  {
    "id": "official-29-773",
    "prefCode": "29",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "正答表&lt;A4用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5987/1_r6_kokugo_ipan_seitou.pdf"
  },
  {
    "id": "official-29-774",
    "prefCode": "29",
    "year": 2024,
    "subject": "social",
    "documentRole": "question",
    "title": "問題&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5987/1_r6_syakai_mondai.pdf"
  },
  {
    "id": "official-29-775",
    "prefCode": "29",
    "year": 2024,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "解答用紙&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5987/1_r6_syakai_kaitou.pdf"
  },
  {
    "id": "official-29-776",
    "prefCode": "29",
    "year": 2024,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "正答表&lt;A4用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5987/1_r6_syakai_ipan_seitou.pdf"
  },
  {
    "id": "official-29-777",
    "prefCode": "29",
    "year": 2024,
    "subject": "math",
    "documentRole": "question",
    "title": "問題&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5987/1_r6_sugaku_ipan_mondai.pdf"
  },
  {
    "id": "official-29-778",
    "prefCode": "29",
    "year": 2024,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "解答用紙&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5987/1_r6_sugaku_ipan_kaitou.pdf"
  },
  {
    "id": "official-29-779",
    "prefCode": "29",
    "year": 2024,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "正答表&lt;A4用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5987/1_r6_sugaku_ipan_seitou.pdf"
  },
  {
    "id": "official-29-780",
    "prefCode": "29",
    "year": 2024,
    "subject": "science",
    "documentRole": "question",
    "title": "問題&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5987/1_r6_rika_mondai.pdf"
  },
  {
    "id": "official-29-781",
    "prefCode": "29",
    "year": 2024,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "解答用紙&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5987/1_r6_rika_kaitou.pdf"
  },
  {
    "id": "official-29-782",
    "prefCode": "29",
    "year": 2024,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "正答表&lt;A4用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5987/1_r6_rika_ipan_seitou.pdf"
  },
  {
    "id": "official-29-783",
    "prefCode": "29",
    "year": 2024,
    "subject": "english",
    "documentRole": "question",
    "title": "問題&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5987/r6_ipan_english_monda1010i.pdf"
  },
  {
    "id": "official-29-784",
    "prefCode": "29",
    "year": 2024,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "解答用紙&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5987/1_r6_eigo_ipan_kaitou.pdf"
  },
  {
    "id": "official-29-785",
    "prefCode": "29",
    "year": 2024,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "正答表&lt;A4用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5987/1_r6_eigo_ipan_seitou.pdf"
  },
  {
    "id": "official-29-786",
    "prefCode": "29",
    "year": 2024,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "放送台本&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5987/1_r6_eigo_ipan_daihon.pdf"
  },
  {
    "id": "official-29-787",
    "prefCode": "29",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "question",
    "title": "問題&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5987/r6_kokugo_toku_mondai_mask2.pdf"
  },
  {
    "id": "official-29-788",
    "prefCode": "29",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "解答用紙&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5987/2_r6_kokugo_toku_kaitou.pdf"
  },
  {
    "id": "official-29-789",
    "prefCode": "29",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "正答表&lt;A4用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5987/2_r6_kokugo_toku_seitou.pdf"
  },
  {
    "id": "official-29-790",
    "prefCode": "29",
    "year": 2024,
    "subject": "math",
    "documentRole": "question",
    "title": "問題&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5987/2_r6_sugaku_toku_mondai.pdf"
  },
  {
    "id": "official-29-791",
    "prefCode": "29",
    "year": 2024,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "解答用紙&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5987/2_r6_sugaku_toku_kaitou.pdf"
  },
  {
    "id": "official-29-792",
    "prefCode": "29",
    "year": 2024,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "正答表&lt;A4用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5987/2_r6_sugaku_toku_seitou.pdf"
  },
  {
    "id": "official-29-793",
    "prefCode": "29",
    "year": 2024,
    "subject": "english",
    "documentRole": "question",
    "title": "問題&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5987/2_r6_eigo_toku_mondai-.pdf"
  },
  {
    "id": "official-29-794",
    "prefCode": "29",
    "year": 2024,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "解答用紙&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5987/2_r6_eigo_toku_kaitou.pdf"
  },
  {
    "id": "official-29-795",
    "prefCode": "29",
    "year": 2024,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "正答表&lt;A4用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5987/2_r6_eigo_toku_seitou.pdf"
  },
  {
    "id": "official-29-796",
    "prefCode": "29",
    "year": 2024,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "放送台本&lt;A3用紙&gt;",
    "url": "https://www.pref.nara.lg.jp/documents/5987/2_r6_eigo_toku_daihon.pdf"
  },
  {
    "id": "official-30-797",
    "prefCode": "30",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.wakayama.lg.jp/prefg/500200/d00219722_d/fil/R7_kokugo_kai.pdf"
  },
  {
    "id": "official-30-798",
    "prefCode": "30",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "採点表",
    "url": "https://www.pref.wakayama.lg.jp/prefg/500200/d00219722_d/fil/R7_kokugo_sai.pdf"
  },
  {
    "id": "official-30-799",
    "prefCode": "30",
    "year": 2025,
    "subject": "social",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.wakayama.lg.jp/prefg/500200/d00219722_d/fil/R7_syakai_mon.pdf"
  },
  {
    "id": "official-30-800",
    "prefCode": "30",
    "year": 2025,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.wakayama.lg.jp/prefg/500200/d00219722_d/fil/R7_syakai_kai.pdf"
  },
  {
    "id": "official-30-801",
    "prefCode": "30",
    "year": 2025,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "採点表",
    "url": "https://www.pref.wakayama.lg.jp/prefg/500200/d00219722_d/fil/R7_syakai_sai.pdf"
  },
  {
    "id": "official-30-802",
    "prefCode": "30",
    "year": 2025,
    "subject": "math",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.wakayama.lg.jp/prefg/500200/d00219722_d/fil/R7_suugaku_mon.pdf"
  },
  {
    "id": "official-30-803",
    "prefCode": "30",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.wakayama.lg.jp/prefg/500200/d00219722_d/fil/R7_suugaku_kai.pdf"
  },
  {
    "id": "official-30-804",
    "prefCode": "30",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "採点表",
    "url": "https://www.pref.wakayama.lg.jp/prefg/500200/d00219722_d/fil/R7_suugaku_sai.pdf"
  },
  {
    "id": "official-30-805",
    "prefCode": "30",
    "year": 2025,
    "subject": "science",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.wakayama.lg.jp/prefg/500200/d00219722_d/fil/R7_rika_mon.pdf"
  },
  {
    "id": "official-30-806",
    "prefCode": "30",
    "year": 2025,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.wakayama.lg.jp/prefg/500200/d00219722_d/fil/R7_rika_kai.pdf"
  },
  {
    "id": "official-30-807",
    "prefCode": "30",
    "year": 2025,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "採点表",
    "url": "https://www.pref.wakayama.lg.jp/prefg/500200/d00219722_d/fil/R7_rika_sai.pdf"
  },
  {
    "id": "official-30-808",
    "prefCode": "30",
    "year": 2025,
    "subject": "english",
    "documentRole": "question",
    "title": "問題",
    "url": "https://www.pref.wakayama.lg.jp/prefg/500200/d00219722_d/fil/R7_eigo_mon.pdf"
  },
  {
    "id": "official-30-809",
    "prefCode": "30",
    "year": 2025,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "解答用紙",
    "url": "https://www.pref.wakayama.lg.jp/prefg/500200/d00219722_d/fil/R7_eigo_kai.pdf"
  },
  {
    "id": "official-30-810",
    "prefCode": "30",
    "year": 2025,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "採点表",
    "url": "https://www.pref.wakayama.lg.jp/prefg/500200/d00219722_d/fil/R7_eigo_sai.pdf"
  },
  {
    "id": "official-30-811",
    "prefCode": "30",
    "year": 2025,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "放送台本",
    "url": "https://www.pref.wakayama.lg.jp/prefg/500200/d00219722_d/fil/R7_eigo_dai.pdf"
  },
  {
    "id": "official-34-812",
    "prefCode": "34",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "question",
    "title": "国－１～国－１２ (2.99MB)",
    "url": "https://www.pref.hiroshima.lg.jp/uploaded/attachment/617828.pdf"
  },
  {
    "id": "official-34-813",
    "prefCode": "34",
    "year": 2025,
    "subject": "social",
    "documentRole": "question",
    "title": "社－１～社－１２ (3.18MB)",
    "url": "https://www.pref.hiroshima.lg.jp/uploaded/attachment/617829.pdf"
  },
  {
    "id": "official-34-814",
    "prefCode": "34",
    "year": 2025,
    "subject": "math",
    "documentRole": "question",
    "title": "数－１～数－１０ (1.33MB)",
    "url": "https://www.pref.hiroshima.lg.jp/uploaded/attachment/617830.pdf"
  },
  {
    "id": "official-34-815",
    "prefCode": "34",
    "year": 2025,
    "subject": "science",
    "documentRole": "question",
    "title": "理－１～理－１４ (2.46MB)",
    "url": "https://www.pref.hiroshima.lg.jp/uploaded/attachment/617831.pdf"
  },
  {
    "id": "official-34-816",
    "prefCode": "34",
    "year": 2025,
    "subject": "english",
    "documentRole": "question",
    "title": "英－１～英－１１ (1.88MB)",
    "url": "https://www.pref.hiroshima.lg.jp/uploaded/attachment/617832.pdf"
  },
  {
    "id": "official-34-817",
    "prefCode": "34",
    "year": 2025,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "聞き取り検査台本 (188KB)",
    "url": "https://www.pref.hiroshima.lg.jp/uploaded/attachment/617845.pdf"
  },
  {
    "id": "official-34-818",
    "prefCode": "34",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "国語－解答用紙 (64KB)",
    "url": "https://www.pref.hiroshima.lg.jp/uploaded/attachment/617834.pdf"
  },
  {
    "id": "official-34-819",
    "prefCode": "34",
    "year": 2025,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "社会－解答用紙 (13KB)",
    "url": "https://www.pref.hiroshima.lg.jp/uploaded/attachment/617835.pdf"
  },
  {
    "id": "official-34-820",
    "prefCode": "34",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "数学－解答用紙 (13KB)",
    "url": "https://www.pref.hiroshima.lg.jp/uploaded/attachment/617836.pdf"
  },
  {
    "id": "official-34-821",
    "prefCode": "34",
    "year": 2025,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "理科－解答用紙 (15KB)",
    "url": "https://www.pref.hiroshima.lg.jp/uploaded/attachment/617837.pdf"
  },
  {
    "id": "official-34-822",
    "prefCode": "34",
    "year": 2025,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "英語－解答用紙 (22KB)",
    "url": "https://www.pref.hiroshima.lg.jp/uploaded/attachment/617838.pdf"
  },
  {
    "id": "official-34-823",
    "prefCode": "34",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "国語－採点基準 (138KB)",
    "url": "https://www.pref.hiroshima.lg.jp/uploaded/attachment/617840.pdf"
  },
  {
    "id": "official-34-824",
    "prefCode": "34",
    "year": 2025,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "社会－採点基準 (23KB)",
    "url": "https://www.pref.hiroshima.lg.jp/uploaded/attachment/617841.pdf"
  },
  {
    "id": "official-34-825",
    "prefCode": "34",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "数学－採点基準 (33KB)",
    "url": "https://www.pref.hiroshima.lg.jp/uploaded/attachment/617842.pdf"
  },
  {
    "id": "official-34-826",
    "prefCode": "34",
    "year": 2025,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "理科－採点基準 (25KB)",
    "url": "https://www.pref.hiroshima.lg.jp/uploaded/attachment/617843.pdf"
  },
  {
    "id": "official-34-827",
    "prefCode": "34",
    "year": 2025,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "英語－採点基準 (32KB)",
    "url": "https://www.pref.hiroshima.lg.jp/uploaded/attachment/617844.pdf"
  },
  {
    "id": "official-39-828",
    "prefCode": "39",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "question",
    "title": "A日程 問題",
    "url": "https://www.pref.kochi.lg.jp/doc/r8_gakuryokukensa_mondai/file_contents/r8_kokugo_A_mondai.pdf"
  },
  {
    "id": "official-39-829",
    "prefCode": "39",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "A日程 正答例",
    "url": "https://www.pref.kochi.lg.jp/doc/r8_gakuryokukensa_mondai/file_contents/r8_kokugo_A_seitourei.pdf"
  },
  {
    "id": "official-39-830",
    "prefCode": "39",
    "year": 2026,
    "subject": "social",
    "documentRole": "question",
    "title": "A日程 問題",
    "url": "https://www.pref.kochi.lg.jp/doc/r8_gakuryokukensa_mondai/file_contents/r8_shakai_A_mondai.pdf"
  },
  {
    "id": "official-39-831",
    "prefCode": "39",
    "year": 2026,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "A日程 正答例",
    "url": "https://www.pref.kochi.lg.jp/doc/r8_gakuryokukensa_mondai/file_contents/r8_shakai_A_seitourei.pdf"
  },
  {
    "id": "official-39-832",
    "prefCode": "39",
    "year": 2026,
    "subject": "math",
    "documentRole": "question",
    "title": "A日程 問題",
    "url": "https://www.pref.kochi.lg.jp/doc/r8_gakuryokukensa_mondai/file_contents/r8_sugaku_A_mondai.pdf"
  },
  {
    "id": "official-39-833",
    "prefCode": "39",
    "year": 2026,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "A日程 正答例",
    "url": "https://www.pref.kochi.lg.jp/doc/r8_gakuryokukensa_mondai/file_contents/r8_sugaku_A_seitourei.pdf"
  },
  {
    "id": "official-39-834",
    "prefCode": "39",
    "year": 2026,
    "subject": "science",
    "documentRole": "question",
    "title": "A日程 問題",
    "url": "https://www.pref.kochi.lg.jp/doc/r8_gakuryokukensa_mondai/file_contents/r8_rika_A_mondai.pdf"
  },
  {
    "id": "official-39-835",
    "prefCode": "39",
    "year": 2026,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "A日程 正答例",
    "url": "https://www.pref.kochi.lg.jp/doc/r8_gakuryokukensa_mondai/file_contents/r8_rika_A_seitourei.pdf"
  },
  {
    "id": "official-39-836",
    "prefCode": "39",
    "year": 2026,
    "subject": "english",
    "documentRole": "question",
    "title": "A日程 問題",
    "url": "https://www.pref.kochi.lg.jp/doc/r8_gakuryokukensa_mondai/file_contents/r8_eigo_A_mondai.pdf"
  },
  {
    "id": "official-39-837",
    "prefCode": "39",
    "year": 2026,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "A日程 正答例",
    "url": "https://www.pref.kochi.lg.jp/doc/r8_gakuryokukensa_mondai/file_contents/r8_eigo_A_seitourei.pdf"
  },
  {
    "id": "official-39-838",
    "prefCode": "39",
    "year": 2026,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "A日程 リスニング台本",
    "url": "https://www.pref.kochi.lg.jp/doc/r8_gakuryokukensa_mondai/file_contents/r8_eigo_listening.pdf"
  },
  {
    "id": "official-39-839",
    "prefCode": "39",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "question",
    "title": "A日程 問題",
    "url": "https://www.pref.kochi.lg.jp/doc/r7_gakuryokukensa_mondai/file_contents/r7_kokugo_A_mondai.pdf"
  },
  {
    "id": "official-39-840",
    "prefCode": "39",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "A日程 正答例",
    "url": "https://www.pref.kochi.lg.jp/doc/r7_gakuryokukensa_mondai/file_contents/r7_kokugo_A_seitourei.pdf"
  },
  {
    "id": "official-39-841",
    "prefCode": "39",
    "year": 2025,
    "subject": "social",
    "documentRole": "question",
    "title": "A日程 問題",
    "url": "https://www.pref.kochi.lg.jp/doc/r7_gakuryokukensa_mondai/file_contents/r7_shakai_A_mondai.pdf"
  },
  {
    "id": "official-39-842",
    "prefCode": "39",
    "year": 2025,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "A日程 正答例",
    "url": "https://www.pref.kochi.lg.jp/doc/r7_gakuryokukensa_mondai/file_contents/r7_shakai_A_seitourei.pdf"
  },
  {
    "id": "official-39-843",
    "prefCode": "39",
    "year": 2025,
    "subject": "math",
    "documentRole": "question",
    "title": "A日程 問題",
    "url": "https://www.pref.kochi.lg.jp/doc/r7_gakuryokukensa_mondai/file_contents/r7_sugaku_A_mondai.pdf"
  },
  {
    "id": "official-39-844",
    "prefCode": "39",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "A日程 正答例",
    "url": "https://www.pref.kochi.lg.jp/doc/r7_gakuryokukensa_mondai/file_contents/r7_sugaku_A_seitourei.pdf"
  },
  {
    "id": "official-39-845",
    "prefCode": "39",
    "year": 2025,
    "subject": "science",
    "documentRole": "question",
    "title": "A日程 問題",
    "url": "https://www.pref.kochi.lg.jp/doc/r7_gakuryokukensa_mondai/file_contents/r7_rika_A_mondai.pdf"
  },
  {
    "id": "official-39-846",
    "prefCode": "39",
    "year": 2025,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "A日程 正答例",
    "url": "https://www.pref.kochi.lg.jp/doc/r7_gakuryokukensa_mondai/file_contents/r7_rika_A_seitourei.pdf"
  },
  {
    "id": "official-39-847",
    "prefCode": "39",
    "year": 2025,
    "subject": "english",
    "documentRole": "question",
    "title": "A日程 問題",
    "url": "https://www.pref.kochi.lg.jp/doc/r7_gakuryokukensa_mondai/file_contents/r7_eigo_A_mondai.pdf"
  },
  {
    "id": "official-39-848",
    "prefCode": "39",
    "year": 2025,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "A日程 正答例",
    "url": "https://www.pref.kochi.lg.jp/doc/r7_gakuryokukensa_mondai/file_contents/r7_eigo_A_seitourei.pdf"
  },
  {
    "id": "official-39-849",
    "prefCode": "39",
    "year": 2025,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "A日程 リスニング台本",
    "url": "https://www.pref.kochi.lg.jp/doc/r7_gakuryokukensa_mondai/file_contents/r7_eigo_listening.pdf"
  },
  {
    "id": "official-39-850",
    "prefCode": "39",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "question",
    "title": "A日程 問題",
    "url": "https://www.pref.kochi.lg.jp/doc/r6_gakuryokukensa_mondai/file_contents/r6_kokugo_A_mondai.pdf"
  },
  {
    "id": "official-39-851",
    "prefCode": "39",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "A日程 正答例",
    "url": "https://www.pref.kochi.lg.jp/doc/r6_gakuryokukensa_mondai/file_contents/r6_kokugo_A_seitourei.pdf"
  },
  {
    "id": "official-39-852",
    "prefCode": "39",
    "year": 2024,
    "subject": "social",
    "documentRole": "question",
    "title": "A日程 問題",
    "url": "https://www.pref.kochi.lg.jp/doc/r6_gakuryokukensa_mondai/file_contents/r6_shakai_A_mondai.pdf"
  },
  {
    "id": "official-39-853",
    "prefCode": "39",
    "year": 2024,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "A日程 正答例",
    "url": "https://www.pref.kochi.lg.jp/doc/r6_gakuryokukensa_mondai/file_contents/r6_shakai_A_seitourei.pdf"
  },
  {
    "id": "official-39-854",
    "prefCode": "39",
    "year": 2024,
    "subject": "math",
    "documentRole": "question",
    "title": "A日程 問題",
    "url": "https://www.pref.kochi.lg.jp/doc/r6_gakuryokukensa_mondai/file_contents/r6_sugaku_A_mondai.pdf"
  },
  {
    "id": "official-39-855",
    "prefCode": "39",
    "year": 2024,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "A日程 正答例",
    "url": "https://www.pref.kochi.lg.jp/doc/r6_gakuryokukensa_mondai/file_contents/r6_sugaku_A_seitourei.pdf"
  },
  {
    "id": "official-39-856",
    "prefCode": "39",
    "year": 2024,
    "subject": "science",
    "documentRole": "question",
    "title": "A日程 問題",
    "url": "https://www.pref.kochi.lg.jp/doc/r6_gakuryokukensa_mondai/file_contents/r6_rika_A_mondai.pdf"
  },
  {
    "id": "official-39-857",
    "prefCode": "39",
    "year": 2024,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "A日程 正答例",
    "url": "https://www.pref.kochi.lg.jp/doc/r6_gakuryokukensa_mondai/file_contents/r6_rika_A_seitourei.pdf"
  },
  {
    "id": "official-39-858",
    "prefCode": "39",
    "year": 2024,
    "subject": "english",
    "documentRole": "question",
    "title": "A日程 問題",
    "url": "https://www.pref.kochi.lg.jp/doc/r6_gakuryokukensa_mondai/file_contents/r6_eigo_A_mondai.pdf"
  },
  {
    "id": "official-39-859",
    "prefCode": "39",
    "year": 2024,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "A日程 正答例",
    "url": "https://www.pref.kochi.lg.jp/doc/r6_gakuryokukensa_mondai/file_contents/r6_eigo_A_seitourei.pdf"
  },
  {
    "id": "official-39-860",
    "prefCode": "39",
    "year": 2024,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "A日程 リスニング台本",
    "url": "https://www.pref.kochi.lg.jp/doc/r6_gakuryokukensa_mondai/file_contents/r6_eigo_listening.pdf"
  },
  {
    "id": "official-40-861",
    "prefCode": "40",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "question",
    "title": "国語 (問題)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/285444.pdf"
  },
  {
    "id": "official-40-862",
    "prefCode": "40",
    "year": 2026,
    "subject": "math",
    "documentRole": "question",
    "title": "数学 (問題)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/279637.pdf"
  },
  {
    "id": "official-40-863",
    "prefCode": "40",
    "year": 2026,
    "subject": "social",
    "documentRole": "question",
    "title": "社会 (問題)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/286598.pdf"
  },
  {
    "id": "official-40-864",
    "prefCode": "40",
    "year": 2026,
    "subject": "science",
    "documentRole": "question",
    "title": "理科 (問題)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/279638.pdf"
  },
  {
    "id": "official-40-865",
    "prefCode": "40",
    "year": 2026,
    "subject": "english",
    "documentRole": "question",
    "title": "英語リスニングテスト (問題)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/279640.pdf"
  },
  {
    "id": "official-40-866",
    "prefCode": "40",
    "year": 2026,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "英語リスニングテスト放送台本 (台本)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/279642.pdf"
  },
  {
    "id": "official-40-867",
    "prefCode": "40",
    "year": 2026,
    "subject": "english",
    "documentRole": "question",
    "title": "英語筆記テスト (問題)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/279644.pdf"
  },
  {
    "id": "official-40-868",
    "prefCode": "40",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "国語 (解答用紙)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/279645.pdf"
  },
  {
    "id": "official-40-869",
    "prefCode": "40",
    "year": 2026,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "数学 (解答用紙)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/279646.pdf"
  },
  {
    "id": "official-40-870",
    "prefCode": "40",
    "year": 2026,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "社会 (解答用紙)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/279647.pdf"
  },
  {
    "id": "official-40-871",
    "prefCode": "40",
    "year": 2026,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "理科 (解答用紙)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/279648.pdf"
  },
  {
    "id": "official-40-872",
    "prefCode": "40",
    "year": 2026,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "英語 (解答用紙)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/279649.pdf"
  },
  {
    "id": "official-40-873",
    "prefCode": "40",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "国語 (正答)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/279650.pdf"
  },
  {
    "id": "official-40-874",
    "prefCode": "40",
    "year": 2026,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "数学 (正答)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/279651.pdf"
  },
  {
    "id": "official-40-875",
    "prefCode": "40",
    "year": 2026,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "社会 (正答)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/279652.pdf"
  },
  {
    "id": "official-40-876",
    "prefCode": "40",
    "year": 2026,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "理科 (正答)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/279653.pdf"
  },
  {
    "id": "official-40-877",
    "prefCode": "40",
    "year": 2026,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "英語 (正答)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/279654.pdf"
  },
  {
    "id": "official-40-878",
    "prefCode": "40",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "question",
    "title": "国語 (問題)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/255554.pdf"
  },
  {
    "id": "official-40-879",
    "prefCode": "40",
    "year": 2025,
    "subject": "math",
    "documentRole": "question",
    "title": "数学 (問題)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/249211.pdf"
  },
  {
    "id": "official-40-880",
    "prefCode": "40",
    "year": 2025,
    "subject": "social",
    "documentRole": "question",
    "title": "社会 (問題)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/255555.pdf"
  },
  {
    "id": "official-40-881",
    "prefCode": "40",
    "year": 2025,
    "subject": "science",
    "documentRole": "question",
    "title": "理科 (問題)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/249212.pdf"
  },
  {
    "id": "official-40-882",
    "prefCode": "40",
    "year": 2025,
    "subject": "english",
    "documentRole": "question",
    "title": "英語リスニングテスト (問題)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/249213.pdf"
  },
  {
    "id": "official-40-883",
    "prefCode": "40",
    "year": 2025,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "英語リスニングテスト放送台本 (台本)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/249214.pdf"
  },
  {
    "id": "official-40-884",
    "prefCode": "40",
    "year": 2025,
    "subject": "english",
    "documentRole": "question",
    "title": "英語筆記テスト (問題)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/249215.pdf"
  },
  {
    "id": "official-40-885",
    "prefCode": "40",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "国語 (解答用紙)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/249216.pdf"
  },
  {
    "id": "official-40-886",
    "prefCode": "40",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "数学 (解答用紙)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/249217.pdf"
  },
  {
    "id": "official-40-887",
    "prefCode": "40",
    "year": 2025,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "社会 (解答用紙)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/249218.pdf"
  },
  {
    "id": "official-40-888",
    "prefCode": "40",
    "year": 2025,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "理科 (解答用紙)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/249219.pdf"
  },
  {
    "id": "official-40-889",
    "prefCode": "40",
    "year": 2025,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "英語 (解答用紙)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/249220.pdf"
  },
  {
    "id": "official-40-890",
    "prefCode": "40",
    "year": 2025,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "国語 (正答)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/249221.pdf"
  },
  {
    "id": "official-40-891",
    "prefCode": "40",
    "year": 2025,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "数学 (正答)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/249222.pdf"
  },
  {
    "id": "official-40-892",
    "prefCode": "40",
    "year": 2025,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "社会 (正答)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/249223.pdf"
  },
  {
    "id": "official-40-893",
    "prefCode": "40",
    "year": 2025,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "理科 (正答)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/249224.pdf"
  },
  {
    "id": "official-40-894",
    "prefCode": "40",
    "year": 2025,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "英語 (正答)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/249225.pdf"
  },
  {
    "id": "official-40-895",
    "prefCode": "40",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "question",
    "title": "国語 (問題)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/222643.pdf"
  },
  {
    "id": "official-40-896",
    "prefCode": "40",
    "year": 2024,
    "subject": "math",
    "documentRole": "question",
    "title": "数学 (問題)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/216184.pdf"
  },
  {
    "id": "official-40-897",
    "prefCode": "40",
    "year": 2024,
    "subject": "social",
    "documentRole": "question",
    "title": "社会 (問題)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/222644.pdf"
  },
  {
    "id": "official-40-898",
    "prefCode": "40",
    "year": 2024,
    "subject": "science",
    "documentRole": "question",
    "title": "理科 (問題)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/216185.pdf"
  },
  {
    "id": "official-40-899",
    "prefCode": "40",
    "year": 2024,
    "subject": "english",
    "documentRole": "question",
    "title": "英語リスニングテスト (問題)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/216186.pdf"
  },
  {
    "id": "official-40-900",
    "prefCode": "40",
    "year": 2024,
    "subject": "english",
    "documentRole": "listening_script",
    "title": "英語リスニングテスト放送台本 (台本)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/216187.pdf"
  },
  {
    "id": "official-40-901",
    "prefCode": "40",
    "year": 2024,
    "subject": "english",
    "documentRole": "question",
    "title": "英語筆記テスト (問題)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/216188.pdf"
  },
  {
    "id": "official-40-902",
    "prefCode": "40",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "answer_sheet",
    "title": "国語 (解答用紙)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/216189.pdf"
  },
  {
    "id": "official-40-903",
    "prefCode": "40",
    "year": 2024,
    "subject": "math",
    "documentRole": "answer_sheet",
    "title": "数学 (解答用紙)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/216190.pdf"
  },
  {
    "id": "official-40-904",
    "prefCode": "40",
    "year": 2024,
    "subject": "social",
    "documentRole": "answer_sheet",
    "title": "社会 (解答用紙)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/216191.pdf"
  },
  {
    "id": "official-40-905",
    "prefCode": "40",
    "year": 2024,
    "subject": "science",
    "documentRole": "answer_sheet",
    "title": "理科 (解答用紙)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/216192.pdf"
  },
  {
    "id": "official-40-906",
    "prefCode": "40",
    "year": 2024,
    "subject": "english",
    "documentRole": "answer_sheet",
    "title": "英語 (解答用紙)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/216193.pdf"
  },
  {
    "id": "official-40-907",
    "prefCode": "40",
    "year": 2024,
    "subject": "japanese",
    "documentRole": "answer_key",
    "title": "国語 (正答)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/216194.pdf"
  },
  {
    "id": "official-40-908",
    "prefCode": "40",
    "year": 2024,
    "subject": "math",
    "documentRole": "answer_key",
    "title": "数学 (正答)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/216195.pdf"
  },
  {
    "id": "official-40-909",
    "prefCode": "40",
    "year": 2024,
    "subject": "social",
    "documentRole": "answer_key",
    "title": "社会 (正答)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/216196.pdf"
  },
  {
    "id": "official-40-910",
    "prefCode": "40",
    "year": 2024,
    "subject": "science",
    "documentRole": "answer_key",
    "title": "理科 (正答)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/216197.pdf"
  },
  {
    "id": "official-40-911",
    "prefCode": "40",
    "year": 2024,
    "subject": "english",
    "documentRole": "answer_key",
    "title": "英語 (正答)",
    "url": "https://www.pref.fukuoka.lg.jp/uploaded/attachment/216198.pdf"
  },
  {
    "id": "official-43-912",
    "prefCode": "43",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "question",
    "title": "令和8年度推薦 国語総合問題・標準解答",
    "url": "https://www.pref.kumamoto.jp/uploaded/life/261794_797729_misc.pdf"
  },
  {
    "id": "official-43-913",
    "prefCode": "43",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "question",
    "title": "令和8年度一般（第1回） 国語総合問題・標準解答",
    "url": "https://www.pref.kumamoto.jp/uploaded/life/261794_797731_misc.pdf"
  },
  {
    "id": "official-43-914",
    "prefCode": "43",
    "year": 2026,
    "subject": "math",
    "documentRole": "question",
    "title": "令和8年度一般（第1回） 数学I問題・標準解答",
    "url": "https://www.pref.kumamoto.jp/uploaded/life/261794_797732_misc.pdf"
  },
  {
    "id": "official-43-915",
    "prefCode": "43",
    "year": 2026,
    "subject": "japanese",
    "documentRole": "question",
    "title": "令和8年度一般（第2回） 国語総合問題・標準解答",
    "url": "https://www.pref.kumamoto.jp/uploaded/life/261794_797734_misc.pdf"
  },
  {
    "id": "official-43-916",
    "prefCode": "43",
    "year": 2026,
    "subject": "math",
    "documentRole": "question",
    "title": "令和8年度一般（第2回） 数学I問題・標準解答",
    "url": "https://www.pref.kumamoto.jp/uploaded/life/261794_797735_misc.pdf"
  },
  {
    "id": "official-03-917",
    "prefCode": "03",
    "year": 2026,
    "subject": "other",
    "documentRole": "other",
    "title": "令和8年度 学力検査（本検査）結果の分析",
    "url": "https://www.pref.iwate.jp/_res/projects/default_project/_page_/001/006/462/r8_bunseki2.pdf"
  },
  {
    "id": "official-06-918",
    "prefCode": "06",
    "year": 2026,
    "subject": "other",
    "documentRole": "other",
    "title": "令和8年度 入学者選抜基本方針・検査概要",
    "url": "https://www.pref.yamagata.jp/documents/42443/r8senbatsugaikyo.pdf"
  },
  {
    "id": "official-07-919",
    "prefCode": "07",
    "year": 2024,
    "subject": "other",
    "documentRole": "answer_key",
    "title": "令和6年度 学力検査問題の解答",
    "url": "https://www.pref.fukushima.lg.jp/uploaded/attachment/619296.pdf"
  },
  {
    "id": "official-15-920",
    "prefCode": "15",
    "year": 2025,
    "subject": "other",
    "documentRole": "other",
    "title": "令和7年度 学力検査の結果について",
    "url": "https://www.pref.niigata.lg.jp/uploaded/attachment/451399.pdf"
  },
  {
    "id": "official-17-921",
    "prefCode": "17",
    "year": 2027,
    "subject": "other",
    "documentRole": "other",
    "title": "令和9年度 公立高等学校入学者選抜方針",
    "url": "https://www.pref.ishikawa.lg.jp/kyoiku/gakkou/senbatu/documents/r9housin.pdf"
  },
  {
    "id": "official-31-922",
    "prefCode": "31",
    "year": 2024,
    "subject": "other",
    "documentRole": "other",
    "title": "令和6年度 学力検査結果概要",
    "url": "https://www.pref.tottori.lg.jp/secure/1356712/r6gakuryokukennsakekka.pdf"
  },
  {
    "id": "official-32-923",
    "prefCode": "32",
    "year": 2026,
    "subject": "other",
    "documentRole": "other",
    "title": "令和8年度 一般選抜学力検査について",
    "url": "https://www.pref.shimane.lg.jp/press_release/2026/b45sqsjml1ex.data/3ab84ab4b6bda90a.pdf"
  },
  {
    "id": "official-33-924",
    "prefCode": "33",
    "year": 2027,
    "subject": "other",
    "documentRole": "other",
    "title": "令和9年度 県立高等学校入学者選抜実施大要",
    "url": "https://www.pref.okayama.lg.jp/uploaded/life/1069709_10367512_misc.pdf"
  },
  {
    "id": "official-35-925",
    "prefCode": "35",
    "year": 2026,
    "subject": "other",
    "documentRole": "other",
    "title": "学力検査の結果の概要及び今後の学習指導に向けて",
    "url": "https://www.pref.yamaguchi.lg.jp/uploaded/life/344733_664700_misc.pdf"
  },
  {
    "id": "official-36-926",
    "prefCode": "36",
    "year": 2026,
    "subject": "other",
    "documentRole": "other",
    "title": "令和8年度 学力検査集計結果",
    "url": "https://www.pref.tokushima.lg.jp/file/attachment/1056127.pdf"
  },
  {
    "id": "official-37-927",
    "prefCode": "37",
    "year": 2026,
    "subject": "other",
    "documentRole": "other",
    "title": "令和8年度 公立高等学校入学者選抜学力検査の概評",
    "url": "https://www.pref.kagawa.lg.jp/documents/15088/gaihyou_8.pdf"
  },
  {
    "id": "official-44-928",
    "prefCode": "44",
    "year": 2026,
    "subject": "other",
    "documentRole": "other",
    "title": "大分県 学力検査関連資料",
    "url": "https://www.pref.oita.jp/uploaded/attachment/2277271.pdf"
  }
];
