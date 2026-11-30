import { useEffect, useState } from 'react';
import type { PageAnalysis } from '../core/pageAnalyzer';
import { headingsToLines, paragraphsToLines } from '../core/pageAnalyzer';
import { ErrorAlert } from '../ui/components';
import { copyText, downloadText } from '../ui/download';
import { getLatestAnalysis } from '../ui/pageAnalyzerStore';

const META_ROWS: Array<[keyof PageAnalysis['meta'], string]> = [
  ['description', 'Meta description'],
  ['canonical', 'Canonical URL'],
  ['robots', 'Robots'],
  ['viewport', 'Viewport'],
  ['keywords', 'Meta keywords'],
  ['ogTitle', 'OG title'],
  ['ogDescription', 'OG description'],
  ['ogImage', 'OG image'],
  ['ogType', 'OG type'],
  ['ogSiteName', 'OG site name'],
  ['twitterCard', 'Twitter card'],
  ['twitterTitle', 'Twitter title'],
  ['twitterDescription', 'Twitter description'],
];

function CopyButton({ getText, label }: { getText: () => string; label: string }) {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<unknown>(null);
  return (
    <>
      <button
        className="btn"
        type="button"
        onClick={async () => {
          try {
            await copyText(getText());
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          } catch (e) {
            setError(e);
          }
        }}
      >
        {copied ? 'Copied!' : label}
      </button>
      <ErrorAlert error={error} />
    </>
  );
}

export function PageAnalyzerView() {
  const [analysis, setAnalysis] = useState<PageAnalysis | null | undefined>(undefined);

  useEffect(() => {
    void getLatestAnalysis().then(setAnalysis);
  }, []);

  if (analysis === undefined) {
    return (
      <p className="muted" role="status">
        Loading…
      </p>
    );
  }

  if (analysis === null) {
    return (
      <div className="empty-state card">
        <h1>Page Analyzer</h1>
        <p className="muted">
          Open the NicheSpark popup on any website and click <strong>Analyze this page</strong> to see its
          headings, paragraphs, meta data and word counts here.
        </p>
      </div>
    );
  }

  const exportJson = () =>
    downloadText('page-analysis.json', JSON.stringify(analysis, null, 2), 'application/json;charset=utf-8');

  return (
    <div className="stack">
      <div className="project-header">
        <div>
          <h1>Page Analyzer</h1>
          <p className="muted">
            <a href={analysis.url} target="_blank" rel="noreferrer">
              {analysis.url}
            </a>
          </p>
          <p className="muted small">
            {analysis.title || 'Untitled page'} · analyzed {new Date(analysis.analyzedAt).toLocaleString()}
          </p>
        </div>
        <button className="btn" type="button" onClick={exportJson}>
          Export JSON
        </button>
      </div>

      <dl className="stats">
        <div>
          <dt>Words</dt>
          <dd>{analysis.wordCount}</dd>
        </div>
        <div>
          <dt>Headings</dt>
          <dd>{analysis.headingCount}</dd>
        </div>
        <div>
          <dt>Paragraphs</dt>
          <dd>{analysis.paragraphCount}</dd>
        </div>
        <div>
          <dt>Avg words/para</dt>
          <dd>{analysis.averageWordsPerParagraph}</dd>
        </div>
        <div>
          <dt>Images</dt>
          <dd>{analysis.counts.images}</dd>
        </div>
        <div>
          <dt>Images missing alt</dt>
          <dd>{analysis.counts.imagesMissingAlt}</dd>
        </div>
        <div>
          <dt>Internal links</dt>
          <dd>{analysis.counts.internalLinks}</dd>
        </div>
        <div>
          <dt>External links</dt>
          <dd>{analysis.counts.externalLinks}</dd>
        </div>
      </dl>

      <section className="card stack" aria-labelledby="headings-heading">
        <div className="row spread">
          <h2 id="headings-heading" className="section-title">
            Headings ({analysis.headingCount})
          </h2>
          <CopyButton label="Copy all headings" getText={() => headingsToLines(analysis.headings)} />
        </div>
        {analysis.headings.length === 0 ? (
          <p className="muted">No headings found on this page.</p>
        ) : (
          <ul className="query-list">
            {analysis.headings.map((h, i) => (
              <li key={i} style={{ paddingLeft: `${(h.level - 1) * 16}px` }}>
                <span className="muted small">H{h.level}</span> {h.text}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="card stack" aria-labelledby="paragraphs-heading">
        <div className="row spread">
          <h2 id="paragraphs-heading" className="section-title">
            Paragraphs ({analysis.paragraphCount})
          </h2>
          <CopyButton label="Copy all paragraphs" getText={() => paragraphsToLines(analysis.paragraphs)} />
        </div>
        {analysis.paragraphs.length === 0 ? (
          <p className="muted">No paragraphs found on this page.</p>
        ) : (
          <ul className="query-list">
            {analysis.paragraphs.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        )}
      </section>

      <section className="card stack" aria-labelledby="meta-heading">
        <div className="row spread">
          <h2 id="meta-heading" className="section-title">
            Meta data
          </h2>
          <CopyButton
            label="Copy meta data"
            getText={() => META_ROWS.map(([key, label]) => `${label}: ${analysis.meta[key] || '—'}`).join('\n')}
          />
        </div>
        <div className="table-wrap">
          <table>
            <tbody>
              <tr>
                <th scope="row">Title</th>
                <td>{analysis.title || '—'}</td>
              </tr>
              <tr>
                <th scope="row">Language</th>
                <td>{analysis.lang || '—'}</td>
              </tr>
              {META_ROWS.map(([key, label]) => (
                <tr key={key}>
                  <th scope="row">{label}</th>
                  <td>{analysis.meta[key] || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
