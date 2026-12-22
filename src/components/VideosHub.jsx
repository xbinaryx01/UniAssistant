import React, { useState } from 'react';
import { PlayCircle, ExternalLink, FolderOpen, Send, Link2 } from 'lucide-react';
import YouTubeIcon from './YouTubeIcon';
import { getYouTubeEmbedUrl } from '../utils/highlight';

export default function VideosHub({ subjectName, videoData }) {
  const [openEmbed, setOpenEmbed] = useState(null);
  const yt = videoData?.youtube || [];
  const tg = videoData?.telegram || [];
  const dv = videoData?.driveVideos || [];
  const ext = videoData?.externalLinks || [];
  const total = yt.length + tg.length + dv.length + ext.length;

  if (total === 0) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: '44px 24px', alignItems: 'center' }}>
        <YouTubeIcon size={28} color="var(--ink-muted)" />
        <h3 className="card-title" style={{ marginTop: 8 }}>
          No video links cataloged yet for {subjectName}
        </h3>
        {videoData?.driveFolderId && (
          <a
            href={`https://drive.google.com/drive/folders/${videoData.driveFolderId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            style={{ marginTop: 8 }}
          >
            <FolderOpen size={15} />
            <span>Open Subject Folder in Google Drive</span>
            <ExternalLink size={13} />
          </a>
        )}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
      {yt.length > 0 && (
        <section>
          <div className="section-head">
            <div>
              <h2 className="section-title">YouTube Playlists &amp; Lecture Videos ({yt.length})</h2>
              <p className="section-desc">Curated EPU &amp; student playlists extracted from the department archive.</p>
            </div>
          </div>
          <div className="cards-grid-2">
            {yt.map((v, idx) => {
              const embed = getYouTubeEmbedUrl(v.url);
              const isOpen = openEmbed === v.url;
              return (
                <article key={v.url + idx} className="card">
                  <div>
                    <div className="flagship-top" style={{ marginBottom: 10 }}>
                      <span className="badge badge-crimson">
                        <YouTubeIcon size={13} />
                        <span>YouTube {v.kind || 'Playlist'}</span>
                      </span>
                      <span className="badge badge-neutral">{v.track || 'General'}</span>
                    </div>
                    <h3 className="card-title">{v.title}</h3>
                    {isOpen && embed && (
                      <iframe
                        src={embed}
                        title={v.title}
                        className="yt-embed-frame"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    )}
                  </div>
                  <div className="card-actions">
                    {embed && (
                      <button
                        type="button"
                        className="btn btn-sm btn-secondary"
                        onClick={() => setOpenEmbed(isOpen ? null : v.url)}
                      >
                        <PlayCircle size={14} />
                        <span>{isOpen ? 'Hide Player' : 'Watch Inline'}</span>
                      </button>
                    )}
                    <a
                      href={v.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-crimson"
                    >
                      <span>Open on YouTube</span>
                      <ExternalLink size={13} />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {tg.length > 0 && (
        <section>
          <div className="section-head">
            <div>
              <h2 className="section-title">Telegram Lecture Channels ({tg.length})</h2>
            </div>
          </div>
          <div className="cards-grid-2">
            {tg.map((t, idx) => (
              <a
                key={t.url + idx}
                href={t.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card"
                style={{ flexDirection: 'row', alignItems: 'center' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                  <Send size={18} color="var(--accent)" />
                  <div style={{ minWidth: 0 }}>
                    <div className="card-title" style={{ fontSize: 15 }}>{t.title}</div>
                    <div style={{ fontSize: 12, color: 'var(--ink-muted)' }}>Telegram Video Channel</div>
                  </div>
                </div>
                <span className="btn btn-sm btn-soft" style={{ flex: 'none' }}>
                  Open <ExternalLink size={12} />
                </span>
              </a>
            ))}
          </div>
        </section>
      )}

      {dv.length > 0 && (
        <section>
          <div className="section-head">
            <div>
              <h2 className="section-title">Recorded Drive Video Collections ({dv.length})</h2>
              <p className="section-desc">In-class recordings and lab walkthrough folders hosted on EPU Google Drive.</p>
            </div>
          </div>
          <div className="cards-grid-3">
            {dv.map((f, idx) => (
              <a
                key={f.url + idx}
                href={f.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card"
              >
                <div>
                  <div className="flagship-top" style={{ marginBottom: 10 }}>
                    <span className={`badge ${f.track === 'Practical' ? 'badge-teal' : 'badge-neutral'}`}>
                      {f.track || 'General'}
                    </span>
                    {f.count > 0 && (
                      <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-muted)' }}>
                        {f.count} {f.count === 1 ? 'video' : 'videos'}
                      </span>
                    )}
                  </div>
                  <h3 className="card-title" style={{ fontSize: 15 }}>{f.title}</h3>
                </div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: 12.5,
                    fontWeight: 600,
                    color: 'var(--accent)',
                    paddingTop: 10,
                    borderTop: '1px solid var(--border-hairline)'
                  }}
                >
                  <FolderOpen size={14} />
                  <span>Open Drive Folder</span>
                  <ExternalLink size={12} />
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      {ext.length > 0 && (
        <section>
          <div className="section-head">
            <div>
              <h2 className="section-title">External Practice &amp; Study Links ({ext.length})</h2>
            </div>
          </div>
          <div className="cards-grid-2">
            {ext.map((r, idx) => (
              <a
                key={r.url + idx}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card"
                style={{ flexDirection: 'row', alignItems: 'center', padding: '14px 18px' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                  <Link2 size={16} color="var(--accent)" style={{ flexShrink: 0 }} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 13.5, fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {r.title}
                    </div>
                    <div style={{ fontSize: 11.5, color: 'var(--ink-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {r.url}
                    </div>
                  </div>
                </div>
                <ExternalLink size={14} color="var(--accent)" style={{ flexShrink: 0 }} />
              </a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
