// Page Analyzer: pure helpers for summarizing a page's extracted content
// (headings, paragraphs, meta data) into display-ready stats. The DOM
// extraction itself lives in src/content/pageAnalyzerInject.ts, which runs
// inside the inspected tab and returns plain data matching PageAnalysisRaw.

export interface PageHeading {
  level: number;
  text: string;
}

export interface PageMeta {
  description: string;
  keywords: string;
  robots: string;
  viewport: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogType: string;
  ogSiteName: string;
  twitterCard: string;
  twitterTitle: string;
  twitterDescription: string;
}

export interface PageCounts {
  images: number;
  imagesMissingAlt: number;
  internalLinks: number;
  externalLinks: number;
}

/** Raw extraction result, as returned by extractPageData() in the inspected tab. */
export interface PageAnalysisRaw {
  url: string;
  title: string;
  lang: string;
  charset: string;
  bodyText: string;
  headings: PageHeading[];
  paragraphs: string[];
  meta: PageMeta;
  counts: PageCounts;
}

/** PageAnalysisRaw plus derived stats, ready to display. */
export interface PageAnalysis extends PageAnalysisRaw {
  analyzedAt: number;
  wordCount: number;
  headingCount: number;
  headingCountsByLevel: Record<number, number>;
  paragraphCount: number;
  averageWordsPerParagraph: number;
}

/** Counts words by whitespace splitting; empty/whitespace-only text is zero words. */
export function countWords(text: string): number {
  const trimmed = text.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

export function summarizePageAnalysis(raw: PageAnalysisRaw, analyzedAt = Date.now()): PageAnalysis {
  const headingCountsByLevel: Record<number, number> = {};
  for (const h of raw.headings) {
    headingCountsByLevel[h.level] = (headingCountsByLevel[h.level] ?? 0) + 1;
  }

  const paragraphWordTotal = raw.paragraphs.reduce((sum, p) => sum + countWords(p), 0);

  return {
    ...raw,
    analyzedAt,
    wordCount: countWords(raw.bodyText),
    headingCount: raw.headings.length,
    headingCountsByLevel,
    paragraphCount: raw.paragraphs.length,
    averageWordsPerParagraph: raw.paragraphs.length ? Math.round(paragraphWordTotal / raw.paragraphs.length) : 0,
  };
}

/** Plain text for the clipboard: one heading per line, indented to show level. */
export function headingsToLines(headings: readonly PageHeading[]): string {
  return headings.map((h) => `${'  '.repeat(h.level - 1)}H${h.level}: ${h.text}`).join('\n');
}

/** Plain text for the clipboard: paragraphs separated by a blank line. */
export function paragraphsToLines(paragraphs: readonly string[]): string {
  return paragraphs.join('\n\n');
}
