/* يبني صفحة HTML ثابتة لكل أداة وكل لغة ليقدر جوجل يقرأها، مع sitemap.xml و robots.txt و 404.html.
   شغّلوه بعد كل تعديل على tools.js أو app.js أو index.html:   node build/build.js
   يحتاج playwright. index.html هو القالب والصفحة الرئيسية معًا: عدّلوه مباشرة، ولا تعدّلوا الصفحات المولّدة. */
const fs = require("fs"), path = require("path"), http = require("http");
let pw; try { pw = require("playwright"); } catch (e) { pw = require(path.join(require("child_process").execSync("npm root -g").toString().trim(), "playwright")); }
const ROOT = path.join(__dirname, ".."), SITE = "https://" + fs.readFileSync(path.join(ROOT, "CNAME"), "utf8").trim() + "/";
const LANGS = ["ar", "he", "en"], LOCALE = { ar: "ar_AR", he: "he_IL", en: "en_US" };
const INVITES = ["invite/", "exams-invite/", "assess-invite/"];
const esc = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const file = p => path.join(ROOT, p, "index.html");
const url = (r, l) => (l === "ar" ? "" : l + "/") + r;
const between = (s, a, b, x) => { const i = s.indexOf(a), j = s.indexOf(b); if (i < 0 || j < i) throw Error("missing marker " + a); return s.slice(0, i + a.length) + x + s.slice(j); };
const A1 = "<!--app-->", A2 = "<!--/app-->", S1 = "<!--seo: يكتبه build/build.js-->", S2 = "<!--/seo-->";

function seo(r, l, p, index) {
  const u = SITE + url(r, l), img = SITE + "img/logo.png";
  let h = `\n<title>${esc(p.title)}</title>\n<meta name="description" content="${esc(p.desc)}">\n`;
  if (!index) h += '<meta name="robots" content="noindex">\n';
  else {
    h += `<link rel="canonical" href="${u}">\n` + LANGS.map(x => `<link rel="alternate" hreflang="${x}" href="${SITE + url(r, x)}">\n`).join("") +
      `<link rel="alternate" hreflang="x-default" href="${SITE + r}">\n`;
    const home = { "@type": "ListItem", position: 1, name: p.brand, item: SITE + url("", l) };
    const ld = r === "" ? { "@context": "https://schema.org", "@type": "WebSite", name: p.brand, url: SITE, inLanguage: l,
      author: { "@type": "Person", name: p.person, url: SITE + url("about/", l) } }
      : { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [home, { "@type": "ListItem", position: 2, name: p.name, item: u }] };
    h += `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>\n`;
  }
  return h + `<meta property="og:title" content="${esc(p.title)}">\n<meta property="og:description" content="${esc(p.desc)}">\n<meta property="og:type" content="website">\n` +
    `<meta property="og:url" content="${u}">\n<meta property="og:locale" content="${LOCALE[l]}">\n<meta property="og:image" content="${img}">\n<meta name="twitter:card" content="summary">\n`;
}

(async () => {
  const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml" };
  const srv = http.createServer((q, s) => {
    const f = path.join(ROOT, decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html"));
    fs.readFile(f, (e, d) => { s.writeHead(e ? 404 : 200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" }); s.end(e ? "" : d); });
  });
  await new Promise(k => srv.listen(0, "127.0.0.1", k));
  const base = `http://127.0.0.1:${srv.address().port}/`;
  const br = await pw.chromium.launch(), page = await br.newPage();
  page.on("pageerror", e => { throw e; });
  // بدون شبكة خارجية ولا صور: فقط نص الصفحة
  await page.route("**", q => q.request().url().startsWith(base) && /\.js(\?|$)|\/(\?[^/]*)?$/.test(q.request().url()) ? q.continue() : q.abort());
  const tpl = fs.readFileSync(file(""), "utf8");
  const old = {}; try { for (const m of fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8").matchAll(/<loc>(.*?)<\/loc><lastmod>(.*?)<\/lastmod>/g)) old[m[1]] = m[2]; } catch (e) {}
  const today = new Date().toISOString().slice(0, 10), map = [];
  const render = async (r, l) => {
    await page.goto("about:blank");
    await page.goto(base + "?lang=" + l + "#/" + r, { waitUntil: "domcontentloaded" });
    return page.evaluate(() => ({ ...window.SF_PAGE, app: document.getElementById("app").innerHTML, top: document.querySelector(".topbar").outerHTML, foot: document.querySelector(".foot").outerHTML, brand: document.querySelector(".brand span").textContent }));
  };
  const compose = (r, l, p, index, baseHref) => {
    let h = between(between(tpl, S1, S2, seo(r, l, p, index)), A1, A2, p.app);
    h = h.replace(/<header class="topbar">[\s\S]*?<\/header>/, () => p.top).replace(/<footer class="foot">[\s\S]*?<\/footer>/, () => p.foot)
      .replace(/<html [^>]*>/, `<html lang="${l}" dir="${l === "en" ? "ltr" : "rtl"}">`);
    return baseHref ? h.replace('<meta charset="UTF-8">', `<meta charset="UTF-8">\n<base href="${baseHref}">`) : h;
  };
  await page.goto(base);
  const ids = await page.evaluate(() => TOOLS.map(t => t.id));
  const routes = ["", ...ids.map(i => `tool/${i}/`), "about/", "terms/", "qr/"];
  ["tool", "about", "terms", "qr", "he", "en"].forEach(d => { fs.mkdirSync(path.join(ROOT, d), { recursive: true }); });
  const made = new Set();
  for (const l of LANGS) {
    const person = (await render("about/", l)).name.split(": ").pop();
    for (const r of routes) {
      const p = await render(r, l), u = url(r, l), index = r !== "qr/"; p.person = person;
      const html = compose(r, l, p, index, u && "../".repeat(u.split("/").length - 1)), f = file(u);
      const same = fs.existsSync(f) && fs.readFileSync(f, "utf8") === html;
      fs.mkdirSync(path.dirname(f), { recursive: true }); if (!same) fs.writeFileSync(f, html);
      made.add(f);
      if (index) map.push({ loc: SITE + u, mod: same && old[SITE + u] || today, alt: LANGS.map(x => [x, SITE + url(r, x)]).concat([["x-default", SITE + r]]) });
    }
  }
  // صفحات أدوات حُذفت من tools.js
  for (const d of ["tool", "he/tool", "en/tool"]) for (const id of fs.readdirSync(path.join(ROOT, d))) if (!made.has(file(`${d}/${id}`))) fs.rmSync(path.join(ROOT, d, id), { recursive: true });
  const nf = await render("not-found/", "ar");
  fs.writeFileSync(path.join(ROOT, "404.html"), compose("404.html", "ar", nf, false, "/"));
  for (const i of INVITES) for (const [l, s] of [["he", ""], ["ar", "ar/"]]) map.push({ loc: SITE + i + s, mod: old[SITE + i + s] || today, alt: [["he", SITE + i], ["ar", SITE + i + "ar/"], ["x-default", SITE + i]] });
  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    map.map(m => `<url><loc>${m.loc}</loc><lastmod>${m.mod}</lastmod>${m.alt.map(a => `<xhtml:link rel="alternate" hreflang="${a[0]}" href="${a[1]}"/>`).join("")}</url>`).join("\n") + "\n</urlset>\n");
  fs.writeFileSync(path.join(ROOT, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`);
  await br.close(); srv.close();
  console.log(made.size + " pages, " + map.length + " in sitemap");
})().catch(e => { console.error(e); process.exit(1); });
