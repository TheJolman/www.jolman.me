import assert from "node:assert/strict";

const preview = process.argv[2];
const origin = "https://www.jolman.me";
const titles = new Set<string>();
const descriptions = new Set<string>();

async function read(path: string) {
  if (!preview)
    return Bun.file(`dist${path === "/" ? "" : path}/index.html`).text();
  const response = await fetch(new URL(path, preview), { redirect: "manual" });
  assert.equal(response.status, 200, path);
  return response.text();
}

for (const [path, content] of Object.entries({
  "/": "github:thejolman/art",
  "/about": "About Me",
  "/portfolio": "Professional Portfolio",
  "/resume": "Open as PDF",
  "/tutoring": "Tutoring Services",
})) {
  const html = await read(path);
  const head = html.split("</head>")[0];
  const title = head.match(/<title>(.*?)<\/title>/)?.[1];
  const description = head.match(
    /<meta name="description" content="([^"]+)"/,
  )?.[1];
  assert.ok(title && description, path);
  assert.ok(!titles.has(title) && !descriptions.has(description), path);
  titles.add(title);
  descriptions.add(description);
  assert.ok(head.includes(`rel="canonical" href="${origin}${path}"`), path);
  for (const [key, value] of Object.entries({
    title,
    description,
    url: origin + path,
  })) {
    assert.ok(head.includes(`property="og:${key}" content="${value}"`), path);
  }
  assert.ok(html.includes(content), path);
  console.log(path, title);
}

if (preview) {
  const missing = await fetch(new URL("/missing-page-test", preview));
  assert.equal(missing.status, 404);
  assert.ok((await missing.text()).includes("404: Not Found"));
  const blog = await fetch(new URL("/blog", preview), { redirect: "manual" });
  assert.equal(blog.status, 308);
  assert.equal(
    new URL(blog.headers.get("location") ?? "").href,
    "https://jolman.leaflet.pub/",
  );
} else {
  const missing = await read("/404");
  assert.ok(
    missing.includes("404: Not Found") && missing.includes('content="noindex"'),
  );
}
