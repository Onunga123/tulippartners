// scripts/check-schema.mjs
// Post-build schema check (PRD section 7). Run it against a running production build:
//   npm run build, then npm run start, then npm run check:schema
// Set SCHEMA_CHECK_BASE to test another address. Exit code 1 on any failure.

const BASE = (process.env.SCHEMA_CHECK_BASE || "http://localhost:3000").replace(/\/$/, "");
const ORIGIN = "https://tulippartners.co.ke";
const failures = [];
const fail = (message) => failures.push(message);

async function get(path) {
  const response = await fetch(BASE + path, { redirect: "follow" });
  return { status: response.status, text: await response.text() };
}

function blocks(html) {
  const out = [];
  const re = /<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = re.exec(html)) !== null) out.push(match[1]);
  return out;
}

function hasType(node, type) {
  const t = node["@type"];
  return Array.isArray(t) ? t.includes(type) : t === type;
}

const sitemap = await get("/sitemap.xml");
if (sitemap.status !== 200) fail("sitemap.xml returned " + sitemap.status);
const paths = [...sitemap.text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
if (paths.length === 0) fail("sitemap.xml lists no URLs");

const localBusinessPages = [];
const orgIds = new Set();

for (const path of paths) {
  const page = await get(path);
  if (page.status !== 200) {
    fail(path + ": status " + page.status);
    continue;
  }
  const texts = blocks(page.text);
  let orgCount = 0;
  let websiteCount = 0;
  let faqCount = 0;
  const types = [];

  texts.forEach((text, index) => {
    let json;
    try {
      json = JSON.parse(text);
    } catch {
      fail(path + ": block " + index + " is not valid JSON");
      return;
    }
    if (/localhost|vercel\.app/i.test(text)) fail(path + ": block " + index + " mentions localhost or vercel.app");
    const nodes = json["@graph"] || [json];
    nodes.forEach((node) => {
      types.push(String(node["@type"]));
      if (hasType(node, "Organization")) {
        orgCount += 1;
        orgIds.add(node["@id"]);
        if (index !== 0) fail(path + ": Organization found outside the layout block");
      }
      if (hasType(node, "WebSite")) websiteCount += 1;
      if (hasType(node, "FAQPage")) faqCount += 1;
      if (hasType(node, "LocalBusiness")) localBusinessPages.push(path);
    });
  });

  if (texts.length > 2) fail(path + ": " + texts.length + " schema blocks (expected at most 2)");
  if (orgCount !== 1) fail(path + ": " + orgCount + " Organization nodes (expected 1)");
  if (websiteCount !== 1) fail(path + ": " + websiteCount + " WebSite nodes (expected 1)");
  if (faqCount > 1) fail(path + ": " + faqCount + " FAQPage nodes (expected at most 1)");
  console.log(path + " | blocks " + texts.length + " | " + types.join(", "));
}

if (orgIds.size !== 1) fail("Organization @id values found: " + orgIds.size + " (expected 1)");
else if (![...orgIds][0].startsWith(ORIGIN)) fail("Organization @id does not use " + ORIGIN);
if (localBusinessPages.length !== 1 || localBusinessPages[0] !== "/contact") {
  fail("LocalBusiness found on: " + (localBusinessPages.join(", ") || "no page") + " (expected only /contact)");
}

console.log("");
console.log("pages checked: " + paths.length + " | distinct Organization ids: " + orgIds.size + " | LocalBusiness on: " + (localBusinessPages.join(", ") || "none"));
if (failures.length > 0) {
  console.log("FAIL (" + failures.length + ")");
  failures.forEach((message) => console.log("  - " + message));
  process.exitCode = 1;
} else {
  console.log("PASS: exactly one Organization node site-wide, one LocalBusiness, no duplicate graphs");
}
