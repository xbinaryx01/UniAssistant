import React from 'react';
import { ExternalLink } from 'lucide-react';

export default function Footer({ t }) {
  return (
    <footer className="site-footer no-print">
      <div className="container footer-inner">
        <div>
          <strong style={{ color: '#f8fafc' }}>{t('footerTitle')}</strong>
          <div style={{ marginTop: 3 }}>{t('footerSub')}</div>
        </div>
        <a
          href="https://vers.bio/ahmedalipalany"
          target="_blank"
          rel="noopener noreferrer"
          className="dev-credit"
        >
          <span>{t('devBy')}</span>
          <ExternalLink size={13} />
        </a>
      </div>
    </footer>
  );
}
