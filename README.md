<p align="center"><img src="docs/cover.png" alt="Waitlist Referral: Waitlist pages where every signup gets a referral link." width="100%"></p>

# Waitlist Referral

**Waitlist pages where every signup gets a referral link.** Open-source, self-hosted alternative to GetWaitlist / LaunchList.

登録した人に紹介リンクを渡せる、事前登録ページのアプリです。GetWaitlist・LaunchListの代わりに、自分の環境で動かせるオープンソースです。

[![CI](https://github.com/postcabinets-jp/waitlist-referral/actions/workflows/ci.yml/badge.svg)](https://github.com/postcabinets-jp/waitlist-referral/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-111111)](LICENSE)
![TypeScript](https://img.shields.io/badge/TypeScript-111111?logo=typescript&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-111111?logo=nextdotjs&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-111111?logo=supabase&logoColor=white)

[English](#english) · [日本語](#日本語)

## English

> **Early stage.** This app has not had a security review. Try it, fork it, and build on it, but don't store real customer data in it yet.

### What it does

- **Waitlist pages** — publish a signup page in one of three templates
- **Referral links** — every subscriber gets a unique link, and signups through it are counted
- **Status page** — subscribers see their position, referral count and rewards
- **Milestones** — define rewards unlocked at a number of referrals
- **Analytics** — daily signups and referrals on a chart
- **Export** — download subscribers as CSV or JSON
- **Sign-in** — email and password or Google, with password reset

### Not built yet

- **Embed on other sites** — the snippet exists, but X-Frame-Options DENY on every route blocks the iframe
- **Rate limiting on signups** — not implemented
- **Reward delivery** — milestones are displayed only; nothing notifies or fulfills them

### Run it locally

You need Node.js 22 and a [Supabase](https://supabase.com) project.

1. Clone and install.

   ```bash
   git clone https://github.com/postcabinets-jp/waitlist-referral.git
   cd waitlist-referral
   npm install
   ```

2. Run the migrations in the Supabase SQL editor, in this order.

   - `supabase/migrations/20260101000001_initial_schema.sql`
   - `supabase/migrations/20260101000002_rpc_functions.sql`

3. Create `.env.local`.

   ```bash
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. Start the app and open http://localhost:3000.

   ```bash
   npm run dev
   ```

To use Google sign-in, enable the Google provider in Supabase Auth and add your redirect URLs.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fpostcabinets-jp%2Fwaitlist-referral&env=NEXT_PUBLIC_SUPABASE_URL,NEXT_PUBLIC_SUPABASE_ANON_KEY,SUPABASE_SERVICE_ROLE_KEY,NEXT_PUBLIC_APP_URL&project-name=waitlist-referral)

### Stack and tests

Next.js 16 · React 19 · TypeScript 5 · Supabase · Tailwind CSS 4 · shadcn/ui · Zod 4 · Vitest 4

`npm test` runs unit tests for input validation. There are no end-to-end tests yet.

## 日本語

> **開発の初期段階です。** セキュリティの専門的な確認は受けていません。試用や改造は自由ですが、実際の顧客データはまだ入れないでください。

### できること

- **登録ページ**: 3種類のデザインから選んで公開
- **紹介リンク**: 登録者ごとに専用URLを発行し紹介数を数える
- **状況ページ**: 登録順、紹介数、特典を確認できる
- **紹介特典**: 紹介人数ごとの特典を設定
- **分析**: 日ごとの登録と紹介をグラフで表示
- **書き出し**: 登録者をCSVかJSONで保存
- **ログイン**: メールとパスワード、またはGoogle。再設定あり

### まだできないこと

- **他サイトへの埋め込み**: 全ページのX-Frame-Options DENYでiframeが表示されない
- **登録の回数制限**: 未実装です
- **特典の付与**: 表示だけで通知や配布の処理はない

### 手元で動かす

Node.js 22と[Supabase](https://supabase.com)のプロジェクトが必要です。

1. コードを取得して、必要なパッケージを入れます。

   ```bash
   git clone https://github.com/postcabinets-jp/waitlist-referral.git
   cd waitlist-referral
   npm install
   ```

2. SupabaseのSQLエディタで、次のファイルを上から順に実行します。

   - `supabase/migrations/20260101000001_initial_schema.sql`
   - `supabase/migrations/20260101000002_rpc_functions.sql`

3. 上の英語の手順3と同じ内容で`.env.local`を作ります。

4. `npm run dev`で起動し、http://localhost:3000 を開きます。

Googleログインを使うときは、Supabase AuthでGoogleを有効にし、戻り先のURLを登録します。

`npm test`で入力チェックの単体テストが動きます。画面を通したテストはまだありません。

## License

[MIT](LICENSE)

---

Built by [POSTCABINETS](https://post-cabinets.com) in Osaka, Japan. More projects: [github.com/postcabinets-jp](https://github.com/postcabinets-jp)
