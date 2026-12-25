/**
 * 広告・アフィリエイト収益化の一元管理設定ファイル。
 * AdSense の審査通過後や ASP（Amazon / 楽天 / A8.net 等）の ID 取得後、
 * このファイルの値を書き換えてプッシュするだけで本番広告が有効になります。
 */

export interface AdSenseConfig {
  /** true にすると Google AdSense スクリプトを読み込み本番広告を配信します */
  enabled: boolean;
  /** 例: 'ca-pub-1234567890123456' */
  clientId: string;
  /** 各広告枠のユニットID（10桁の数字文字列） */
  slots: {
    /** ワークスペース下部（一覧の下）のレクタングル／レスポンシブ枠 */
    workspaceBottom: string;
    /** フッター直上の横長バナー枠 */
    footerTop: string;
  };
  /**
   * enabled === false（またはID未設定）のときにレイアウト確認用の
   * プレースホルダー枠を表示するかどうか
   */
  showPlaceholdersWhenDisabled: boolean;
}

export interface AffiliateOfferItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  ctaLabel: string;
  /** 取得したアフィリエイトリンクURL（空の場合は非表示またはガイド用フォールバック） */
  affiliateUrl: string;
  /** アフィリエイトURL未設定時に表示する代替カテゴリラベル */
  placeholderNote: string;
}

export interface AffiliateConfig {
  /** Amazon アソシエイトのトラッキングID（例: 'yourname-22'） */
  amazonTag: string;
  /** 楽天アフィリエイトID（例: 'xxxxxxxx.xxxxxxxx.xxxxxxxx.xxxxxxxx'） */
  rakutenAffiliateId: string;
  /** 受験生向けサービス（通信教育・塾・家庭教師等）のカスタムアフィリエイト枠 */
  customOffers: AffiliateOfferItem[];
}

export const ADSENSE_CONFIG: AdSenseConfig = {
  enabled: true,
  clientId: 'ca-pub-3690630302974099',
  slots: {
    workspaceBottom: '6057049831',
    footerTop: '',
  },
  showPlaceholdersWhenDisabled: false,
};

export const AFFILIATE_CONFIG: AffiliateConfig = {
  amazonTag: '',
  rakutenAffiliateId: '',
  customOffers: [
    {
      id: 'offer-online-study',
      badge: '通信教育・映像授業',
      title: '高校入試対策・映像授業サービス枠（A8.net / バリューコマース等）',
      description:
        '過去問演習で見つかった苦手単元を短時間で復習できる中学生向けオンライン学習・映像授業のアフィリエイト枠です。',
      ctaLabel: '学習サービスを見る',
      affiliateUrl: '',
      placeholderNote: 'src/config/monetization.ts にアフィリエイトURLを設定すると有効化されます',
    },
    {
      id: 'offer-tutor',
      badge: '個別指導・家庭教師',
      title: '志望校別 オンライン家庭教師・個別指導枠（A8.net 等）',
      description:
        '記述問題や英作文・面接・小論文（推薦入試）の添削指導を受けたい受験生向けの個別指導紹介枠です。',
      ctaLabel: '無料体験・資料請求',
      affiliateUrl: '',
      placeholderNote: 'src/config/monetization.ts にアフィリエイトURLを設定すると有効化されます',
    },
    {
      id: 'offer-mock-exam',
      badge: '入試直前対策',
      title: '全県模試・志望校判定・問題集ストア枠',
      description:
        '公立・私立高校別の最新の出題傾向と合格ラインを把握できる全国模試・通信添削のアフィリエイト枠です。',
      ctaLabel: '対策講座の詳細',
      affiliateUrl: '',
      placeholderNote: 'src/config/monetization.ts にアフィリエイトURLを設定すると有効化されます',
    },
  ],
};

export const SITE_LEGAL_INFO = {
  siteName: '47都道府県 高校入試過去問ポータル＆アーカイブ',
  operatorName: 'SAKUMA',
  /** お問い合わせ用メールアドレスまたは Google フォーム URL を設定してください */
  contactEmail: '',
  contactFormUrl: '',
  lastUpdated: '2026年12月25日',
};
