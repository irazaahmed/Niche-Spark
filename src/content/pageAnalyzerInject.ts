import type { PageAnalysisRaw } from '../core/pageAnalyzer';

/**
 * Runs inside the inspected tab via chrome.scripting.executeScript, not in
 * this extension's own context. Chrome serializes this function by source,
 * so it must be fully self-contained: no references to anything outside its
 * own body (only DOM globals like document/location, which exist on the page).
 */
export function extractPageData(): PageAnalysisRaw {
  function text(el: Element | null): string {
    return (el?.textContent ?? '').replace(/\s+/g, ' ').trim();
  }

  function metaContent(selector: string, attrName = 'content'): string {
    return document.querySelector(selector)?.getAttribute(attrName)?.trim() ?? '';
  }

  const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6'))
    .map((el) => ({ level: Number(el.tagName[1]), text: text(el) }))
    .filter((h) => h.text.length > 0);

  const paragraphs = Array.from(document.querySelectorAll('p'))
    .map((el) => text(el))
    .filter((p) => p.length > 0);

  const images = Array.from(document.querySelectorAll('img'));
  const imagesMissingAlt = images.filter((img) => !img.getAttribute('alt')?.trim()).length;

  let internalLinks = 0;
  let externalLinks = 0;
  for (const link of document.querySelectorAll('a[href]')) {
    try {
      const url = new URL(link.getAttribute('href') ?? '', location.href);
      if (url.origin === location.origin) internalLinks++;
      else externalLinks++;
    } catch {
      // Unparsable href (javascript:, empty, malformed) — not a real link target.
    }
  }

  return {
    url: location.href,
    title: document.title,
    lang: document.documentElement.lang || '',
    charset: document.characterSet || '',
    bodyText: document.body?.innerText ?? '',
    headings,
    paragraphs,
    meta: {
      description: metaContent('meta[name="description"]'),
      keywords: metaContent('meta[name="keywords"]'),
      robots: metaContent('meta[name="robots"]'),
      viewport: metaContent('meta[name="viewport"]'),
      canonical: metaContent('link[rel="canonical"]', 'href'),
      ogTitle: metaContent('meta[property="og:title"]'),
      ogDescription: metaContent('meta[property="og:description"]'),
      ogImage: metaContent('meta[property="og:image"]'),
      ogType: metaContent('meta[property="og:type"]'),
      ogSiteName: metaContent('meta[property="og:site_name"]'),
      twitterCard: metaContent('meta[name="twitter:card"]'),
      twitterTitle: metaContent('meta[name="twitter:title"]'),
      twitterDescription: metaContent('meta[name="twitter:description"]'),
    },
    counts: {
      images: images.length,
      imagesMissingAlt,
      internalLinks,
      externalLinks,
    },
  };
}
