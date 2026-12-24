import type { Metadata } from "next";
import type { Copy, Lang } from "./i18n";
import { pageMetadata } from "./seo";

/**
 * The privacy policy for "Claude Code GSC", the OAuth client I use to read my
 * own Search Console data from Claude Code.
 *
 * Google asks for a public policy URL before an OAuth app can leave testing,
 * and nothing else on the site needs one — so the page is noindex, and is
 * left out of the nav and the sitemap on purpose.
 */
export const GSC_PRIVACY_PATH = "/tools/gsc/privacy";

export const gscPrivacy = {
  updated: "2026-12-24",
  lede: {
    en: "How “Claude Code GSC”, a tool I run for my own use, handles data from Google Search Console.",
    ja: "自分用に使っているツール「Claude Code GSC」が、Google Search Console のデータをどう扱うかを説明するページです。",
  },
  updatedLabel: { en: "LAST UPDATED", ja: "最終更新日" },
  contactLabel: { en: "CONTACT", ja: "お問い合わせ" },
};

export type PolicySection = { title: Copy; body: Copy[] };

export const gscPrivacySections: PolicySection[] = [
  {
    title: { en: "What the tool is", ja: "このツールについて" },
    body: [
      {
        en: "Claude Code GSC connects Claude Code, an AI tool made by Anthropic, to Google Search Console so that I can check the search performance of sites I manage. I am its only user. It is not offered to the public.",
        ja: "Claude Code GSC は、Anthropic の AI ツール Claude Code を Google Search Console に接続し、管理しているサイトの検索結果での状況を確認するためのツールです。利用者は運営者本人だけで、一般には提供していません。",
      },
    ],
  },
  {
    title: { en: "Data it reads", ja: "取得するデータ" },
    body: [
      {
        en: "With the permission of the Google account that signs in, it reads the list of Search Console properties that account can view, the account's permission level on each, and their search performance: queries, pages, countries, devices, dates, clicks, impressions, click-through rate and average position.",
        ja: "ログインした Google アカウントの許可を得て、そのアカウントで閲覧できる Search Console のプロパティの一覧と権限の種類、検索パフォーマンスのデータ（検索キーワード、ページ、国、デバイス、日付、クリック数、表示回数、クリック率、平均掲載順位）を取得します。",
      },
      {
        en: "It asks for read-only access (webmasters.readonly). It cannot change anything in Search Console, and it does not read Gmail, Google Drive or any other Google service.",
        ja: "使用する権限は読み取り専用（webmasters.readonly）です。Search Console の設定を変更することはできません。Gmail や Google ドライブなど、ほかの Google サービスのデータは取得しません。",
      },
    ],
  },
  {
    title: { en: "How the data is used", ja: "利用目的" },
    body: [
      {
        en: "The data is used only to analyse and improve the search performance of the sites I manage. It is not used for advertising and is not sold.",
        ja: "取得したデータは、管理しているサイトの検索状況の分析と改善にだけ使用します。広告には使用せず、販売もしません。",
      },
    ],
  },
  {
    title: { en: "Who else receives it", ja: "外部への送信" },
    body: [
      {
        en: "To produce an answer, the data is sent to Anthropic, the provider of Claude, and is handled there under Anthropic's own terms and privacy policy.",
        ja: "回答を作成するため、取得したデータは Claude の提供元である Anthropic に送信され、同社の規約とプライバシーポリシーに従って取り扱われます。",
      },
      {
        en: "Results may be shared with the owner of the site they concern. Otherwise the data is not given to third parties, except where the law requires it.",
        ja: "分析結果は、対象サイトの運営者に共有することがあります。そのほかは、法令に基づく場合を除き、第三者に提供しません。",
      },
    ],
  },
  {
    title: { en: "Storage and deletion", ja: "保存と削除" },
    body: [
      {
        en: "Sign-in credentials and records of past sessions are kept on my own computers. This website neither receives nor stores Search Console data.",
        ja: "ログインに使う認証情報と過去の作業記録は、運営者自身のコンピューターに保存します。このウェブサイトが Search Console のデータを受け取ったり、保存したりすることはありません。",
      },
      {
        en: "Access can be withdrawn at any time from the third-party connections page of the Google Account. To ask for data to be deleted, use the contact page below.",
        ja: "アクセスの許可は、Google アカウントの「サードパーティ製のアプリとサービス」からいつでも取り消せます。データの削除を希望される場合は、下記のお問い合わせページからご連絡ください。",
      },
    ],
  },
  {
    title: { en: "Google's policy, and changes", ja: "Google のポリシーと改定" },
    body: [
      {
        en: "Data received from Google APIs is handled in line with the Google API Services User Data Policy. If the way the tool handles data changes, this page and the date above will be updated.",
        ja: "Google API から受け取ったデータは、「Google API サービスのユーザーデータに関するポリシー」に従って取り扱います。取り扱いを変更したときは、このページの内容と最終更新日を更新します。",
      },
    ],
  },
];

export function gscPrivacyMetadata(lang: Lang): Metadata {
  return {
    ...pageMetadata({
      lang,
      path: GSC_PRIVACY_PATH,
      title: { en: "Privacy policy — Claude Code GSC", ja: "プライバシーポリシー — Claude Code GSC" },
      description: gscPrivacy.lede,
    }),
    robots: { index: false, follow: true },
  };
}
