import React, { memo, useState } from 'react';
import newsData from '../data/news-updated.js';

const INITIAL_VISIBLE = 6;

const News = () => {
  const [showAll, setShowAll] = useState(false);
  const items = showAll ? newsData : newsData.slice(0, INITIAL_VISIBLE);

  return (
    <section id="news" className="journal">
      <div className="page">
        <div className="sec-head">
          <h2 className="sec-title">News</h2>
          {newsData.length > INITIAL_VISIBLE && (
            <button
              type="button"
              className="sec-more-btn"
              onClick={() => setShowAll((v) => !v)}
            >
              {showAll ? 'Show less' : `All news (${newsData.length})`}
            </button>
          )}
        </div>

        <ul className="log">
          {items.map((item, idx) => {
            const isYearStart = idx > 0 && item.year !== items[idx - 1].year;
            const isExternal = item.link && item.link.startsWith('http');
            return (
              <li key={idx} className={isYearStart ? 'year-start' : ''}>
                <span className="date">{item.date}</span>
                <span>
                  {item.text}
                  {item.link && item.linkText && (
                    <a
                      href={item.link}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                    >
                      {item.linkText}
                    </a>
                  )}
                  {item.suffix}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default memo(News);