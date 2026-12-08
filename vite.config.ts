import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import { defineConfig } from 'vite';
import { REFLECTIONS_DATA } from './src/data/essays';
import { SITE_URL, getEssaySeoMetadata } from './src/data/seo';

function escapeHtmlAttr(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function escapeHtmlText(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function replaceMetaTag(
  html: string,
  attrName: 'name' | 'property',
  attrValue: string,
  content: string
): string {
  const escaped = escapeHtmlAttr(content);
  const regex = new RegExp(`<meta\\b[^>]*\\b${attrName}="${attrValue}"[^>]*>`, 'gi');
  return html.replace(regex, `<meta ${attrName}="${attrValue}" content="${escaped}" />`);
}

function replaceCanonicalTag(html: string, href: string): string {
  const escaped = escapeHtmlAttr(href);
  return html.replace(
    /<link\b[^>]*\brel="canonical"[^>]*>/gi,
    `<link rel="canonical" href="${escaped}" />`
  );
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'prerender-essays-and-meta',
        closeBundle() {
          const distDir = path.resolve(__dirname, 'dist');
          const distAssetsPath = path.resolve(distDir, 'assets');
          const distIndexPath = path.resolve(distDir, 'index.html');

          if (!fs.existsSync(distIndexPath)) {
            console.warn('[Plugin] Could not find dist/index.html');
            return;
          }

          let resolvedBookCoverUrl = `${SITE_URL}/images/book_cover.jpg`;
          let baseHtml = fs.readFileSync(distIndexPath, 'utf-8');

          if (fs.existsSync(distAssetsPath)) {
            const files = fs.readdirSync(distAssetsPath);
            const bookCoverFile = files.find(
              (file) => file.startsWith('book_cover_1783150653654-') && file.endsWith('.jpeg')
            );

            if (bookCoverFile) {
              resolvedBookCoverUrl = `${SITE_URL}/assets/${bookCoverFile}`;
              baseHtml = replaceMetaTag(baseHtml, 'property', 'og:image', resolvedBookCoverUrl);
              baseHtml = replaceMetaTag(baseHtml, 'name', 'twitter:image', resolvedBookCoverUrl);
              baseHtml = baseHtml.replaceAll(
                `${SITE_URL}/images/book_cover.jpg`,
                resolvedBookCoverUrl
              );
              fs.writeFileSync(distIndexPath, baseHtml, 'utf-8');
              console.log(`[Plugin] Updated Home OG/Twitter/JSON-LD image to: ${resolvedBookCoverUrl}`);
            } else {
              console.warn('[Plugin] Could not find compiled book_cover asset in dist/assets');
            }
          }

          const essaysDir = path.resolve(distDir, 'ensaios');
          fs.mkdirSync(essaysDir, { recursive: true });

          const essaysWithSlug = REFLECTIONS_DATA.filter(
            (essay): essay is typeof essay & { slug: string } => Boolean(essay.slug)
          );

          for (const essay of essaysWithSlug) {
            const seo = getEssaySeoMetadata(essay, resolvedBookCoverUrl);
            let essayHtml = baseHtml;

            essayHtml = essayHtml.replace(
              /<title>[\s\S]*?<\/title>/i,
              `<title>${escapeHtmlText(seo.title)}</title>`
            );
            essayHtml = replaceMetaTag(essayHtml, 'name', 'description', seo.description);
            essayHtml = replaceMetaTag(essayHtml, 'name', 'keywords', seo.keywords);
            essayHtml = replaceMetaTag(essayHtml, 'name', 'robots', seo.robots);
            essayHtml = replaceCanonicalTag(essayHtml, seo.canonical);

            essayHtml = replaceMetaTag(essayHtml, 'property', 'og:type', seo.ogType);
            essayHtml = replaceMetaTag(essayHtml, 'property', 'og:url', seo.ogUrl);
            essayHtml = replaceMetaTag(essayHtml, 'property', 'og:title', seo.ogTitle);
            essayHtml = replaceMetaTag(essayHtml, 'property', 'og:description', seo.ogDescription);
            essayHtml = replaceMetaTag(essayHtml, 'property', 'og:image', seo.ogImage);
            essayHtml = replaceMetaTag(essayHtml, 'property', 'og:image:alt', seo.ogImageAlt);

            if (essay.ogImage) {
              essayHtml = essayHtml
                .replace(/\s*<meta\b[^>]*\bproperty="og:image:width"[^>]*>\n?/gi, '')
                .replace(/\s*<meta\b[^>]*\bproperty="og:image:height"[^>]*>\n?/gi, '')
                .replace(/\s*<meta\b[^>]*\bproperty="og:image:type"[^>]*>\n?/gi, '');
            }

            essayHtml = replaceMetaTag(essayHtml, 'name', 'twitter:card', seo.twitterCard);
            essayHtml = replaceMetaTag(essayHtml, 'name', 'twitter:url', seo.twitterUrl);
            essayHtml = replaceMetaTag(essayHtml, 'name', 'twitter:title', seo.twitterTitle);
            essayHtml = replaceMetaTag(
              essayHtml,
              'name',
              'twitter:description',
              seo.twitterDescription
            );
            essayHtml = replaceMetaTag(essayHtml, 'name', 'twitter:image', seo.twitterImage);

            const serializedJsonLd = JSON.stringify(seo.jsonLd, null, 2).replace(/</g, '\\u003c');
            essayHtml = essayHtml.replace(
              /<script\b[^>]*\bid="structured-data-json-ld"[^>]*>[\s\S]*?<\/script>/i,
              `<script id="structured-data-json-ld" type="application/ld+json">\n${serializedJsonLd}\n    </script>`
            );

            fs.writeFileSync(path.resolve(essaysDir, `${essay.slug}.html`), essayHtml, 'utf-8');
          }

          console.log(`[Plugin] Prerendered ${essaysWithSlug.length} essay HTML files in dist/ensaios/`);

          const sitemapEntries = [
            `  <url>\n    <loc>${SITE_URL}/</loc>\n    <lastmod>2026-07-18</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>1.0</priority>\n  </url>`,
            ...essaysWithSlug.map((essay, idx) => {
              const priority = idx < 4 ? '0.8' : '0.7';
              return `  <url>\n    <loc>${SITE_URL}/ensaios/${essay.slug}</loc>\n    <changefreq>monthly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
            }),
          ];

          const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries.join('\n')}\n</urlset>\n`;
          fs.writeFileSync(path.resolve(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
          console.log(`[Plugin] Generated dist/sitemap.xml with ${sitemapEntries.length} URLs`);
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
