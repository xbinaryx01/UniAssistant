import React, { useState, useMemo } from 'react';
import { Copy, Check } from 'lucide-react';
import { tokenizeCode } from '../utils/highlight';

export default function CodeBlock({ code, filename = 'ExamCode', lang = 'Code' }) {
  const [copied, setCopied] = useState(false);
  const tokens = useMemo(() => tokenizeCode(code), [code]);

  if (!code) return null;

  const handleCopy = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }).catch(() => {});
    }
  };

  return (
    <div className="code-box">
      <div className="code-box-head no-print">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
          <span className="code-dots" aria-hidden="true">
            <span className="code-dot" style={{ background: '#e06c75' }} />
            <span className="code-dot" style={{ background: '#e5c07b' }} />
            <span className="code-dot" style={{ background: '#98c379' }} />
          </span>
          <span style={{ color: '#e5e7eb', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {filename}
          </span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
          <button type="button" className="code-copy-btn" onClick={handleCopy}>
            {copied ? <Check size={12} color="#7ee787" /> : <Copy size={12} />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
          <span
            style={{
              padding: '2px 8px',
              borderRadius: 6,
              background: 'rgba(242, 204, 96, 0.14)',
              color: '#f2cc60',
              fontSize: 10.5,
              fontWeight: 700
            }}
          >
            {lang}
          </span>
        </div>
      </div>
      <pre className="code-pre">
        {tokens.map((t, idx) =>
          t.cls ? (
            <span key={idx} className={t.cls}>
              {t.text}
            </span>
          ) : (
            <React.Fragment key={idx}>{t.text}</React.Fragment>
          )
        )}
      </pre>
    </div>
  );
}
