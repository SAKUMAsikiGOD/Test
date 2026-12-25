import { ADSENSE_CONFIG, AFFILIATE_CONFIG } from '../config/monetization';
import { PREFECTURE_BY_CODE } from '../data/prefectures';

let adsenseInjectedClient: string | null = null;

/**
 * AdSense が有効かつ clientId が設定されている場合のみ、
 * Google AdSense のスクリプトを <head> へ1度だけ挿入する。
 */
export function ensureAdSenseScriptLoaded(
  clientId: string = ADSENSE_CONFIG.clientId,
  enabled: boolean = ADSENSE_CONFIG.enabled,
): boolean {
  if (!enabled || !clientId.trim() || typeof document === 'undefined') {
    return false;
  }
  if (adsenseInjectedClient === clientId) {
    return true;
  }
  const existing = document.querySelector<HTMLScriptElement>(
    'script[data-adsense-script="true"]',
  );
  if (existing) {
    adsenseInjectedClient = clientId;
    return true;
  }

  const script = document.createElement('script');
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.dataset.adsenseScript = 'true';
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(clientId)}`;
  document.head.appendChild(script);
  adsenseInjectedClient = clientId;
  return true;
}

/**
 * 指定した検索キーワードに対する Amazon 書籍検索 URL を生成する。
 * amazonTag が設定されている場合はアソシエイトタグを自動付与する。
 */
export function buildAmazonSearchUrl(
  keyword: string,
  amazonTag: string = AFFILIATE_CONFIG.amazonTag,
): string {
  const url = new URL('https://www.amazon.co.jp/s');
  url.searchParams.set('k', keyword);
  url.searchParams.set('i', 'stripbooks');
  if (amazonTag.trim()) {
    url.searchParams.set('tag', amazonTag.trim());
  }
  return url.toString();
}

/**
 * 指定した検索キーワードに対する楽天ブックス／楽天市場検索 URL を生成する。
 * rakutenAffiliateId が設定されている場合は楽天アフィリエイトの pc リダイレクト形式で生成する。
 */
export function buildRakutenSearchUrl(
  keyword: string,
  rakutenAffiliateId: string = AFFILIATE_CONFIG.rakutenAffiliateId,
): string {
  const target = new URL('https://books.rakuten.co.jp/search');
  target.searchParams.set('sitem', keyword);
  target.searchParams.set('g', '001');

  const trimmedId = rakutenAffiliateId.trim();
  if (!trimmedId) {
    return target.toString();
  }
  const aff = new URL(`https://hb.afl.rakuten.co.jp/hgc/${encodeURIComponent(trimmedId)}/`);
  aff.searchParams.set('pc', target.toString());
  return aff.toString();
}

/**
 * 都道府県コードに応じた過去問題集の検索キーワードを生成する。
 */
export function getPastExamBookKeyword(prefCode?: string | 'all'): string {
  if (prefCode && prefCode !== 'all') {
    const pref = PREFECTURE_BY_CODE[prefCode];
    if (pref) {
      return `${pref.name} 公立高校 入試 過去問題集`;
    }
  }
  return '高校入試 過去問題集 赤本';
}
