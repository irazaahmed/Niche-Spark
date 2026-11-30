import { describe, expect, it } from 'vitest';
import {
  countWords,
  headingsToLines,
  paragraphsToLines,
  summarizePageAnalysis,
  type PageAnalysisRaw,
} from '../src/core/pageAnalyzer';

function raw(overrides: Partial<PageAnalysisRaw> = {}): PageAnalysisRaw {
  return {
    url: 'https://example.com/',
    title: 'Example',
    lang: 'en',
    charset: 'UTF-8',
    bodyText: 'Hello world, this is a test page.',
    headings: [
      { level: 1, text: 'Example' },
      { level: 2, text: 'About' },
      { level: 2, text: 'Contact' },
    ],
    paragraphs: ['Hello world, this is a test page.', 'A second paragraph with more words in it.'],
    meta: {
      description: 'An example page.',
      keywords: '',
      robots: '',
      viewport: 'width=device-width',
      canonical: 'https://example.com/',
      ogTitle: '',
      ogDescription: '',
      ogImage: '',
      ogType: '',
      ogSiteName: '',
      twitterCard: '',
      twitterTitle: '',
      twitterDescription: '',
    },
    counts: { images: 2, imagesMissingAlt: 1, internalLinks: 3, externalLinks: 1 },
    ...overrides,
  };
}

describe('countWords', () => {
  it('counts whitespace-separated words', () => {
    expect(countWords('Hello world, this is a test.')).toBe(6);
  });

  it('is zero for empty or whitespace-only text', () => {
    expect(countWords('')).toBe(0);
    expect(countWords('   \n\t  ')).toBe(0);
  });

  it('collapses repeated whitespace', () => {
    expect(countWords('one   two\n\nthree')).toBe(3);
  });
});

describe('summarizePageAnalysis', () => {
  it('derives counts and heading levels from raw data', () => {
    const summary = summarizePageAnalysis(raw(), 1_700_000_000_000);
    expect(summary.analyzedAt).toBe(1_700_000_000_000);
    expect(summary.headingCount).toBe(3);
    expect(summary.headingCountsByLevel).toEqual({ 1: 1, 2: 2 });
    expect(summary.paragraphCount).toBe(2);
    expect(summary.wordCount).toBe(countWords(raw().bodyText));
    expect(summary.averageWordsPerParagraph).toBeGreaterThan(0);
  });

  it('handles a page with no headings or paragraphs', () => {
    const summary = summarizePageAnalysis(raw({ headings: [], paragraphs: [], bodyText: '' }));
    expect(summary.headingCount).toBe(0);
    expect(summary.headingCountsByLevel).toEqual({});
    expect(summary.paragraphCount).toBe(0);
    expect(summary.averageWordsPerParagraph).toBe(0);
    expect(summary.wordCount).toBe(0);
  });
});

describe('headingsToLines', () => {
  it('renders one indented line per heading', () => {
    const lines = headingsToLines([
      { level: 1, text: 'Title' },
      { level: 2, text: 'Sub' },
    ]);
    expect(lines).toBe('H1: Title\n  H2: Sub');
  });
});

describe('paragraphsToLines', () => {
  it('separates paragraphs with a blank line', () => {
    expect(paragraphsToLines(['First.', 'Second.'])).toBe('First.\n\nSecond.');
  });
});
