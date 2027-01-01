import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import cover from "../../docs/cover.png";

const repo = "https://github.com/postcabinets-jp/waitlist-referral";

// On the public project page there is no database behind the app, so sign-in is hidden.
const isProjectPage = process.env.VERCEL_PROJECT_PRODUCTION_URL === "waitlist-referral.vercel.app";

const features = [
  {
    "en": [
      "Waitlist pages",
      "Publish a signup page in one of three templates"
    ],
    "ja": [
      "登録ページ",
      "3種類のデザインから選んで公開"
    ]
  },
  {
    "en": [
      "Referral links",
      "Every subscriber gets a unique link, and signups through it are counted"
    ],
    "ja": [
      "紹介リンク",
      "登録者ごとに専用URLを発行し紹介数を数える"
    ]
  },
  {
    "en": [
      "Status page",
      "Subscribers see their position, referral count and rewards"
    ],
    "ja": [
      "状況ページ",
      "登録順、紹介数、特典を確認できる"
    ]
  },
  {
    "en": [
      "Milestones",
      "Define rewards unlocked at a number of referrals"
    ],
    "ja": [
      "紹介特典",
      "紹介人数ごとの特典を設定"
    ]
  },
  {
    "en": [
      "Analytics",
      "Daily signups and referrals on a chart"
    ],
    "ja": [
      "分析",
      "日ごとの登録と紹介をグラフで表示"
    ]
  },
  {
    "en": [
      "Export",
      "Download subscribers as CSV or JSON"
    ],
    "ja": [
      "書き出し",
      "登録者をCSVかJSONで保存"
    ]
  },
  {
    "en": [
      "Sign-in",
      "Email and password or Google, with password reset"
    ],
    "ja": [
      "ログイン",
      "メールとパスワード、またはGoogle。再設定あり"
    ]
  }
];

export const metadata: Metadata = {
  title: "Waitlist Referral | POSTCABINETS",
  description: "Waitlist pages where every signup gets a referral link. 登録した人に紹介リンクを渡せる、事前登録ページのアプリです。",
};

export default function Home() {
  return (
    <div lang="en" className="min-h-screen bg-white text-neutral-950">
      <header className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
        <span className="text-base font-bold">Waitlist Referral</span>
        <nav className="flex items-center gap-5 text-sm font-medium">
          <a href={repo} className="hover:underline">GitHub</a>
          {!isProjectPage && <Link href="/login" className="hover:underline">Sign in / ログイン</Link>}
        </nav>
      </header>

      <main className="mx-auto max-w-5xl px-5 pb-20">
        <section className="py-10 sm:py-16">
          <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl">Waitlist pages where every signup gets a referral link.</h1>
          <p lang="ja" className="mt-5 max-w-2xl text-lg leading-relaxed text-neutral-800">登録した人に紹介リンクを渡せる、事前登録ページのアプリです。</p>
          <p className="mt-5 text-sm text-neutral-700">Open-source, self-hosted alternative to GetWaitlist / LaunchList</p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm font-semibold">
            <a href={`${repo}#run-it-locally`} className="rounded-lg bg-neutral-950 px-5 py-3 text-white hover:bg-neutral-800">
              Run your own copy / 自分の環境で動かす
            </a>
            {!isProjectPage && (
              <Link href="/register" className="rounded-lg border border-neutral-400 px-5 py-3 hover:bg-neutral-100">
                Create an account / アカウント作成
              </Link>
            )}
          </div>
          <Image src={cover} alt="" priority sizes="(min-width: 1024px) 984px, 100vw" className="mt-12 h-auto w-full rounded-2xl" />
        </section>

        <section>
          <h2 className="text-2xl font-bold">What it does / できること</h2>
          <List items={features} />
        </section>

        <p className="mt-14 border-t border-neutral-300 pt-6 text-sm leading-relaxed text-neutral-800">
          Early stage: this app has not had a security review, so don&apos;t store real customer data in it yet.
          The <a href={`${repo}#readme`} className="font-semibold underline">README</a> lists what isn&apos;t built yet.
          <br />
          <span lang="ja">開発の初期段階です。セキュリティの専門的な確認は受けていないので、実際の顧客データはまだ入れないでください。まだできないことはREADMEに書いています。</span>
        </p>
      </main>

      <footer className="border-t border-neutral-300">
        <div className="mx-auto flex max-w-5xl flex-wrap justify-between gap-3 px-5 py-6 text-sm">
          <a href="https://post-cabinets.com" className="font-semibold hover:underline">POSTCABINETS</a>
          <a href={`${repo}/blob/main/LICENSE`} className="hover:underline">MIT License</a>
        </div>
      </footer>
    </div>
  );
}

function List({ items }: { items: typeof features }) {
  return (
    <ul className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.en[0]} className="border-t border-neutral-300 pt-4">
          <h3 className="font-semibold">
            {item.en[0]} <span lang="ja" className="font-medium text-neutral-700">/ {item.ja[0]}</span>
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-neutral-800">{item.en[1]}</p>
          <p lang="ja" className="text-sm leading-relaxed text-neutral-800">{item.ja[1]}</p>
        </li>
      ))}
    </ul>
  );
}
