import fs from "fs";
import path from "path";

export interface PageContent {
  title: string;
  description: string;
  contentHtml: string;
}

export function getPageContent(relativePath: string): PageContent {
  let cleanKey = relativePath
    .replace(/\.html$/, "")
    .replace(/^\/+/, "")
    .replace(/\/index$/, "")
    .replace(/\//g, "__");

  if (!cleanKey || cleanKey === "index") {
    cleanKey = "home";
  }

  // Ensure normalized slug names for hero images with spaces exist
  try {
    const refDir = path.join(process.cwd(), "public/images/page-heroes/reference-backgrounds");
    if (fs.existsSync(refDir)) {
      const srcWorkspace = path.join(refDir, "Modern Developer Office Workspace.png");
      const targetWorkspace = path.join(refDir, "modern-developer-office-workspace.png");
      if (fs.existsSync(srcWorkspace) && !fs.existsSync(targetWorkspace)) {
        fs.copyFileSync(srcWorkspace, targetWorkspace);
      }
      const srcSurveillance = path.join(refDir, "Futuristic Parking Garage Surveillance.png");
      const targetSurveillance = path.join(refDir, "futuristic-parking-garage-surveillance.png");
      if (fs.existsSync(srcSurveillance) && !fs.existsSync(targetSurveillance)) {
        fs.copyFileSync(srcSurveillance, targetSurveillance);
      }
      const srcContact = path.join(refDir, "contact us.png");
      const targetContact = path.join(refDir, "contact-us.png");
      if (fs.existsSync(srcContact) && !fs.existsSync(targetContact)) {
        fs.copyFileSync(srcContact, targetContact);
      }
    }
  } catch (copyErr) {
    // Non-blocking
  }

  // First priority: Read from bundled Next.js JSON content
  const contentDir = path.join(process.cwd(), "src/content/pages");
  const jsonPath = path.join(contentDir, `${cleanKey}.json`);

  if (fs.existsSync(jsonPath)) {
    try {
      const data = JSON.parse(fs.readFileSync(jsonPath, "utf-8")) as PageContent;
      if (data.contentHtml) {
        data.contentHtml = data.contentHtml
          .replace(/<!--\/?\$[\s\S]*?-->/g, "")
          .replace(/,\s+(\.\.\/)*images\//g, ", /images/")
          .replace(/(src|srcset)=["'](\.\.\/)*images\//g, '$1="/images/')
          .replace(
            /\/images\/page-heroes\/reference-backgrounds\/(?:Modern(?:%20|\s+)Developer(?:%20|\s+)Office(?:%20|\s+)Workspace)\.png/g,
            "/images/page-heroes/reference-backgrounds/modern-developer-office-workspace.png"
          )
          .replace(
            /\/images\/page-heroes\/reference-backgrounds\/(?:Futuristic(?:%20|\s+)Parking(?:%20|\s+)Garage(?:%20|\s+)Surveillance)\.png/g,
            "/images/page-heroes/reference-backgrounds/futuristic-parking-garage-surveillance.png"
          )
          .replace(
            /\/images\/page-heroes\/reference-backgrounds\/(?:contact(?:%20|\s+)us)\.png/g,
            "/images/page-heroes/reference-backgrounds/contact-us.png"
          );

        // Duplicate hero section for homepage if requested and not already duplicated
        if (cleanKey === "home" && !data.contentHtml.includes('id="hero-copy"')) {
          const heroStartTag = '<section id="hero"';
          const heroEndTag = "</section>";
          const startIdx = data.contentHtml.indexOf(heroStartTag);
          if (startIdx !== -1) {
            const endIdx = data.contentHtml.indexOf(heroEndTag, startIdx);
            if (endIdx !== -1) {
              const heroSection = data.contentHtml.substring(startIdx, endIdx + heroEndTag.length);
              const duplicateHero = heroSection.replace('id="hero"', 'id="hero-copy"');
              data.contentHtml =
                data.contentHtml.slice(0, endIdx + heroEndTag.length) +
                duplicateHero +
                data.contentHtml.slice(endIdx + heroEndTag.length);

              try {
                fs.writeFileSync(jsonPath, JSON.stringify(data, null, 2), "utf-8");
              } catch (writeErr) {
                // In-memory duplicate remains active
              }
            }
          }
        }
      }
      return data;
    } catch (e) {
      // fallback
    }
  }

  // Fallback if legacy HTML file is still on disk
  const rootDir = process.cwd();
  let fullPath = path.join(rootDir, relativePath);
  if (!fullPath.endsWith(".html")) {
    fullPath += ".html";
  }

  if (!fs.existsSync(fullPath)) {
    const indexPath = path.join(rootDir, relativePath, "index.html");
    if (fs.existsSync(indexPath)) {
      fullPath = indexPath;
    } else {
      return {
        title: "Page Not Found | VisualSoft Global",
        description: "VisualSoft Global connects digital capabilities.",
        contentHtml: `<div class="max-w-4xl mx-auto py-24 px-6 text-center">
          <h1 class="text-3xl font-bold text-slate-900">Page Not Found</h1>
          <p class="mt-4 text-slate-600">The requested page could not be located.</p>
          <a href="/" class="mt-6 inline-block rounded-lg bg-[#233DFF] px-6 py-2.5 text-white font-semibold">Return Home</a>
        </div>`,
      };
    }
  }

  const rawHtml = fs.readFileSync(fullPath, "utf-8");

  // Extract Title
  const titleMatch = rawHtml.match(/<title>([^<]+)<\/title>/i);
  let title = titleMatch ? titleMatch[1].trim() : "VisualSoft Global";

  // Extract Description
  const descMatch = rawHtml.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']+)["']/i);
  let description = descMatch
    ? descMatch[1].trim()
    : "VisualSoft Global enterprise digital solutions and engineering.";

  // Extract <main>...</main>
  const mainMatch = rawHtml.match(/<main[\s\S]*?>([\s\S]*?)<\/main>/i);
  let contentHtml = mainMatch ? mainMatch[1] : rawHtml;

  // Consultation modal
  const modalMatch = rawHtml.match(/<div[^>]*id=["']consultation-modal["'][\s\S]*?<\/form>\s*(?:<div[\s\S]*?<\/div>)*\s*<\/div>\s*<\/div>/i);
  if (modalMatch && !contentHtml.includes('id="consultation-modal"')) {
    contentHtml += "\n" + modalMatch[0];
  }

  // Sanitizations
  contentHtml = contentHtml
    .replace(/<!--\/?\$[\s\S]*?-->/g, "")
    .replace(/\s*(?:srcset|srcSet)=["'][^"']*?\/_next\/image\?[^"']*?["']/gi, "")
    .replace(/(src)=["']\/_next\/image\?url=([^&"']+)[^"']*["']/gi, (match, attr, encodedUrl) => {
      try {
        return `${attr}="${decodeURIComponent(encodedUrl)}"`;
      } catch {
        return match;
      }
    })
    .replace(/(src|srcset)=["'](\.\.\/)+images\//g, '$1="/images/')
    .replace(/(src|srcset)=["']images\//g, '$1="/images/')
    .replace(/,\s+(\.\.\/)*images\//g, ', /images/')
    .replace(/href=["'](\.\.\/)+fonts\//g, 'href="/fonts/')
    .replace(/href=["']fonts\//g, 'href="/fonts/')
    .replace(/src=["'](\.\.\/)+fonts\//g, 'src="/fonts/')
    .replace(/src=["']fonts\//g, 'src="/fonts/')
    .replace(/url\(\/?_next\/static\/media\/6c596dfcddeca1e9\.p\.woff2\)/g, 'url(/fonts/6c596dfcddeca1e9.p.woff2)')
    .replace(/href=["'](\.\.\/)+case-studies["']/g, 'href="/case-studies"')
    .replace(/href=["'](\.\.\/)+case-studies\//g, 'href="/case-studies/')
    .replace(/href=["'](\.\.\/)+perspectives["']/g, 'href="/perspectives"')
    .replace(/href=["'](\.\.\/)+perspectives\//g, 'href="/perspectives/')
    .replace(/href=["'](\.\.\/)+resources["']/g, 'href="/resources"')
    .replace(/href=["'](\.\.\/)+resources\//g, 'href="/resources/')
    .replace(/href=["'](\.\.\/)+capabilities["']/g, 'href="/capabilities"')
    .replace(/href=["'](\.\.\/)+capabilities\//g, 'href="/capabilities/')
    .replace(/href=["'](\.\.\/)+ecosystem["']/g, 'href="/ecosystem"')
    .replace(/href=["'](\.\.\/)+ecosystem\//g, 'href="/ecosystem/')
    .replace(/href=["'](\.\.\/)+industries["']/g, 'href="/industries"')
    .replace(/href=["'](\.\.\/)+industries\//g, 'href="/industries/')
    .replace(/href=["'](\.\.\/)+who-we-are["']/g, 'href="/who-we-are"')
    .replace(/href=["'](\.\.\/)+ddaas["']/g, 'href="/ddaas"')
    .replace(/href=["'](\.\.\/)+careers["']/g, 'href="/careers"')
    .replace(/href=["'](\.\.\/)+contact["']/g, 'href="/contact"')
    .replace(/href=["'](\.\.\/)+privacy-policy["']/g, 'href="/privacy-policy"')
    .replace(/href=["'](\.\.\/)+terms-and-conditions["']/g, 'href="/terms-and-conditions"')
    .replace(/href=["'](\.\.\/)+["']/g, 'href="/"')
    .replace(/href=["']case-studies\//g, 'href="/case-studies/')
    .replace(/href=["']perspectives\//g, 'href="/perspectives/')
    .replace(/href=["']resources\//g, 'href="/resources/')
    .replace(/href=["']capabilities\//g, 'href="/capabilities/')
    .replace(/href=["']ecosystem\//g, 'href="/ecosystem/')
    .replace(/href=["']industries\//g, 'href="/industries/')
    .replace(/href=["']who-we-are["']/g, 'href="/who-we-are"')
    .replace(/href=["']ddaas["']/g, 'href="/ddaas"')
    .replace(/href=["']careers["']/g, 'href="/careers"')
    .replace(/href=["']contact["']/g, 'href="/contact"')
    .replace(/href=["']privacy-policy["']/g, 'href="/privacy-policy"')
    .replace(/href=["']terms-and-conditions["']/g, 'href="/terms-and-conditions"')
    .replace(/href=["']what-we-think["']/g, 'href="/what-we-think"');

  contentHtml = contentHtml
    .replace(/VisualSoft Global/g, "VisualSoft Global")
    .replace(/visualsoft-global\.io/g, "visualsoftglobal.com")
    .replace(/VisualSoft Global/g, "VisualSoft Global");

  title = title.replace(/VisualSoft Global/g, "VisualSoft Global").replace(/visualsoft-global/gi, "VisualSoft Global");
  description = description.replace(/VisualSoft Global/g, "VisualSoft Global").replace(/visualsoft-global/gi, "VisualSoft Global");

  return {
    title,
    description,
    contentHtml,
  };
}

export function getDirectorySlugs(dirName: string): string[] {
  const contentDir = path.join(process.cwd(), "src/content/pages");
  if (fs.existsSync(contentDir)) {
    const prefix = `${dirName}__`;
    const slugs = new Set<string>();
    for (const f of fs.readdirSync(contentDir)) {
      if (f.startsWith(prefix) && f.endsWith(".json")) {
        const slug = f.slice(prefix.length).replace(/\.json$/, "");
        if (slug && !slug.includes("__")) {
          slugs.add(slug);
        }
      }
    }
    if (slugs.size > 0) {
      return Array.from(slugs);
    }
  }

  // Fallback to directory scan
  const rootDir = process.cwd();
  const targetDir = path.join(rootDir, dirName);
  if (!fs.existsSync(targetDir)) return [];

  const entries = fs.readdirSync(targetDir, { withFileTypes: true });
  const slugs = new Set<string>();

  for (const entry of entries) {
    if (entry.isFile() && entry.name.endsWith(".html") && entry.name !== "index.html") {
      slugs.add(entry.name.replace(/\.html$/, ""));
    } else if (entry.isDirectory()) {
      slugs.add(entry.name);
    }
  }

  return Array.from(slugs);
}
