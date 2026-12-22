import React from 'react';
import {
  FileText,
  BookOpen,
  Laptop,
  Play,
  Eye,
  Calendar,
  Terminal,
  Trophy,
  CheckCircle2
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
  const qCount = (exam.questions || []).length;
  const codeCount = isInteractive
    ? (exam.questions || []).filter((q) => q.isCodeQuestion || q.code).length
    : (exam.codeBlocks || []).length;

  const catBadge =
    exam.category === 'Final'
      ? 'badge-emerald'
      : exam.category === 'Midterm'
      ? 'badge-amber'
      : 'badge-neutral';

  return (
    <article className="card">
      <div>
        <div className="flagship-top" style={{ marginBottom: 10 }}>
          <span className="code-chip">{exam.year || 'Archive'}</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span className={`badge ${isPractical ? 'badge-teal' : 'badge-neutral'}`}>
              {isPractical ? <Laptop size={12} /> : <BookOpen size={12} />}
              <span>{exam.track || 'Theoretical'}</span>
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
          <span className="card-meta-item">
            <FileText size={12} />
            {qCount > 0 ? `${qCount} ${isPractical ? 'Steps' : 'Qs'}` : (exam.ext ? `${exam.ext.toUpperCase()} Paper` : 'Exam Sheet')}
          </span>
          {exam.pages > 1 && <span>{exam.pages} pages</span>}
        </div>

        {codeCount > 0 && (
          <div style={{ marginTop: 10 }}>
            <span className="badge badge-amber" style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>
              <Terminal size={12} />
              <span>
                {codeCount} Code {codeCount === 1 ? 'Program' : 'Programs'}
              </span>
            </span>
          </div>
        )}

        {!isInteractive && exam.rawPreview && (
          <p
            className="card-desc"
            style={{
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              marginTop: 10
            }}
          >
            {exam.rawPreview}
          </p>
        )}

        {score && (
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
              fontWeight: 600,
              color: 'var(--accent)'
            }}
          >
            <span className="card-meta-item">
              {isInteractive ? <Trophy size={13} /> : <CheckCircle2 size={13} />}
              {isInteractive ? 'Best Score' : 'Reviewed'}
            </span>
            <span>
              {isInteractive ? `${score.earned}/${score.max} (${score.pct}%)` : score.date || 'Done'}
            </span>
          </div>
        )}
      </div>

      <div className="card-actions">
        <button
          type="button"
          className={`btn btn-sm ${isPractical ? 'btn-teal' : 'btn-primary'}`}
          onClick={() => onOpenPaper(exam.id, 'recreated')}
        >
          <FileText size={13} />
          <span>Exam Paper</span>
        </button>

        {isInteractive ? (
          <>
            <button
              type="button"
              className="btn btn-sm btn-soft"
              onClick={() => onStartQuiz(exam.id)}
            >
              <Play size={13} />
              <span>{isPractical ? 'Steps' : 'Quiz'}</span>
            </button>
            <button
              type="button"
              className="btn btn-sm btn-secondary"
              onClick={() => onViewAnswers(exam.id)}
            >
              <BookOpen size={13} />
              <span>{isPractical ? 'Code' : 'Key'}</span>
            </button>
          </>
        ) : (
          <button
            type="button"
            className="btn btn-sm btn-secondary"
            onClick={() => onOpenPaper(exam.id, 'original')}
          >
            <Eye size={13} />
            <span>Original Scan</span>
          </button>
        )}
      </div>
    </article>
  );
}
