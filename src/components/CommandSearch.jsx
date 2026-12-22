import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Search, X, ArrowRight, BookOpen, Layers } from 'lucide-react';
import YouTubeIcon from './YouTubeIcon';

export default function CommandSearch({ isOpen, onClose, curriculum, videosByCode, onNavigate }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const out = [];
    curriculum.semesters.forEach((sem) => {
      if (!q || sem.title.toLowerCase().includes(q) || sem.stage.toLowerCase().includes(q)) {
        out.push({
          type: 'semester',
          title: sem.title,
          sub: `${sem.stage} · ${sem.subjects.length} Subjects`,
          to: `/semester/${sem.num}`
        });
      }
      sem.subjects.forEach((sub) => {
        const matchSub =
          !q ||
          sub.name.toLowerCase().includes(q) ||
          sub.code.toLowerCase().includes(q) ||
          (sub.desc && sub.desc.toLowerCase().includes(q));
        if (matchSub) {
          out.push({
            type: 'subject',
            title: sub.name,
            code: sub.code,
            sub: `${sem.title} · ${sub.ects} ECTS`,
            to: `/subject/${sub.code}`
          });
        }
        const vids = videosByCode[sub.code]?.youtube || [];
        vids.forEach((v) => {
          if (q && (v.title.toLowerCase().includes(q) || 'youtube'.includes(q))) {
            out.push({
              type: 'youtube',
              title: v.title,
              code: sub.code,
              sub: `YouTube ${v.kind || 'Playlist'} · ${sub.name}`,
              href: v.url
            });
          }
        });
      });
    });
    return out.slice(0, 18);
  }, [query, curriculum, videosByCode]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel" role="dialog" aria-label="Global search">
        <div className="modal-search-bar">
          <Search size={17} color="var(--ink-muted)" />
          <input
            ref={inputRef}
            type="text"
            className="modal-search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any semester, subject, course code, or YouTube playlist..."
          />
          <button type="button" className="icon-btn" style={{ width: 30, height: 30 }} onClick={onClose} aria-label="Close search">
            <X size={15} />
          </button>
        </div>

        <div className="modal-results">
          {results.length === 0 ? (
            <div style={{ padding: '28px 16px', textAlign: 'center', color: 'var(--ink-muted)', fontSize: 13.5 }}>
              No matching semesters, subjects, or playlists found.
            </div>
          ) : (
            results.map((r, idx) => (
              <button
                key={r.title + idx}
                type="button"
                className="modal-item"
                onClick={() => {
                  onClose();
                  if (r.href) {
                    window.open(r.href, '_blank', 'noopener,noreferrer');
                  } else {
                    onNavigate(r.to);
                  }
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 11, minWidth: 0 }}>
                  {r.type === 'semester' ? (
                    <Layers size={16} color="var(--accent)" />
                  ) : r.type === 'youtube' ? (
                    <YouTubeIcon size={16} color="var(--crimson)" />
                  ) : (
                    <BookOpen size={16} color="var(--ink-secondary)" />
                  )}
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 13.5, fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {r.title}
                    </div>
                    <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>{r.sub}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                  {r.code && <span className="code-chip">{r.code}</span>}
                  <ArrowRight size={14} color="var(--ink-muted)" />
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
