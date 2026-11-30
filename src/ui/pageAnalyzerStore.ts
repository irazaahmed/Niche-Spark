// Holds the most recent Page Analyzer result for handoff from the popup
// (where it's captured) to the dashboard tab (where it's displayed). Session
// storage on purpose: this is a live, one-at-a-time view, not research data,
// so it's cleared when the browser closes rather than kept forever.
import type { PageAnalysis } from '../core/pageAnalyzer';

const KEY = 'pageAnalyzer.latest';

export async function saveLatestAnalysis(analysis: PageAnalysis): Promise<void> {
  await chrome.storage.session.set({ [KEY]: analysis });
}

export async function getLatestAnalysis(): Promise<PageAnalysis | null> {
  const result = await chrome.storage.session.get(KEY);
  const value = result[KEY];
  return (value as PageAnalysis | undefined) ?? null;
}
