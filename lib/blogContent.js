// microCMSの記事本文を表示前に整える
// （microCMS側で記事を直せるまでの差し替えと、記事内CSSの範囲限定）

// 記事IDごとの文言の差し替え [置き換え前, 置き換え後]
const TEXT_REPLACEMENTS = {
  zbrr0tn8cr: [
    ["制作費¥0・月額9,800円からはじめませんか？", "制作費20,000円（税込）からはじめませんか？"],
    [
      "Rumisenseは制作費無料・修正最短24時間対応。",
      "Rumisenseは、1ページのホームページを制作費20,000円（税込・1回のみ）でお作りします。公開後の修正は、月額5,000円（税込）のサポートで選べます。",
    ],
  ],
  zz2isdgh9iq: [
    ["SEOを意識したホームページ、制作費¥0から。", "SEOを意識したホームページ、制作費20,000円（税込）から。"],
    ["制作費¥0・月額9,800円〜で", "制作費20,000円（税込）で"],
  ],
};

// 表記ゆれ（HTMLエンティティ・全角半角）も同じ文字として扱う
const CHAR_VARIANTS = {
  "¥": "(?:¥|￥|&yen;|&#165;|&#xa5;)",
  "〜": "(?:〜|～|&#12316;|&#65374;)",
};

const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// 文字と文字の間にHTMLタグや改行が入っていても一致する正規表現を作る
function looseRegExp(text) {
  const gap = "(?:<[^>]*>|\\s)*";
  return new RegExp([...text].map((c) => CHAR_VARIANTS[c] ?? escapeRegExp(c)).join(gap), "gi");
}

function applyTextReplacements(id, html) {
  return (TEXT_REPLACEMENTS[id] || []).reduce(
    (out, [from, to]) =>
      // 一致部分に含まれていたタグは後ろに残して、タグの対応を崩さない
      out.replace(looseRegExp(from), (m) => to + (m.match(/<[^>]*>/g) || []).join("")),
    html
  );
}

// 記事にHTML文書まるごと（<html><head><body>）が入っている場合、<style>以外の外枠を外す
function stripDocumentWrapper(html) {
  return html
    .replace(/<!DOCTYPE[^>]*>/gi, "")
    .replace(/<head\b[^>]*>([\s\S]*?)<\/head>/gi, (_, inner) => (inner.match(/<style\b[\s\S]*?<\/style>/gi) || []).join("\n"))
    .replace(/<\/?(?:html|body)\b[^>]*>/gi, "");
}

// 記事内の<style>を .blog-content の中だけに効くようにする
function scopeStyles(html) {
  return html.replace(/<style\b([^>]*)>([\s\S]*?)<\/style>/gi, (_, attrs, css) => {
    const imports = [];
    const body = css
      .replace(/@import\s+(?:url\(\s*(?:'[^']*'|"[^"]*"|[^)]*)\s*\)|'[^']*'|"[^"]*")[^;]*;/g, (m) => {
        imports.push(m);
        return "";
      })
      // :root / html / body 向けの指定は記事の枠（:scope）に向ける
      .replace(/(^|[{},\s])(?::root|html|body)(?=\s*[{,:.[>~+\s])/g, "$1:scope");
    return `<style${attrs}>${imports.join("\n")}\n@scope (.blog-content) {\n${body}\n}</style>`;
  });
}

export function prepareBlogHtml(id, html) {
  if (!html) return "";
  return scopeStyles(stripDocumentWrapper(applyTextReplacements(id, html)));
}

// meta description 用のテキスト（<style>の中身は含めない）
export function blogPlainText(id, html) {
  return prepareBlogHtml(id, html)
    .replace(/<style\b[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, "")
    .replace(/\s+/g, " ")
    .trim();
}
