import React from 'react';
import {
  ArrowLeft,
  Eye,
  Play,
  ExternalLink,
  BookOpen,
  FileText
} from 'lucide-react';
import ExamImagePreview from './ExamImagePreview';

/**
 * Reference-only viewer for the original exam paper scan (PDF / Image on Google Drive).
 * Rewritten/recreated OCR papers have been removed — interactive practice lives in Quiz & Answers.
 */
export default function ExamPaperView({
  exam,
  subject,
  hasVerifiedQuiz = false,
  onBack,
  onStartQuiz,
  onViewAnswers
}) {
  const driveViewUrl = exam.driveId ? `https://drive.google.com/file/d/${exam.driveId}/view` : null;
  const drivePreviewUrl = exam.driveId ? `https://drive.google.com/file/d/${exam.driveId}/preview` : null;
  const dateText = exam.date || exam.year || exam.category || '';

  return (
    <div>
      {/* Sticky Top Action Bar */}
      <div className="paper-topbar no-print">
        <div className="container paper-topbar-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
            <button type="button" className="btn btn-hero-ghost btn-sm" onClick={onBack}>
              <ArrowLeft size={14} />
              <span>Back</span>
            </button>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 11, color: '#94a3b8', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {subject.code} &middot; Original Exam Reference {dateText ? `· ${dateText}` : ''}
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {exam.title}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 7 }}>
            {hasVerifiedQuiz && onViewAnswers && (
              <button type="button" className="btn btn-indigo btn-sm" onClick={onViewAnswers}>
                <BookOpen size={13} />
                <span>Answers</span>
              </button>
            )}

            {hasVerifiedQuiz && onStartQuiz && (
              <button type="button" className="btn btn-emerald btn-sm" onClick={onStartQuiz}>
                <Play size={13} />
                <span>Quiz</span>
              </button>
            )}

            {driveViewUrl && (
              <a href={driveViewUrl} target="_blank" rel="noopener noreferrer" className="btn btn-hero-ghost btn-sm">
                <span>Open Fullscreen</span>
                <ExternalLink size={12} />
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingTop: 20, paddingBottom: 40 }}>
        {exam.track === 'Practical' && (
          <div
            className="card"
            style={{
              marginBottom: 18,
              borderLeft: '4px solid var(--accent)',
              background: 'var(--accent-soft)'
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--accent)', marginBottom: 4 }}>
              Practical Exam Advice
            </div>
            <div style={{ fontSize: 13.5, lineHeight: 1.6, color: 'var(--ink)' }}>
              Read all requirements on the original paper carefully before starting. Break the task into small steps (setup / inputs → core logic or drawing → formatting / output), test each part as you build it, and save your work frequently.
            </div>
          </div>
        )}

        {drivePreviewUrl ? (
          <div className="drive-iframe-box">
            <div
              style={{
                padding: '12px 18px',
                borderBottom: '1px solid var(--border-hairline)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                fontSize: 12.5
              }}
            >
              <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Eye size={14} color="var(--accent)" />
                <span>Original Exam Paper ({(exam.ext || 'PDF').toUpperCase()} — Reference Only)</span>
              </strong>
              <a
                href={driveViewUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--indigo)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 5, whiteSpace: 'nowrap' }}
              >
                <span>Open on Drive</span>
                <ExternalLink size={13} />
              </a>
            </div>
            <iframe src={drivePreviewUrl} title={exam.title} className="drive-iframe" allow="autoplay" />
          </div>
        ) : Array.isArray(exam.images) && exam.images.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {exam.images.map((src, idx) => (
              <ExamImagePreview
                key={src}
                imageUrl={src}
                previewUrl={exam.previewUrl}
                driveId={exam.driveId}
                title={`Original Exam Paper — Page ${idx + 1} of ${exam.images.length}`}
              />
            ))}
          </div>
        ) : exam.imageUrl ? (
          <ExamImagePreview
            imageUrl={exam.imageUrl}
            previewUrl={exam.previewUrl}
            driveId={exam.driveId}
            title={`Original Exam Paper — ${exam.title}`}
          />
        ) : (
          <div className="empty-state">
            <FileText size={32} style={{ margin: '0 auto 10px', opacity: 0.4 }} />
            <div style={{ fontWeight: 700, marginBottom: 6 }}>No external scan attached</div>
            <div style={{ fontSize: 13 }}>
              Use <strong>Quiz</strong> or <strong>Answers</strong> to study all questions directly.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
