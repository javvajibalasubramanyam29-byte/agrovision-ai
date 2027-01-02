// Zero-dependency static prerenderer for AgroVision AI SEO guide pages.
// Runs right after `vite build` to emit crawlable static HTML with unique
// <title>, <meta name="description">, <link rel="canonical">, a single <h1>,
// and the full English + Telugu article text inside <div id="root">.
// React mounts over #root cleanly when JavaScript loads in the browser.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GUIDE_UI, KVK_FALLBACK } from "../src/data/treatmentGuide.js";
import {
  GUIDE_ENTRIES,
  PAGE_SEO_META,
  SITE_ORIGIN,
  getGuideSeoMeta,
} from "../src/data/guideSlugs.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, "..", "dist");
const baseHtmlPath = path.join(distDir, "index.html");

if (!fs.existsSync(baseHtmlPath)) {
  throw new Error(`dist/index.html not found at ${baseHtmlPath}. Run vite build first.`);
}

const baseHtml = fs.readFileSync(baseHtmlPath, "utf8");

function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function injectHeadMeta(html, { title, description, canonicalUrl }) {
  let out = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${esc(title)}</title>`
  );

  if (/<meta\s+name="description"[^>]*>/i.test(out)) {
    out = out.replace(
      /<meta\s+name="description"[^>]*>/i,
      `<meta name="description" content="${esc(description)}" />`
    );
  } else {
    out = out.replace(
      /<\/head>/i,
      `    <meta name="description" content="${esc(description)}" />\n  </head>`
    );
  }

  const canonicalTag = `<link rel="canonical" href="${esc(canonicalUrl)}" />`;
  if (/<link\s+rel="canonical"[^>]*>/i.test(out)) {
    out = out.replace(/<link\s+rel="canonical"[^>]*>/i, canonicalTag);
  } else {
    out = out.replace(/<\/head>/i, `    ${canonicalTag}\n  </head>`);
  }

  return out;
}

function injectRootContent(html, innerHtml) {
  return html.replace(
    /<div id="root"><\/div>/i,
    `<div id="root">${innerHtml}</div>`
  );
}

function renderLangBlocks(guide, lang, headingTag = "h2") {
  const ui = GUIDE_UI[lang];
  const fallback = KVK_FALLBACK[lang];
  const h = headingTag;
  const hs = headingTag === "h2" ? "h3" : "h4";

  const medsHtml = (guide.medicines || [])
    .map(
      (med) => `
      <article class="guide-med-card">
        <${hs}>${esc(med.name)}</${hs}>
        <dl>
          <dt>${esc(ui.medLabels.purpose)}</dt><dd>${esc(med.purpose?.[lang] || med.purpose?.en || "")}</dd>
          <dt>${esc(ui.medLabels.approvedFor)}</dt><dd>${esc(med.approvedFor?.[lang] || med.approvedFor?.en || "")}</dd>
          <dt>${esc(ui.medLabels.guidance)}</dt><dd>${esc(med.guidance?.[lang] || med.guidance?.en || "")}</dd>
          <dt>${esc(ui.medLabels.phi)}</dt><dd>${esc(med.phi?.[lang] || med.phi?.en || "")}</dd>
          <dt>${esc(ui.medLabels.precautions)}</dt><dd>${esc(med.precautions?.[lang] || med.precautions?.en || "")}</dd>
          <dt>${esc(ui.medLabels.source)}</dt><dd>${esc(med.source || "")}</dd>
        </dl>
      </article>`
    )
    .join("");

  return `
    <div lang="${lang}">
      <div class="guide-warning-banner">
        <strong>${esc(ui.disclaimerTitle)}</strong>
        <p>${esc(ui.disclaimerText)}</p>
      </div>
      <section>
        <${h}>${esc(ui.sections.symptoms)}</${h}>
        <ul>${(guide.symptoms?.[lang] || guide.symptoms?.en || []).map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
      </section>
      <section>
        <${h}>${esc(ui.sections.causes)}</${h}>
        <ul>${(guide.causes?.[lang] || guide.causes?.en || []).map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
      </section>
      <section>
        <${h}>${esc(ui.sections.immediate)}</${h}>
        <ol>${(guide.immediate?.[lang] || guide.immediate?.en || []).map((i) => `<li>${esc(i)}</li>`).join("")}</ol>
      </section>
      <section>
        <${h}>${esc(ui.sections.prevention)}</${h}>
        <ul>${(guide.prevention?.[lang] || guide.prevention?.en || []).map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
      </section>
      <section>
        <${h}>${esc(ui.sections.medicines)}</${h}>
        ${guide.regulatoryNote ? `<p>${esc(guide.regulatoryNote[lang] || guide.regulatoryNote.en)}</p>` : ""}
        ${guide.healthyNote ? `<p>${esc(guide.healthyNote[lang] || guide.healthyNote.en)}</p>` : ""}
        ${medsHtml}
        ${guide.showFallbackNotice ? `<p>${esc(fallback)}</p>` : ""}
      </section>
      <section>
        <${h}>${esc(ui.sections.whenExpert)}</${h}>
        <ul>${(guide.whenExpert?.[lang] || guide.whenExpert?.en || []).map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
        <p>${esc(ui.helplineNote)}</p>
      </section>
    </div>`;
}

function renderGuidesIndexBody() {
  const crops = ["Tomato", "Chilli", "Rice"];
  const sections = crops
    .map((crop) => {
      const items = GUIDE_ENTRIES.filter((e) => e.crop === crop);
      const cards = items
        .map(
          (entry) => `
          <article>
            <h3><a href="${esc(entry.path)}">${esc(entry.guide.title.en)}</a></h3>
            <p lang="te">${esc(entry.guide.title.te)}</p>
            <p>${esc(entry.guide.symptoms?.en?.[0] || "")}</p>
            <a href="${esc(entry.path)}">Read Full Guide</a>
          </article>`
        )
        .join("");
      return `<section><h2>${esc(crop)} Disease Guides (${items.length})</h2>${cards}</section>`;
    })
    .join("");

  return `
    <main class="container" style="padding: 32px 16px;">
      <nav aria-label="Breadcrumb"><a href="/">Home</a> / <span>Disease Guides</span></nav>
      <h1>Crop Disease Guides (24)</h1>
      <p>Read all 24 bilingual English &amp; Telugu disease guides for Tomato (10), Chilli (6), and Rice (8) without uploading an image.</p>
      ${sections}
    </main>`;
}

function renderGuideArticleBody(entry) {
  const related = GUIDE_ENTRIES.filter(
    (e) => e.crop === entry.crop && e.slug !== entry.slug
  )
    .map(
      (item) =>
        `<li><a href="${esc(item.path)}">${esc(item.guide.title.en)}</a> — <span lang="te">${esc(item.guide.title.te)}</span></li>`
    )
    .join("");

  return `
    <main class="container" style="padding: 32px 16px;">
      <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/guides">Disease Guides</a> / <span>${esc(entry.guide.title.en)}</span></nav>
      <p>${esc(entry.crop)} · ${esc(GUIDE_UI.en.categories[entry.category] || entry.category)}</p>
      <h1>${esc(entry.guide.title.en)}</h1>
      <p lang="te">${esc(entry.guide.title.te)}</p>
      ${renderLangBlocks(entry.guide, "en", "h2")}
      <section lang="te">
        <h2>${esc(entry.guide.title.te)}</h2>
        ${renderLangBlocks(entry.guide, "te", "h3")}
      </section>
      <section>
        <h2>More ${esc(entry.crop)} Guides</h2>
        <ul>${related}</ul>
      </section>
    </main>`;
}

// 1. Add canonical link to root dist/index.html without changing existing tags
const rootHtml = injectHeadMeta(baseHtml, {
  title: PAGE_SEO_META.home.title,
  description: PAGE_SEO_META.home.description,
  canonicalUrl: `${SITE_ORIGIN}/`,
});
fs.writeFileSync(baseHtmlPath, rootHtml, "utf8");

// 2. Prerender /guides -> dist/guides/index.html
const guidesDir = path.join(distDir, "guides");
fs.mkdirSync(guidesDir, { recursive: true });
const guidesHtml = injectRootContent(
  injectHeadMeta(baseHtml, PAGE_SEO_META.guides),
  renderGuidesIndexBody()
);
fs.writeFileSync(path.join(guidesDir, "index.html"), guidesHtml, "utf8");

// 3. Prerender all 24 /guides/<slug> -> dist/guides/<slug>/index.html
for (const entry of GUIDE_ENTRIES) {
  const meta = getGuideSeoMeta(entry);
  const entryDir = path.join(guidesDir, entry.slug);
  fs.mkdirSync(entryDir, { recursive: true });
  const articleHtml = injectRootContent(
    injectHeadMeta(baseHtml, meta),
    renderGuideArticleBody(entry)
  );
  fs.writeFileSync(path.join(entryDir, "index.html"), articleHtml, "utf8");
}

console.log(
  `Prerendered /guides and ${GUIDE_ENTRIES.length} disease guide HTML pages cleanly.`
);
