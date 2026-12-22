import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  Printer,
  Eye,
  EyeOff,
  Play,
  ExternalLink,
  Calendar,
  BookOpen,
  FileText
} from 'lucide-react';
import CodeBlock from './CodeBlock';
import ExamImagePreview from './ExamImagePreview';

export default function ExamPaperView({
  exam,
  subject,
  isInteractive,
  initialTab = 'recreated',
  onBack,
  onStartQuiz,
  onViewAnswers,
  t
}) {
  const [paperTab, setPaperTab] = useState(initialTab);
  const [showSolutions, setShowSolutions] = useState(false);

  const driveViewUrl = exam.driveId ? `https://drive.google.com/file/d/${exam.driveId}/view` : null;
  const drivePreviewUrl = exam.driveId ? `https://drive.google.com/file/d/${exam.driveId}/preview` : null;

  const groupedSections = useMemo(() => {
    const sections = [];
    const map = new Map();
    (exam.questions || []).forEach((q, idx) => {
      const sec = q.section || 'Exam Questions';
      if (!map.has(sec)) {
        map.set(sec, []);
        sections.push(sec);
      }
      map.get(sec).push({ ...q, num: idx + 1 });
    });
    return sections.map((name) => ({ name, items: map.get(name) }));
  }, [exam]);

  const dateText = exam.date || exam.year || exam.category || '';
  const isPractical = exam.track === 'Practical';

  return (
    <div>
      {/* Sticky Top Action Bar */}
      <div className="paper-topbar no-print">
        <div className="container paper-topbar-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
            <button type="button" className="btn btn-hero-ghost btn-sm" onClick={onBack}>
              <ArrowLeft size={14} />
              <span>{t('btnBack')}</span>
            </button>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 11, color: '#94a3b8', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {subject.code} &middot; {dateText}
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {exam.title}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 7 }}>
            {!isInteractive && drivePreviewUrl && (
              <div style={{ display: 'inline-flex', gap: 4, background: 'rgba(255,255,255,0.08)', padding: 3, borderRadius: 9 }}>
                <button
                  type="button"
                  className={`btn btn-sm ${paperTab === 'recreated' ? 'btn-emerald' : 'btn-hero-ghost'}`}
                  style={{ border: 'none', padding: '5px 10px' }}
                  onClick={() => setPaperTab('recreated')}
                >
                  <FileText size={12} />
                  <span>{t('recreatedPaper')}</span>
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${paperTab === 'original' ? 'btn-emerald' : 'btn-hero-ghost'}`}
                  style={{ border: 'none', padding: '5px 10px' }}
                  onClick={() => setPaperTab('original')}
                >
                  <Eye size={12} />
                  <span>{t('originalScan')}</span>
                </button>
              </div>
            )}

            <button
              type="button"
              className={`btn btn-sm ${showSolutions ? 'btn-emerald' : 'btn-hero-ghost'}`}
              onClick={() => setShowSolutions((s) => !s)}
            >
              {showSolutions ? <EyeOff size={13} /> : <Eye size={13} />}
              <span>{showSolutions ? t('btnHideKey') : t('btnShowKey')}</span>
            </button>

            <button type="button" className="btn btn-hero-ghost btn-sm" onClick={() => window.print()}>
              <Printer size={13} />
              <span>{t('btnPrint')}</span>
            </button>

            {onViewAnswers && (
              <button type="button" className="btn btn-indigo btn-sm" onClick={onViewAnswers}>
                <BookOpen size={13} />
                <span>{t('btnAnswers')}</span>
              </button>
            )}

            {onStartQuiz && (
              <button type="button" className="btn btn-emerald btn-sm" onClick={onStartQuiz}>
                <Play size={13} />
                <span>{t('btnQuiz')}</span>
              </button>
            )}

            {driveViewUrl && (
              <a href={driveViewUrl} target="_blank" rel="noopener noreferrer" className="btn btn-hero-ghost btn-sm">
                <span>Drive</span>
                <ExternalLink size={12} />
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="container">
        {!isInteractive && paperTab === 'original' && drivePreviewUrl ? (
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
              <strong>{t('originalScan')} ({(exam.ext || 'FILE').toUpperCase()})</strong>
              <a
                href={driveViewUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--indigo)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 5 }}
              >
                <span>{t('viewOriginalScan')}</span>
                <ExternalLink size={13} />
              </a>
            </div>
            <iframe src={drivePreviewUrl} title={exam.title} className="drive-iframe" allow="autoplay" />
          </div>
        ) : (
          <article className="exam-sheet">
            {/* Clean Compact Header — Date & Subject Only */}
            <header className="exam-meta-strip">
              <div>
                <h1 className="exam-meta-subject">{subject.name}</h1>
                <div className="exam-meta-date-row">
                  <span className="card-meta-item">
                    <Calendar size={13} color="var(--accent)" />
                    <span>{t('dateLabel')}: {dateText}</span>
                  </span>
                  <span>&bull;</span>
                  <span>{exam.title}</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <span className={`badge ${isPractical ? 'badge-teal' : 'badge-indigo'}`}>
                  {isPractical ? t('practicalLabs') : t('theoretical')}
                </span>
                <span className="badge badge-emerald">{exam.badge || exam.category || 'Exam'}</span>
              </div>
            </header>

            {/* Show main exam diagram/image right at the top when it's a visual exam */}
            {!isInteractive && exam.isVisual && (exam.imageUrl || exam.previewUrl) && (
              <div style={{ marginBottom: 22 }}>
                <ExamImagePreview
                  imageUrl={exam.imageUrl}
                  previewUrl={exam.previewUrl}
                  driveId={exam.driveId}
                  title={`${t('diagramNotice')} — ${exam.title}`}
                />
              </div>
            )}

            {/* Structured Questions List */}
            {groupedSections.map((sec) => (
              <section key={sec.name} className="exam-q-section">
                <h2 className="exam-q-heading">
                  <span>{sec.name}</span>
                  <span style={{ fontSize: 12, color: 'var(--ink-muted)', fontWeight: 600 }}>
                    {sec.items.length} {sec.items.length === 1 ? 'Q' : 'Qs'}
                  </span>
                </h2>

                {sec.items.map((it, qIdx) => (
                  <div key={it.num} className="exam-q-item">
                    <div className="exam-q-prompt">
                      <strong style={{ marginInlineEnd: 6 }}>{qIdx + 1}.</strong>
                      {it.q}
                    </div>

                    {it.code && (
                      <CodeBlock
                        code={it.code}
                        filename={it.filename || `${subject.code}_Q${qIdx + 1}`}
                        lang={it.lang || (subject.code === 'IOP302' ? 'Java' : 'Code')}
                      />
                    )}

                    {/* Show inline image if question specifically references one (and not already duplicated above) */}
                    {!exam.isVisual && it.imageUrl && (
                      <ExamImagePreview
                        imageUrl={it.imageUrl}
                        previewUrl={it.previewUrl}
                        driveId={exam.driveId}
                        title={`${t('diagramNotice')} — Q${qIdx + 1}`}
                      />
                    )}

                    {it.type === 'mcq' ? (
                      <>
                        <div className="exam-options-grid">
                          {(it.options || []).map((opt, oi) => (
                            <div
                              key={oi}
                              className={`exam-opt ${showSolutions && oi === it.ansIdx ? 'correct' : ''}`}
                            >
                              {opt}
                            </div>
                          ))}
                        </div>
                        {showSolutions && it.exp && (
                          <div className="exam-answer-box">
                            <strong>{t('explanation')}</strong> {it.exp}
                          </div>
                        )}
                      </>
                    ) : showSolutions ? (
                      <div className="exam-answer-box">
                        <div style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--accent)', marginBottom: 6 }}>
                          {it.code ? t('verifiedOutput') : it.codeAnswer ? t('verifiedSolution') : t('modelAnswer')}
                        </div>
                        {it.codeAnswer ? (
                          <CodeBlock
                            code={it.answer}
                            filename={it.filename || 'Solution.java'}
                            lang={subject.code === 'IOP302' ? 'Java' : 'Code'}
                          />
                        ) : (
                          <pre style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: 12.5, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                            {it.answer}
                          </pre>
                        )}
                        {it.exp && (
                          <div style={{ marginTop: 8, fontSize: 12.5, color: 'var(--ink-secondary)' }}>
                            {it.exp}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="exam-answer-lines">
                        <div className="exam-blank-line" />
                      </div>
                    )}
                  </div>
                ))}
              </section>
            ))}
          </article>
        )}
      </div>
    </div>
  );
}
