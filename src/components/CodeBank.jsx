import React, { useState } from 'react';
import { Eye, EyeOff, Play, Terminal, FileText, ExternalLink } from 'lucide-react';
import CodeBlock from './CodeBlock';

export default function CodeBank({
  items,
  isInteractive,
  subjectCode,
  onPlayMarathon,
  onOpenExamPaper
}) {
  const [revealed, setRevealed] = useState({});

  const toggleAll = (val) => {
    const next = {};
    items.forEach((it) => {
      next[it.id] = val;
    });
    setRevealed(next);
  };

  if (!items.length) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '40px 24px' }}>
        <p className="card-desc">No code snippets match your current filter or search.</p>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {isInteractive && (
        <div
          className="toolbar"
          style={{
            marginBottom: 0,
            background: 'var(--bg-surface)',
            padding: '18px 20px'
          }}
        >
          <div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 11.5, fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              <Terminal size={13} />
              <span>Verified Code-Output Bank</span>
            </div>
            <h2 style={{ margin: '4px 0 0', fontFamily: 'var(--font-serif)', fontSize: 21 }}>
              {items.length} Code-Output Questions
            </h2>
            <p className="section-desc">
              Trace each snippet mentally first, then reveal the verified output and execution trace.
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => toggleAll(true)}>
              <Eye size={13} />
              <span>Reveal All</span>
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => toggleAll(false)}>
              <EyeOff size={13} />
              <span>Hide All</span>
            </button>
            {onPlayMarathon && (
              <button type="button" className="btn btn-emerald btn-sm" onClick={onPlayMarathon}>
                <Play size={13} />
                <span>Play All {items.length} as Quiz</span>
              </button>
            )}
          </div>
        </div>
      )}

      <div className="cards-grid-2">
        {items.map((it, idx) => {
          const isShown = !!revealed[it.id];
          return (
            <article key={it.id} className="card">
              <div>
                <div className="flagship-top" style={{ marginBottom: 8 }}>
                  <span className="badge badge-emerald">
                    {it.badge || it.category || 'Exam'} &middot; {it.year || 'Archive'}
                  </span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink-muted)' }}>
                    Code #{idx + 1}
                  </span>
                </div>
                <h3 className="card-title" style={{ fontSize: 15 }}>
                  {it.section || it.examTitle}
                </h3>
                {it.section && (
                  <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginTop: 3 }}>
                    {it.examTitle}
                  </div>
                )}
                {!it.section && it.context && (
                  <p className="card-desc" style={{ marginTop: 6 }}>{it.context}</p>
                )}
                <CodeBlock
                  code={it.code}
                  filename={it.filename || `${subjectCode}_Code_${idx + 1}`}
                  lang={it.lang || (subjectCode === 'IOP302' ? 'Java' : 'Code')}
                />
              </div>

              <div style={{ paddingTop: 12, borderTop: '1px solid var(--border-hairline)' }}>
                {isInteractive ? (
                  !isShown ? (
                    <button
                      type="button"
                      className="btn btn-primary"
                      style={{ width: '100%' }}
                      onClick={() => setRevealed((r) => ({ ...r, [it.id]: true }))}
                    >
                      <Eye size={14} />
                      <span>Reveal Output &amp; Trace</span>
                    </button>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                      <div
                        style={{
                          borderRadius: 10,
                          background: 'var(--code-bg)',
                          border: '1px solid var(--accent-border)',
                          padding: '12px 14px'
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                          <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#7ee787' }}>
                            Expected Console Output
                          </span>
                          <button
                            type="button"
                            style={{ border: 'none', background: 'transparent', color: '#9ca3af', fontSize: 11.5, fontWeight: 600 }}
                            onClick={() => setRevealed((r) => ({ ...r, [it.id]: false }))}
                          >
                            Hide
                          </button>
                        </div>
                        <pre style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: 12.5, color: '#e6edf3', whiteSpace: 'pre-wrap' }}>
                          {it.answer}
                        </pre>
                      </div>
                      {it.exp && (
                        <div
                          style={{
                            padding: '10px 12px',
                            borderRadius: 10,
                            background: 'var(--accent-soft)',
                            border: '1px solid var(--accent-border)',
                            fontSize: 12.5,
                            color: 'var(--ink-primary)',
                            lineHeight: 1.55
                          }}
                        >
                          <strong style={{ color: 'var(--accent)' }}>Execution Trace:</strong>{' '}
                          {it.exp.replace(/^Trace:\s*/i, '')}
                        </div>
                      )}
                    </div>
                  )
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => onOpenExamPaper(it.examId)}
                    >
                      <FileText size={13} />
                      <span>Open Exam Paper</span>
                    </button>
                    {it.driveId && (
                      <a
                        href={`https://drive.google.com/file/d/${it.driveId}/view`}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink-muted)', display: 'inline-flex', alignItems: 'center', gap: 4 }}
                      >
                        <span>Drive Source</span>
                        <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
