import React from 'react';
import { ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="site-footer no-print">
      <div className="container footer-inner">
        <div>
          <strong style={{ color: 'var(--ink-primary)' }}>
            Erbil Polytechnic University &mdash; Information Systems Engineering (TCCIE)
          </strong>
          <div style={{ marginTop: 3 }}>
            All 8 Semesters &middot; Recreated EPU Exam Papers, Code Solutions &amp; YouTube Lecture Playlists
          </div>
        </div>
        <a
          href="https://vers.bio/ahmedalipalany"
          target="_blank"
          rel="noopener noreferrer"
          className="dev-credit"
        >
          <span>Developed by Ahmed Ali Palany</span>
          <ExternalLink size={13} />
        </a>
      </div>
    </footer>
  );
}
