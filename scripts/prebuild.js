const fs = require("fs");
const path = require("path");

const dirs = [
  ".next/static/chunks/app",
  ".next/static/chunks/next/dist/client",
  ".next/static/chunks/next/dist/pages",
  ".next/static/chunks/next/dist/shared",
  ".next/static/chunks/pages",
  ".next/server/app/capabilities/[slug]",
  ".next/server/app/ecosystem/[slug]",
  ".next/server/app/case-studies/[slug]",
  ".next/server/app/industries",
  ".next/server/app/industries.segments/industries",
  ".next/server/app/industries/[slug]",
  ".next/server/app/industries/[slug].segments/industries/[slug]",
  ".next/server/app/perspectives/[slug]",
  ".next/server/app/resources/[slug]",
  ".next/server/app/careers",
  ".next/server/app/careers.segments/careers",
  ".next/server/app/contact",
  ".next/server/app/contact.segments/contact",
  ".next/server/app/ddaas",
  ".next/server/app/who-we-are",
  ".next/server/app/what-we-think",
  ".next/server/app/privacy-policy",
  ".next/server/app/terms-and-conditions",
];

for (const dir of dirs) {
  try {
    fs.mkdirSync(path.join(process.cwd(), dir), { recursive: true });
  } catch (err) {
    // ignore
  }
}

// Ensure static font is available at public root
try {
  const fontSrc = path.join(process.cwd(), "public/fonts/6c596dfcddeca1e9.p.woff2");
  if (fs.existsSync(fontSrc)) {
    fs.copyFileSync(fontSrc, path.join(process.cwd(), "public/6c596dfcddeca1e9.p.woff2"));
  }
} catch (e) {
  // ignore
}
