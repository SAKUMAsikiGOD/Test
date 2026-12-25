import { useEffect, useState } from 'react';
import { FileCheck2, Mail, ShieldCheck, X } from 'lucide-react';
import { SITE_LEGAL_INFO } from '../config/monetization';

export type LegalModalTab = 'privacy' | 'disclaimer' | 'contact';

interface LegalInfoModalProps {
  isOpen: boolean;
  initialTab?: LegalModalTab;
  onClose: () => void;
}

export function LegalInfoModal({
  isOpen,
  initialTab = 'privacy',
  onClose,
}: LegalInfoModalProps) {
  const [activeTab, setActiveTab] = useState<LegalModalTab>(initialTab);

  useEffect(() => {
    if (isOpen) {
      setActiveTab(initialTab);
    }
  }, [isOpen, initialTab]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="プライバシーポリシー・免責事項・運営者情報"
    >
      <div className="flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        {/* ヘッダー */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-blue-600 dark:text-blue-400" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              サイト規定・運営者情報
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            aria-label="閉じる"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* タブ */}
        <div className="flex border-b border-slate-200 bg-slate-50 px-5 pt-2 dark:border-slate-800 dark:bg-slate-950/40">
          <button
            type="button"
            onClick={() => setActiveTab('privacy')}
            className={`border-b-2 px-3 py-2 text-xs font-bold transition ${
              activeTab === 'privacy'
                ? 'border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            プライバシーポリシー
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('disclaimer')}
            className={`border-b-2 px-3 py-2 text-xs font-bold transition ${
              activeTab === 'disclaimer'
                ? 'border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            免責事項・著作権
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('contact')}
            className={`border-b-2 px-3 py-2 text-xs font-bold transition ${
              activeTab === 'contact'
                ? 'border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400'
                : 'border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200'
            }`}
          >
            運営者情報・お問い合わせ
          </button>
        </div>

        {/* 本文 */}
        <div className="overflow-y-auto px-5 py-4 text-xs leading-relaxed text-slate-700 dark:text-slate-300 space-y-4">
          {activeTab === 'privacy' && (
            <>
              <section className="space-y-1.5">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  1. 広告の配信について（Google AdSense）
                </h3>
                <p>
                  当サイト（{SITE_LEGAL_INFO.siteName}）では、第三者配信の広告サービス「Google AdSense（グーグルアドセンス）」を利用する場合があります。
                </p>
                <p>
                  広告配信事業者は、ユーザーの興味に応じた適切な広告を表示するため、Cookie（クッキー）や識別子を使用することがあります。Cookieを使用することで当サイトや他サイトへのアクセス情報に基づいた広告配信が行われますが、個人を特定できる情報（氏名・住所・メールアドレス・電話番号等）は含まれません。
                </p>
                <p>
                  パーソナライズ広告を無効にする方法については、
                  <a
                    href="https://adssettings.google.com/authenticated"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline dark:text-blue-400"
                  >
                    Google 広告設定
                  </a>
                  、または{' '}
                  <a
                    href="https://www.aboutads.info/choices/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 underline dark:text-blue-400"
                  >
                    aboutads.info
                  </a>{' '}
                  をご確認ください。
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  2. アフィリエイトプログラムについて
                </h3>
                <p>
                  当サイトでは、受験生向け書籍や学習サービスの紹介にあたり、Amazonアソシエイト・プログラム、楽天アフィリエイト、および各種アフィリエイトサービスプロバイダ（ASP）の広告リンクを掲載しています。リンク経由で商品・サービスのお申し込みがあった場合、当サイトが紹介料を受け取ることがあります。成果計測のために提携事業者のCookieが利用される場合がありますが、購入者様の個人情報が当サイト運営者に開示されることはありません。
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  3. ブラウザ内データ保存（IndexedDB・localStorage）
                </h3>
                <p>
                  当サイトに取り込んだPDFファイル、私立校設定、学習ステータスおよびテーマ設定は、お使いの端末のブラウザ内ストレージ（IndexedDB / localStorage）にのみ保存され、外部サーバーへ送信・収集されることはありません。
                </p>
              </section>
            </>
          )}

          {activeTab === 'disclaimer' && (
            <>
              <section className="space-y-1.5">
                <h3 className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
                  <FileCheck2 className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  1. 入試問題・公式PDFの著作権とリンクについて
                </h3>
                <p>
                  当サイトに掲載している公立高校入試（共通テスト・学力検査）の公式リンク先およびPDFファイルの著作権・公開権限は、各都道府県教育委員会または各学校・問題作成者に帰属します。当サイトは公式サイトへの案内リンクおよび学習支援ツールを提供するものであり、第三者の著作権を侵害する意図はありません。
                </p>
                <p>
                  また、利用者が自身のブラウザ（IndexedDB）へ取り込んだ過去問PDFは個人学習の範囲内でご使用いただき、無断転載・再配布はお控えください。
                </p>
              </section>

              <section className="space-y-1.5">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  2. 掲載情報の正確性・リンク切れについて
                </h3>
                <p>
                  教育委員会・私立学校のサイトリニューアルや公開期間終了に伴い、PDFリンクやURLが変更・削除される場合があります。最新かつ正式な募集要項・出題範囲・合格基準については、必ず各都道府県教育委員会および志望校の公式発表をご確認ください。
                </p>
                <p>
                  当サイトのリンク先や紹介教材・学習サービスのご利用によって生じた損害等について、当サイトは一切の責任を負いかねます。
                </p>
              </section>
            </>
          )}

          {activeTab === 'contact' && (
            <>
              <section className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/60">
                <h3 className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
                  <Mail className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  運営者情報
                </h3>
                <dl className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  <dt className="font-semibold text-slate-500 dark:text-slate-400">サイト名</dt>
                  <dd className="sm:col-span-2 text-slate-900 dark:text-white">{SITE_LEGAL_INFO.siteName}</dd>

                  <dt className="font-semibold text-slate-500 dark:text-slate-400">運営者</dt>
                  <dd className="sm:col-span-2 text-slate-900 dark:text-white">{SITE_LEGAL_INFO.operatorName}</dd>

                  <dt className="font-semibold text-slate-500 dark:text-slate-400">最終更新日</dt>
                  <dd className="sm:col-span-2 text-slate-900 dark:text-white">{SITE_LEGAL_INFO.lastUpdated}</dd>
                </dl>
              </section>

              <section className="space-y-2">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  お問い合わせ窓口
                </h3>
                {SITE_LEGAL_INFO.contactEmail || SITE_LEGAL_INFO.contactFormUrl ? (
                  <div className="space-y-1.5">
                    {SITE_LEGAL_INFO.contactEmail && (
                      <p>
                        メール：{' '}
                        <a
                          href={`mailto:${SITE_LEGAL_INFO.contactEmail}`}
                          className="font-semibold text-blue-600 underline dark:text-blue-400"
                        >
                          {SITE_LEGAL_INFO.contactEmail}
                        </a>
                      </p>
                    )}
                    {SITE_LEGAL_INFO.contactFormUrl && (
                      <p>
                        フォーム：{' '}
                        <a
                          href={SITE_LEGAL_INFO.contactFormUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-blue-600 underline dark:text-blue-400"
                        >
                          お問い合わせフォームを開く
                        </a>
                      </p>
                    )}
                  </div>
                ) : (
                  <p className="rounded-xl border border-dashed border-amber-300 bg-amber-50/70 p-3 text-amber-900 dark:border-amber-800 dark:bg-amber-950/30 dark:text-amber-200">
                    ※ AdSense・ASP の審査申請前に{' '}
                    <code className="rounded bg-amber-100 px-1 py-0.5 text-[11px] dark:bg-amber-900">
                      src/config/monetization.ts
                    </code>{' '}
                    の <code className="text-[11px]">contactEmail</code> または{' '}
                    <code className="text-[11px]">contactFormUrl</code>{' '}
                    にご自身の連絡先を設定してください。
                  </p>
                )}
              </section>
            </>
          )}
        </div>

        {/* フッター */}
        <div className="flex justify-end border-t border-slate-200 px-5 py-3 dark:border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-700 dark:bg-slate-700 dark:hover:bg-slate-600"
          >
            閉じる
          </button>
        </div>
      </div>
    </div>
  );
}
