import type { SchoolEntry } from '../types/exam';

/**
 * 私立入試（推薦入試・一般入試）の初期テンプレートデータ。
 * ユーザーはUI上から任意の都道府県の私立高校を自由に追加し、
 * 「推薦入試」「一般入試」それぞれの過去問PDFを紐づけて管理できます。
 */
export const DEFAULT_PRIVATE_SCHOOLS: SchoolEntry[] = [
  {
    id: 'template-private-13-1',
    prefCode: '13',
    name: '私立高校（東京都・サンプル枠）',
    schoolType: 'private',
    supportedCategories: ['private_recommendation', 'private_general'],
    note: '東京都の私立高校（推薦入試：作文・適性・基礎学力 / 一般入試：3〜5教科）用の拡張テンプレート。校名を編集または「私立高校を追加」から志望校を登録できます。',
    isCustom: false,
  },
  {
    id: 'template-private-27-1',
    prefCode: '27',
    name: '私立高校（大阪府・サンプル枠）',
    schoolType: 'private',
    supportedCategories: ['private_recommendation', 'private_general'],
    note: '大阪府の私立高校（推薦・専願・併願一般入試）用の拡張テンプレート。',
    isCustom: false,
  },
];
