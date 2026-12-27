"use client";
import Nav from "../../components/Nav";
import Footer from "../../components/Footer";

const services = [
  {
    num: "01",
    title: "Production",
    tag: "1回のみ",
    pages: "制作費",
    desc: "ホームページ・LPの制作費です。お支払いは1回だけです。",
    price: "¥20,000",
    sub: "制作費（1回のみ・税込）",
    highlight: true,
    items: ["1ページのホームページ制作", "公開前の修正3回まで", "スマホ対応", "お問い合わせフォーム", "ドメインの接続設定"],
  },
  {
    num: "02",
    title: "Support",
    tag: "任意",
    pages: "月額サポート",
    desc: "公開後の修正をお任せいただけます。つけるかどうかは自由です。",
    price: "¥5,000",
    sub: "月額（税込）",
    items: ["つけるかどうかは自由", "修正は月3回まで", "最低契約期間3ヶ月"],
  },
];

export default function WebServicePage() {
  return (
    <main className="min-h-screen bg-white text-[#1a1a1a] font-[family-name:var(--font-noto-sans-jp)]">
      <Nav />

      {/* Hero */}
      <section className="relative h-[320px] md:h-[380px] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/Gemini_Generated_Image_5q6xg65q6xg65q6x.png"
            alt=""
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1a2f5e] via-[#1a2f5e]/80 to-transparent" />
        </div>
        <div className="relative z-10 px-6 md:px-16 w-full">
          <div className="max-w-5xl mx-auto">
            <p className="text-xs tracking-[0.5em] text-white/30 mb-4">WEB PRODUCTION</p>
            <h1 className="text-5xl md:text-7xl font-[family-name:var(--font-cormorant)] font-light text-white mb-4">
              HP・LP制作
            </h1>
            <p className="text-sm text-white/60 leading-8">制作費2万円（税込）。<br className="md:hidden" />修正サポートは月額5,000円（税込）で選べます。</p>
          </div>
        </div>
      </section>

      {/* Plans */}
      <section className="py-20 md:py-28 px-6 md:px-16 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="mb-14">
            <p className="text-[10px] tracking-[0.6em] text-[#bbb] mb-4">PLAN</p>
            <h2 className="text-4xl font-[family-name:var(--font-cormorant)] font-light">料金</h2>
            <p className="text-xs text-[#999] mt-3 leading-7">制作費2万円（税込・1回のみ）<br className="md:hidden" /> / 修正サポートは月額5,000円（税込）で選べます</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 border border-[#e8e8e8]">
            {services.map((s) => (
              <div
                key={s.num}
                className={`p-8 md:p-10 flex flex-col border-b md:border-b-0 md:border-r border-[#e8e8e8] last:border-0 ${
                  s.highlight ? "bg-[#1a2f5e] text-white" : "bg-white"
                }`}
              >
                <div className="flex justify-between items-start mb-8">
                  <p className={`text-xs tracking-widest font-[family-name:var(--font-cormorant)] ${s.highlight ? "text-white/25" : "text-[#ddd]"}`}>
                    {s.num}
                  </p>
                  <span className={`text-[10px] tracking-widest px-2 py-1 ${s.highlight ? "bg-white/10 text-white/70" : "bg-[#1a2f5e] text-white"}`}>
                    {s.tag}
                  </span>
                </div>
                <h3 className="text-3xl font-[family-name:var(--font-cormorant)] font-light mb-2">{s.title}</h3>
                <p className={`text-[11px] tracking-widest mb-5 ${s.highlight ? "text-white/40" : "text-[#bbb]"}`}>{s.pages}</p>
                <p className={`text-sm leading-7 mb-8 ${s.highlight ? "text-white/60" : "text-[#666]"}`}>{s.desc}</p>
                <div className="mt-auto">
                  <p className={`text-6xl font-[family-name:var(--font-cormorant)] mb-1 ${s.highlight ? "text-white" : "text-[#1a2f5e]"}`}>
                    {s.price}
                  </p>
                  <p className={`text-xs mb-8 ${s.highlight ? "text-white/35" : "text-[#bbb]"}`}>{s.sub}</p>
                  <ul className={`space-y-3 border-t pt-7 ${s.highlight ? "border-white/10" : "border-[#ececec]"}`}>
                    {s.items.map((item) => (
                      <li key={item} className={`text-xs flex items-center gap-3 ${s.highlight ? "text-white/55" : "text-[#666]"}`}>
                        <span className={`text-[8px] ${s.highlight ? "text-white/30" : "text-[#1a2f5e]"}`}>●</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Note */}
      <section className="py-12 md:py-16 px-6 md:px-16 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="border-l border-[#e8e8e8] pl-6 md:pl-10">
            <p className="text-[10px] tracking-[0.4em] text-[#bbb] mb-5">NOTE</p>
            <ul className="space-y-4">
              {[
                "制作費は2万円（税込・1回のみ）です",
                "月額サポート（月額5,000円・税込）はつけるかどうかを選べます。最低契約期間は3ヶ月です",
                "月額サポートの修正は月3回まで。内容をまとめてご提出いただければ1回のカウントです",
                "ページや機能の追加は別途お見積りです",
                "サーバー費用はかかりません。ドメインの取得・更新費用のみお客様負担となります",
                "詳細はお気軽にご相談ください",
              ].map((note, i) => (
                <li key={i} className="text-xs text-[#999] leading-7">
                  — {note}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-36 text-center px-6 bg-[#f8f8f8]">
        <p className="text-[10px] tracking-[0.6em] text-[#bbb] mb-8">FREE CONSULTATION</p>
        <h3 className="text-3xl md:text-4xl font-[family-name:var(--font-cormorant)] font-light mb-5 leading-snug">
          まずは無料でご相談ください
        </h3>
        <p className="text-sm text-[#888] mb-12 leading-9">
          サポートが必要か、どんなサイトが必要か。<br />
          一緒に考えるところから始めます。
        </p>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <a href="/contact" className="bg-[#1a2f5e] text-white text-xs tracking-widest px-12 md:px-16 py-4 hover:bg-[#0f1e3d] transition-colors inline-block">
            無料相談を予約する →
          </a>
          <a href="/contact" className="border border-[#1a2f5e] text-[#1a2f5e] text-xs tracking-widest px-12 md:px-16 py-4 hover:bg-[#1a2f5e] hover:text-white transition-colors inline-block">
            無料で見本を作ります →
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
