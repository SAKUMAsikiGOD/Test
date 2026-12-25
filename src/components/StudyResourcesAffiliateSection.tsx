import { BookOpen, ExternalLink, GraduationCap, Sparkles, Tag } from 'lucide-react';
import { AFFILIATE_CONFIG } from '../config/monetization';
import {
  buildAmazonSearchUrl,
  buildRakutenSearchUrl,
  getPastExamBookKeyword,
} from '../lib/monetizationUtils';

interface StudyResourcesAffiliateSectionProps {
  prefCode?: string | 'all';
  prefName?: string;
  hasNoOfficialQuestionPdf?: boolean;
}

export function StudyResourcesAffiliateSection({
  prefCode = 'all',
  prefName,
  hasNoOfficialQuestionPdf = false,
}: StudyResourcesAffiliateSectionProps) {
  const keyword = getPastExamBookKeyword(prefCode);
  const amazonUrl = buildAmazonSearchUrl(keyword, AFFILIATE_CONFIG.amazonTag);
  const rakutenUrl = buildRakutenSearchUrl(keyword, AFFILIATE_CONFIG.rakutenAffiliateId);

  const hasAmazonTag = Boolean(AFFILIATE_CONFIG.amazonTag.trim());
  const hasRakutenId = Boolean(AFFILIATE_CONFIG.rakutenAffiliateId.trim());

  return (
    <section
      aria-label="おすすめの過去問題集・受験対策サービス（PR）"
      className="rounded-2xl border border-amber-200/80 bg-gradient-to-br from-amber-50/70 via-white to-orange-50/50 p-5 shadow-sm dark:border-amber-900/50 dark:from-slate-900 dark:via-slate-900 dark:to-amber-950/20"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-md bg-amber-500 px-2 py-0.5 text-[10px] font-bold tracking-wide text-white">
            PR・広告
          </span>
          <h3 className="text-sm font-bold text-slate-900 sm:text-base dark:text-white">
            {prefName ? `${prefName}の入試対策：` : ''}詳しい解説付き過去問題集・学習サポート
          </h3>
        </div>
        <span className="text-[11px] text-slate-500 dark:text-slate-400">
          アフィリエイトプログラムを利用しています
        </span>
      </div>

      {hasNoOfficialQuestionPdf && (
        <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-100/60 px-3.5 py-2.5 text-xs text-amber-900 dark:border-amber-800/60 dark:bg-amber-950/40 dark:text-amber-200">
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
          <p>
            {prefName ?? 'この自治体'}
            では公式サイト上で問題冊子の一部または全部が非公開・マスキングされている場合や、詳しい途中式・日本語解説が掲載されていない場合があります。解説・リスニング音声付きの市販過去問題集を併用すると効率よく得点力を伸ばせます。
          </p>
        </div>
      )}

      {/* 市販の過去問題集・赤本検索カード */}
      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950/60">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <BookOpen className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              <span className="text-sm font-bold text-slate-900 dark:text-white">
                書籍版 過去問題集（解説・配点・リスニング対応）を探す
              </span>
              {(!hasAmazonTag || !hasRakutenId) && (
                <span className="inline-flex items-center gap-1 rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                  <Tag className="h-2.5 w-2.5" />
                  紹介ID設定で報酬紐付け有効化
                </span>
              )}
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              検索キーワード：<span className="font-semibold text-slate-800 dark:text-slate-200">「{keyword}」</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={amazonUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-amber-600"
            >
              <span>Amazonで探す</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={rakutenUrl}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-rose-700"
            >
              <span>楽天ブックスで探す</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* カスタムアフィリエイト枠（通信教育・家庭教師・模試） */}
      {AFFILIATE_CONFIG.customOffers.length > 0 && (
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {AFFILIATE_CONFIG.customOffers.map((offer) => {
            const hasUrl = /^https?:\/\//.test(offer.affiliateUrl.trim());
            return (
              <div
                key={offer.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-3.5 transition hover:border-amber-300 dark:border-slate-800 dark:bg-slate-950/60 dark:hover:border-amber-800"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-md bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                      <GraduationCap className="h-3 w-3" />
                      {offer.badge}
                    </span>
                    <span className="text-[10px] font-semibold text-slate-400">PR</span>
                  </div>
                  <h4 className="mt-2 text-xs font-bold leading-snug text-slate-900 dark:text-white">
                    {offer.title}
                  </h4>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                    {offer.description}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                  {hasUrl ? (
                    <a
                      href={offer.affiliateUrl}
                      target="_blank"
                      rel="noopener noreferrer sponsored"
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-700 dark:bg-blue-600 dark:hover:bg-blue-500"
                    >
                      <span>{offer.ctaLabel}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[10px] text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
                      {offer.placeholderNote}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
