import React, { memo, useMemo, useState } from 'react';
import publicationsBib, { scholarMetrics } from '../data/publicationsBib.js';

const highlightSelf = (authors) => {
  const parts = authors.split(/(Nitin B\. Shukla|Nitin Shukla)/g);
  return parts.map((part, idx) =>
    part === 'Nitin Shukla' || part === 'Nitin B. Shukla' ? (
      <strong key={idx} className="author-self">
        {part}
      </strong>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    )
  );
};

const PublicationRow = memo(({ pub, isYearStart }) => {
  const [showBib, setShowBib] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(pub.bibtex);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className={`pub-row ${isYearStart ? 'year-start' : ''}`}>
      <div className="pub-year">{pub.year}</div>
      <div className="pub-body">
        <h3 className="pub-title">
          <a href={pub.url || pub.scholarUrl} target="_blank" rel="noopener noreferrer">
            {pub.title}
          </a>
        </h3>
        <p className="pub-authors">{highlightSelf(pub.authors)}</p>
        <div className="pub-meta">
          <span className="pub-venue">{pub.venueDetails || pub.journal}</span>
          {pub.firstAuthor && <span className="pub-pill pub-pill-accent">First Author</span>}
          {pub.citations > 0 && <span className="pub-pill">Cited by {pub.citations}</span>}
        </div>
        <div className="pub-actions">
          {pub.url && pub.url.includes('doi.org') && (
            <a href={pub.url} target="_blank" rel="noopener noreferrer" className="pub-btn">
              DOI
            </a>
          )}
          {pub.scholarUrl && (
            <a href={pub.scholarUrl} target="_blank" rel="noopener noreferrer" className="pub-btn">
              Scholar
            </a>
          )}
          <button
            type="button"
            className="pub-btn"
            onClick={() => setShowBib((v) => !v)}
            aria-expanded={showBib}
          >
            {showBib ? 'Hide BibTeX' : 'BibTeX'}
          </button>
        </div>

        {showBib && (
          <div className="bibtex-box">
            <div className="bibtex-bar">
              <span>BibTeX</span>
              <button type="button" className="bibtex-copy" onClick={handleCopy}>
                {copied ? 'Copied' : 'Copy'}
              </button>
            </div>
            <pre>{pub.bibtex}</pre>
          </div>
        )}
      </div>
    </article>
  );
});

PublicationRow.displayName = 'PublicationRow';

const PublicationsSection = () => {
  const [filter, setFilter] = useState('selected');

  const sortedPubs = useMemo(
    () => [...publicationsBib].sort((a, b) => b.year - a.year || b.citations - a.citations),
    []
  );

  const selectedCount = useMemo(() => sortedPubs.filter((p) => p.selected).length, [sortedPubs]);
  const firstAuthorCount = useMemo(
    () => sortedPubs.filter((p) => p.firstAuthor).length,
    [sortedPubs]
  );

  const visiblePubs = useMemo(() => {
    if (filter === 'selected') return sortedPubs.filter((p) => p.selected);
    if (filter === 'first') return sortedPubs.filter((p) => p.firstAuthor);
    return sortedPubs;
  }, [filter, sortedPubs]);

  return (
    <section id="publications" className="journal">
      <div className="page">
        <div className="sec-head">
          <h2 className="sec-title">Publications</h2>
          <a
            href={scholarMetrics.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="sec-more"
          >
            Google Scholar &rarr;
          </a>
        </div>

        <div className="pub-toolbar">
          <div className="filter-tabs" role="tablist" aria-label="Filter publications">
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'selected'}
              className={`filter-tab ${filter === 'selected' ? 'active' : ''}`}
              onClick={() => setFilter('selected')}
            >
              Selected ({selectedCount})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All ({sortedPubs.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'first'}
              className={`filter-tab ${filter === 'first' ? 'active' : ''}`}
              onClick={() => setFilter('first')}
            >
              First Author ({firstAuthorCount})
            </button>
          </div>

          <div className="scholar-stats" aria-label="Google Scholar citation metrics">
            <span>
              <strong>{scholarMetrics.citations}</strong> citations
            </span>
            <span className="stat-dot" aria-hidden="true">·</span>
            <span>
              <strong>{scholarMetrics.hIndex}</strong> h-index
            </span>
            <span className="stat-dot" aria-hidden="true">·</span>
            <span>
              <strong>{scholarMetrics.i10Index}</strong> i10-index
            </span>
          </div>
        </div>

        <div className="pub-list">
          {visiblePubs.map((pub, idx) => {
            const isYearStart = idx > 0 && pub.year !== visiblePubs[idx - 1].year;
            return <PublicationRow key={pub.id} pub={pub} isYearStart={isYearStart} />;
          })}
        </div>
      </div>
    </section>
  );
};

export default memo(PublicationsSection);
