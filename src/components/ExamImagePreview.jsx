import React, { useState } from 'react';
import { ExternalLink, Image as ImageIcon } from 'lucide-react';

export default function ExamImagePreview({ imageUrl, previewUrl, title = 'Exam Diagram', driveId }) {
  const [imgFailed, setImgFailed] = useState(false);
  const fullUrl = driveId
    ? `https://drive.google.com/file/d/${driveId}/view`
    : previewUrl || imageUrl;

  if (!imageUrl && !previewUrl) return null;

  return (
    <div className="exam-img-box">
      <div className="exam-img-head">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          <ImageIcon size={13} color="var(--indigo)" style={{ flexShrink: 0 }} />
          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{title}</span>
        </span>
        {fullUrl && (
          <a
            href={fullUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: 'var(--indigo)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              fontWeight: 700,
              whiteSpace: 'nowrap',
              flexShrink: 0
            }}
          >
            <span>Open Full</span>
            <ExternalLink size={12} />
          </a>
        )}
      </div>

      {!imgFailed && imageUrl ? (
        <img
          src={imageUrl}
          alt={title}
          className="exam-img-el"
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
        />
      ) : previewUrl ? (
        <div style={{ background: '#ffffff' }}>
          <iframe
            src={previewUrl}
            title={title}
            style={{ width: '100%', height: 420, border: 0, display: 'block', background: '#f8fafc' }}
            allow="autoplay"
          />
          {fullUrl && (
            <div style={{ padding: '8px 12px', textAlign: 'center', background: 'var(--bg-subtle)', borderTop: '1px solid var(--border-hairline)', fontSize: 12 }}>
              <a href={fullUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--indigo)', fontWeight: 700 }}>
                Image not loading? Tap here to open directly in Google Drive &rarr;
              </a>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
