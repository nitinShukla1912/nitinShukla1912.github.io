import React from 'react';

const LAST_UPDATED = 'December 17, 2026';

const Footer = () => {
  return (
    <footer id="contact" className="foot">
      <div className="foot-inner">
        <div>
          <div className="foot-brand">Nitin B. Shukla</div>
          <div className="foot-mail">
            <a href="mailto:nitinshukla1912@gmail.com">nitinshukla1912@gmail.com</a>
          </div>
        </div>
        <div className="foot-meta">
          Last updated: {LAST_UPDATED} · © 2026
        </div>
      </div>
    </footer>
  );
};

export default Footer;