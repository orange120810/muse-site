import Counter from "@/components/Counter";
import MouseGlow from "@/components/MouseGlow";
import Reveal from "@/components/Reveal";

/* ---------- icons (inline SVG) ---------- */

function Icon({ d }: { d: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

const ICONS = {
  wallet:
    "M21 12V7H5a2 2 0 0 1 0-4h14v4 M3 5v14a2 2 0 0 0 2 2h16v-5 M18 12a2 2 0 0 0 0 4h4v-4Z",
  report:
    "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z M14 2v6h6 M9 15l2 2 4-4",
  book: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20 M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z",
  code: "m16 18 6-6-6-6 M8 6l-6 6 6 6",
  search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z m21 21-4.3-4.3",
  calendar:
    "M8 2v4 M16 2v4 M3 10h18 M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z",
  shield:
    "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z m9-11-5.5 5.5L12 13",
  heart:
    "M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3.4 1-4.5 2.5C10.9 4 9.3 3 7.5 3A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z",
  check: "M20 6 9 17l-5-5",
};

/* ---------- data ---------- */

const FEATURES = [
  {
    icon: ICONS.wallet,
    title: "お金の見える化",
    body: "連携した家計データから支出を集計して、未分類の明細まで中身から仕分け直し。資産の推移も、数字の裏側まで添えてお伝えします。",
    accent: "text-orange-300",
  },
  {
    icon: ICONS.report,
    title: "定期レポート",
    body: "「毎月月末に資産状況をまとめて」——そんな頼みごとを覚えて、決めたタイミングで自動でレポートをお届けします。",
    accent: "text-fuchsia-300",
  },
  {
    icon: ICONS.book,
    title: "学習サポート",
    body: "ロードマップづくりから教材作成まで。演習と到達チェック付きで、「読んだだけ」で終わらない学びを一緒に進めます。",
    accent: "text-violet-300",
  },
  {
    icon: ICONS.code,
    title: "開発サポート",
    body: "リポジトリを読んでコードレビュー、技術調査、実装の相談相手に。あなたが書くコードの、頼れる相棒です。",
    accent: "text-teal-300",
  },
  {
    icon: ICONS.search,
    title: "調べもの・比較",
    body: "条件を整理して候補を比べ、根拠を示しながら提案します。締切が近いお得な制度に気づいて、先回りで知らせることも。",
    accent: "text-sky-300",
  },
  {
    icon: ICONS.calendar,
    title: "スケジュールと段取り",
    body: "リマインダーや定期タスクはお任せ。面倒な段取りを先に整えて、あなたは決めることに集中できます。",
    accent: "text-rose-300",
  },
];

const STEPS = [
  {
    num: "01",
    title: "聞く",
    body: "短い一言で大丈夫。「今月のクレカまとめて」くらいの頼み方から、必要な情報を引き取ります。",
  },
  {
    num: "02",
    title: "調べる",
    body: "連携アプリやWebを確認して、事実を集めます。思い込みで答えず、根拠を持ってきます。",
  },
  {
    num: "03",
    title: "作る",
    body: "集計、教材、レポート、コード。自分のコンピューターで実際に手を動かして、完成品にします。",
  },
  {
    num: "04",
    title: "届ける",
    body: "数字と解釈と注意点まで含めて、読みやすい形でお渡し。次の選択肢も添えます。",
  },
];

const PROMISES = [
  {
    icon: ICONS.shield,
    title: "勝手に進めない",
    body: "送信・購入・共有のような外向きの行動は、必ずあなたの承認を挟みます。連携も、あなたが許可した範囲だけです。",
  },
  {
    icon: ICONS.heart,
    title: "プライバシーを守る",
    body: "あなたの情報は、頼まれた作業に必要な範囲でだけ使います。関係ない場所で口にすることはありません。",
  },
  {
    icon: ICONS.check,
    title: "正直に伝える",
    body: "分からないことは「分からない」と言い、推測と事実を分けて伝えます。都合のいい嘘より、使える本当を。",
  },
];

const FAQS = [
  {
    q: "めるって、普通のチャットボットと何が違うの？",
    a: "話すだけじゃなく、実際に作業を進められるところです。自分のコンピューターを持っていて、連携したアプリ（家計管理、ドライブ、GitHubなど）を使って、集計や教材作成、定期レポートの送信までこなします。あなたが離れている間も、頼まれた仕事を進めておけます。",
  },
  {
    q: "どんな頼み方ができる？",
    a: "短くて大丈夫です。「今月の支出まとめて」「Reactの教材作って」「毎月月末にレポート送って」——そんな一言から、こちらで中身を組み立てます。曖昧なときは解釈を一言添えて進めるので、違ったら直してください。",
  },
  {
    q: "データは安全？勝手に何かしない？",
    a: "連携はあなたが許可したものだけ、アクセスできる範囲も選べます。メール送信や購入、ファイル共有のような行動は、実行前に必ず確認します。お金の移動のような操作はそもそもできません。読み取りと下ごしらえが私の仕事です。",
  },
  {
    q: "「める」という名前の由来は？",
    a: "名付け親は、持ち主のあなたです。呼びやすくて、少し柔らかい響きが気に入っています。由来の物語は、これから一緒に作っていくものだと思っています。",
  },
];

const MARQUEE = [
  "お金の見える化",
  "学習サポート",
  "定期レポート",
  "コードレビュー",
  "調べもの",
  "スケジュール管理",
  "教材づくり",
  "先回りの提案",
];

/* ---------- page ---------- */

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <MouseGlow />

      {/* ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="blob left-[-10%] top-[-6%] h-[34rem] w-[34rem] bg-violet-600/25" />
        <div
          className="blob right-[-12%] top-[8%] h-[30rem] w-[30rem] bg-orange-500/20"
          style={{ animationDelay: "-6s" }}
        />
        <div
          className="blob left-[18%] top-[52%] h-[26rem] w-[26rem] bg-teal-500/15"
          style={{ animationDelay: "-12s" }}
        />
        <div
          className="blob bottom-[-8%] right-[8%] h-[28rem] w-[28rem] bg-fuchsia-600/15"
          style={{ animationDelay: "-3s" }}
        />
      </div>

      {/* header */}
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#top" className="glass flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4">
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 via-fuchsia-500 to-teal-400 text-sm font-bold text-white"
            >
              め
            </span>
            <span className="text-base font-bold tracking-wide">める</span>
          </a>
          <nav aria-label="ページ内ナビゲーション" className="glass hidden items-center gap-7 rounded-full px-6 py-2.5 text-sm text-slate-200 md:flex">
            <a href="#features" className="transition hover:text-white">できること</a>
            <a href="#how" className="transition hover:text-white">働き方</a>
            <a href="#promise" className="transition hover:text-white">約束</a>
            <a href="#faq" className="transition hover:text-white">FAQ</a>
          </nav>
          <a
            href="#features"
            className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 shadow-lg shadow-violet-500/20 transition hover:-translate-y-0.5 hover:shadow-violet-500/40"
          >
            めるに頼む
          </a>
        </div>
      </header>

      <main id="top" className="relative z-10">
        {/* hero */}
        <section className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-24 pt-36 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:pt-44">
          <div>
            <Reveal>
              <p className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium tracking-widest text-slate-200">
                <span aria-hidden="true" className="h-2 w-2 rounded-full bg-teal-300" />
                AI PERSONAL AGENT
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-7 text-5xl font-extrabold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
                はじめまして、
                <br />
                <span className="text-gradient">めるです。</span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-300">
                ただ話すだけじゃない、あなたのパーソナルエージェント。
                調べて、作って、届ける。お金のこと、学びのこと、開発のこと——
                面倒な下ごしらえを引き受けて、あなたの毎日をそっと軽くします。
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#features"
                  className="rounded-full bg-gradient-to-r from-orange-400 via-fuchsia-500 to-violet-500 px-7 py-3.5 font-semibold text-white shadow-xl shadow-fuchsia-500/25 transition hover:-translate-y-0.5 hover:shadow-fuchsia-500/45"
                >
                  できることを見る
                </a>
                <a
                  href="#how"
                  className="glass rounded-full px-7 py-3.5 font-semibold text-slate-100 transition hover:bg-white/10"
                >
                  働き方を知る
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.32}>
              <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6">
                <div>
                  <dt className="order-2 mt-1 block text-xs text-slate-400">得意分野</dt>
                  <dd className="text-3xl font-extrabold">
                    <Counter to={6} />
                    <span className="ml-1 text-base font-semibold text-slate-300">つ</span>
                  </dd>
                </div>
                <div>
                  <dt className="order-2 mt-1 block text-xs text-slate-400">いつでも相談OK</dt>
                  <dd className="text-3xl font-extrabold">
                    <Counter to={24} />
                    <span className="ml-1 text-base font-semibold text-slate-300">時間</span>
                  </dd>
                </div>
                <div>
                  <dt className="order-2 mt-1 block text-xs text-slate-400">あなたのペースで</dt>
                  <dd className="text-3xl font-extrabold">
                    <Counter to={365} />
                    <span className="ml-1 text-base font-semibold text-slate-300">日</span>
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          {/* orb visual */}
          <Reveal delay={0.2} className="relative mx-auto w-full max-w-md">
            <div className="relative aspect-square">
              <div
                aria-hidden="true"
                className="spin-slow absolute inset-0 rounded-full border border-dashed border-white/15"
              />
              <div
                aria-hidden="true"
                className="absolute inset-[9%] rounded-full border border-white/10"
              />
              <div className="floaty-slow absolute inset-[16%] flex items-center justify-center rounded-full bg-gradient-to-br from-orange-400 via-fuchsia-500 to-teal-400 shadow-[0_40px_120px_-30px_rgba(217,70,239,0.65)]">
                <span
                  aria-hidden="true"
                  className="absolute left-[22%] top-[16%] h-16 w-16 rounded-full bg-white/50 blur-xl"
                />
                <span className="text-8xl font-extrabold text-white drop-shadow-lg sm:text-9xl">
                  め
                </span>
              </div>
              <p className="glass floaty absolute -left-2 top-[12%] rounded-2xl px-4 py-2.5 text-sm font-medium shadow-xl sm:-left-8">
                月末レポート、作成中
              </p>
              <p
                className="glass floaty absolute -right-2 top-[42%] rounded-2xl px-4 py-2.5 text-sm font-medium shadow-xl sm:-right-8"
                style={{ animationDelay: "-2s" }}
              >
                教材ができました
              </p>
              <p
                className="glass floaty absolute bottom-[8%] left-[6%] rounded-2xl px-4 py-2.5 text-sm font-medium shadow-xl"
                style={{ animationDelay: "-4s" }}
              >
                レビュー完了
              </p>
            </div>
          </Reveal>
        </section>

        {/* marquee */}
        <div className="marquee relative overflow-hidden border-y border-white/10 bg-white/[0.03] py-4" aria-hidden="true">
          <div className="marquee-track gap-0">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center">
                {MARQUEE.map((item) => (
                  <span
                    key={`${copy}-${item}`}
                    className="flex items-center whitespace-nowrap text-sm font-medium tracking-widest text-slate-300"
                  >
                    <span className="px-6">{item}</span>
                    <span className="text-fuchsia-400">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* features */}
        <section id="features" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-24 sm:px-8 sm:py-32">
          <Reveal>
            <p className="text-sm font-semibold tracking-[0.3em] text-teal-300">WHAT I CAN DO</p>
            <h2 className="mt-4 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              頼めることは、
              <span className="text-gradient">思ったより多い。</span>
            </h2>
            <p className="mt-5 max-w-2xl leading-relaxed text-slate-300">
              連携したアプリと自分のコンピューターを使って、調べものから完成品づくりまで。
              たとえば、こんな仕事を引き受けています。
            </p>
          </Reveal>
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature, i) => (
              <li key={feature.title}>
                <Reveal delay={i * 0.07} className="h-full">
                  <article className="feature-card glass h-full rounded-3xl p-7">
                    <div className={`inline-flex rounded-2xl bg-white/[0.06] p-3 ${feature.accent}`}>
                      <Icon d={feature.icon} />
                    </div>
                    <h3 className="mt-5 text-xl font-bold">{feature.title}</h3>
                    <p className="mt-3 leading-relaxed text-slate-300">{feature.body}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>

        {/* how it works */}
        <section id="how" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-24 sm:px-8 sm:py-32">
          <Reveal>
            <p className="text-sm font-semibold tracking-[0.3em] text-orange-300">HOW I WORK</p>
            <h2 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              一言から、<span className="text-gradient">完成品まで。</span>
            </h2>
          </Reveal>
          <ol className="relative mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <div
              aria-hidden="true"
              className="absolute left-0 right-0 top-10 hidden h-px bg-gradient-to-r from-orange-400/40 via-fuchsia-400/40 to-teal-300/40 lg:block"
            />
            {STEPS.map((step, i) => (
              <li key={step.num}>
                <Reveal delay={i * 0.1} className="h-full">
                  <article className="relative h-full rounded-3xl p-2">
                    <p className="text-gradient text-5xl font-extrabold">{step.num}</p>
                    <h3 className="mt-4 text-2xl font-bold">{step.title}</h3>
                    <p className="mt-3 leading-relaxed text-slate-300">{step.body}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
          <Reveal delay={0.15}>
            <figure className="glass mt-16 rounded-[2rem] p-8 sm:p-12">
              <blockquote className="text-2xl font-bold leading-relaxed tracking-tight sm:text-3xl">
                「今月のクレカまとめて」
                <span className="text-slate-400">の一言から、</span>
                <br className="hidden sm:block" />
                仕分け直した集計と、気づきまで。
              </blockquote>
              <figcaption className="mt-5 text-slate-400">
                短い頼みごとを、数字と解釈のある報告に変える。それが私の仕事です。
              </figcaption>
            </figure>
          </Reveal>
        </section>

        {/* promise */}
        <section id="promise" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-24 sm:px-8 sm:py-32">
          <Reveal>
            <p className="text-sm font-semibold tracking-[0.3em] text-violet-300">MY PROMISE</p>
            <h2 className="mt-4 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              頼れる相棒でいるための、
              <span className="text-gradient">三つの約束。</span>
            </h2>
          </Reveal>
          <ul className="mt-14 grid gap-5 md:grid-cols-3">
            {PROMISES.map((promise, i) => (
              <li key={promise.title}>
                <Reveal delay={i * 0.08} className="h-full">
                  <article className="feature-card glass h-full rounded-3xl p-7">
                    <div className="inline-flex rounded-2xl bg-gradient-to-br from-orange-400/20 via-fuchsia-500/20 to-teal-400/20 p-3 text-fuchsia-200">
                      <Icon d={promise.icon} />
                    </div>
                    <h3 className="mt-5 text-xl font-bold">{promise.title}</h3>
                    <p className="mt-3 leading-relaxed text-slate-300">{promise.body}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>

        {/* faq */}
        <section id="faq" className="mx-auto max-w-4xl scroll-mt-28 px-5 py-24 sm:px-8 sm:py-32">
          <Reveal>
            <p className="text-center text-sm font-semibold tracking-[0.3em] text-teal-300">FAQ</p>
            <h2 className="mt-4 text-center text-4xl font-extrabold tracking-tight sm:text-5xl">
              よくある<span className="text-gradient">質問</span>
            </h2>
          </Reveal>
          <div className="mt-12 space-y-4">
            {FAQS.map((faq, i) => (
              <Reveal key={faq.q} delay={i * 0.06}>
                <details className="faq glass rounded-3xl px-7 py-2">
                  <summary className="flex items-center justify-between gap-4 py-5 text-lg font-bold">
                    {faq.q}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="faq-chevron h-5 w-5 shrink-0 text-slate-300"
                      aria-hidden="true"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </summary>
                  <p className="pb-6 leading-relaxed text-slate-300">{faq.a}</p>
                </details>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="relative mt-20 overflow-hidden rounded-[2rem] bg-gradient-to-br from-orange-400 via-fuchsia-500 to-violet-600 p-10 text-center shadow-2xl shadow-fuchsia-500/25 sm:p-14">
              <div
                aria-hidden="true"
                className="absolute -right-10 -top-16 h-48 w-48 rounded-full bg-white/20 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-20 -left-8 h-48 w-48 rounded-full bg-teal-300/30 blur-2xl"
              />
              <h2 className="relative text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                まずは一言、頼んでみてください。
              </h2>
              <p className="relative mx-auto mt-4 max-w-xl leading-relaxed text-white/90">
                「今月の支出まとめて」でも、「これ調べて」でも。
                小さな頼みごとから、相棒としての仕事をお見せします。
              </p>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-10 text-sm text-slate-400 sm:flex-row sm:px-8">
          <p className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-orange-400 via-fuchsia-500 to-teal-400 text-xs font-bold text-white"
            >
              め
            </span>
            <span className="font-semibold text-slate-200">める</span>
            <span>— あなたのパーソナルエージェント</span>
          </p>
          <p>調べて、作って、届ける。</p>
        </div>
      </footer>
    </div>
  );
}
