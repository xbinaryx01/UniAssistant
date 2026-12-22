import React from 'react';
import {
  FileText,
  BookOpen,
  Laptop,
  Play,
  Calendar,
  Terminal,
  Trophy,
  ExternalLink,
  Eye
} from 'lucide-react';

export default function ExamCard({
  exam,
  score,
  isInteractive,
  onOpenPaper,
  onStartQuiz,
  onViewAnswers
}) {
  const isPractical = exam.track === 'Practical';
  const hasVerifiedQuiz = isInteractive || exam.method === 'curated' || exam.method === 'code';
  const qCount = (exam.questions || []).length;
  const codeCount =
    isInteractive || exam.method === 'curated'
      ? (exam.questions || []).filter((q) => q.isCodeQuestion || q.code || q.codeAnswer).length
      : exam.method === 'code'
      ? Math.max((exam.codeBlocks || []).length, 1)
      : 0;

  const driveViewUrl = exam.driveId ? `https://drive.google.com/file/d/${exam.driveId}/view` : null;

  const catBadge =
    exam.category === 'Final'
      ? 'badge-indigo'
      : exam.category === 'Midterm'
      ? 'badge-amber'
      : 'badge-emerald';

  return (
    <article className={`card ${isPractical ? 'card-practical' : 'card-theory'}`}>
      <div>
        <div className="flagship-top" style={{ marginBottom: 10 }}>
          <span className="code-chip">{exam.date || exam.year || 'Archive'}</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
            <span className={`badge ${isPractical ? 'badge-teal' : 'badge-neutral'}`}>
              {isPractical ? <Laptop size={12} /> : <BookOpen size={12} />}
              <span>{isPractical ? 'Practical Labs' : 'Theoretical'}</span>
            </span>
            <span className={`badge ${catBadge}`}>{exam.badge || exam.category || 'Exam'}</span>
          </div>
        </div>

        <h3 className="card-title">{exam.title}</h3>
        {exam.lecturer && (
          <div style={{ fontSize: 12, color: 'var(--ink-muted)', marginTop: 4 }}>
            {exam.lecturer}
          </div>
        )}

        <div className="card-meta-row" style={{ marginTop: 10 }}>
          {exam.date && (
            <span className="card-meta-item">
              <Calendar size={12} />
              {exam.date}
            </span>
          )}
          {hasVerifiedQuiz ? (
            <span className="card-meta-item">
              <FileText size={12} />
              {qCount} {isPractical ? 'Steps' : 'Qs'}
            </span>
          ) : (
            <span className="card-meta-item" style={{ color: 'var(--indigo)', fontWeight: 600 }}>
              <Eye size={12} />
              Original Paper ({(exam.ext || 'PDF').toUpperCase()})
            </span>
          )}
        </div>

        {codeCount > 0 && (
          <div style={{ marginTop: 10 }}>
            <span className="badge badge-amber" style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>
              <Terminal size={12} />
              <span>
                {codeCount} {codeCount === 1 ? 'Code Block' : 'Code Blocks'}
              </span>
            </span>
          </div>
        )}

        {hasVerifiedQuiz && score && (
          <div
            style={{
              marginTop: 12,
              padding: '7px 10px',
              borderRadius: 9,
              background: 'var(--accent-soft)',
              border: '1px solid var(--accent-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: 12,
              fontWeight: 700,
              color: 'var(--accent)'
            }}
          >
            <span className="card-meta-item">
              <Trophy size={13} />
              Score
            </span>
            <span>
              {score.earned}/{score.max} ({score.pct}%)
            </span>
          </div>
        )}
      </div>

      {/* Curated/Code exams get Quiz + Answers (+ Original Paper if Drive scan exists).
          Raw OCR exams show ONLY Original Paper reference — zero broken OCR text! */}
      <div className="card-actions">
        {hasVerifiedQuiz ? (
          <>
            <button
              type="button"
              className={`btn btn-sm ${isPractical ? 'btn-teal' : 'btn-primary'}`}
              onClick={() => onStartQuiz(exam.id)}
            >
              <Play size={13} />
              <span>Quiz</span>
            </button>
            <button
              type="button"
              className="btn btn-sm btn-soft"
              onClick={() => onViewAnswers(exam.id)}
            >
              <BookOpen size={13} />
              <span>Answers</span>
            </button>
            {(exam.driveId || exam.imageUrl) && (
              <button
                type="button"
                className="btn btn-sm btn-secondary"
                onClick={() => onOpenPaper(exam.id)}
              >
                <FileText size={13} />
                <span>Paper</span>
              </button>
            )}
          </>
        ) : (
          <>
            {exam.driveId && (
              <button
                type="button"
                className="btn btn-sm btn-soft"
                onClick={() => onOpenPaper(exam.id)}
              >
                <Eye size={13} />
                <span>Original Paper</span>
              </button>
            )}
            {driveViewUrl && (
              <a
                href={driveViewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-secondary"
              >
                <span>Drive</span>
                <ExternalLink size={12} />
              </a>
            )}
          </>
        )}
      </div>
    </article>
  );
}
