import React, { useState } from 'react';
import { ExternalLink, Image as ImageIcon } from 'lucide-react';

export default function ExamImagePreview({ imageUrl, previewUrl, title = 'Exam Diagram', driveId }) {
  const [failed, setFailed] = useState(false);
  const fullUrl = driveId
    ? `https://drive.google.com/file/d/${driveId}/view`
    : previewUrl || imageUrl;

  if (!imageUrl && !previewUrl) return null;

  return (
    <div className="exam-img-box">
      <div className="exam-img-head">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <ImageIcon size={13} color="var(--indigo)" />
          <span>{title}</span>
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
              fontWeight: 700
            }}
          >
            <span>Open Full</span>
            <ExternalLink size={12} />
          </a>
        )}
      </div>

      {!failed && imageUrl ? (
        <img
          src={imageUrl}
          alt={title}
          className="exam-img-el"
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : previewUrl ? (
        <iframe
          src={previewUrl}
          title={title}
          style={{ width: '100%', height: 420, border: 0, display: 'block', background: '#f8fafc' }}
          allow="autoplay"
        />
      ) : null}
    </div>
  );
}
