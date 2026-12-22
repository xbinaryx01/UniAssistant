import React, { useState, useMemo } from 'react';
import {
  ArrowLeft,
  Printer,
  Eye,
  EyeOff,
  Play,
  ExternalLink,
  CheckCircle2,
  FileText
} from 'lucide-react';
import CodeBlock from './CodeBlock';

export default function ExamPaperView({
  exam,
  semester,
  subject,
  isInteractive,
  initialTab = 'recreated',
  isReviewed,
  onToggleReviewed,
  onBack,
  onStartQuiz
}) {
  const [paperTab, setPaperTab] = useState(initialTab);
  const [showSolutions, setShowSolutions] = useState(false);

  const driveViewUrl = exam.driveId ? `https://drive.google.com/file/d/${exam.driveId}/view` : null;
  const drivePreviewUrl = exam.driveId ? `https://drive.google.com/file/d/${exam.driveId}/preview` : null;

  const groupedSections = useMemo(() => {
    if (!isInteractive) return [];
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
  }, [exam, isInteractive]);

  const driveQuestions = exam.questions || [];
  const hasRecreatedContent = isInteractive
    ? groupedSections.length > 0
    : driveQuestions.length > 0 || (exam.codeBlocks && exam.codeBlocks.length > 0);

  return (
    <div>
      {/* Sticky Exam Paper Action Bar */}
      <div className="paper-topbar no-print">
        <div className="container paper-topbar-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={onBack}>
              <ArrowLeft size={14} />
              <span>Back</span>
            </button>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 11.5, color: 'var(--ink-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {semester.title} &middot; {subject.code} &middot; {exam.track || 'Theoretical'} {exam.category || 'Exam'}
              </div>
              <div style={{ fontSize: 14, fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {exam.title}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8 }}>
            {!isInteractive && drivePreviewUrl && (
              <div className="mode-tabs">
                <button
                  type="button"
                  className={`mode-tab ${paperTab === 'recreated' ? 'active' : ''}`}
                  style={{ padding: '6px 11px', fontSize: 12 }}
                  onClick={() => setPaperTab('recreated')}
                >
                  <FileText size={13} />
                  <span>Recreated Paper</span>
                </button>
                <button
                  type="button"
                  className={`mode-tab ${paperTab === 'original' ? 'active' : ''}`}
                  style={{ padding: '6px 11px', fontSize: 12 }}
                  onClick={() => setPaperTab('original')}
                >
                  <Eye size={13} />
                  <span>Original Scan</span>
                </button>
              </div>
            )}

            {isInteractive && (
              <button
                type="button"
                className={`btn btn-sm ${showSolutions ? 'btn-emerald' : 'btn-secondary'}`}
                onClick={() => setShowSolutions((s) => !s)}
              >
                {showSolutions ? <EyeOff size={14} /> : <Eye size={14} />}
                <span>{showSolutions ? 'Hide Key (Exam Mode)' : 'Show Answer Key'}</span>
              </button>
            )}

            {!isInteractive && onToggleReviewed && (
              <button
                type="button"
                className={`btn btn-sm ${isReviewed ? 'btn-emerald' : 'btn-secondary'}`}
                onClick={onToggleReviewed}
              >
                <CheckCircle2 size={14} />
                <span>{isReviewed ? 'Reviewed' : 'Mark Reviewed'}</span>
              </button>
            )}

            <button type="button" className="btn btn-secondary btn-sm" onClick={() => window.print()}>
              <Printer size={14} />
              <span>Print / PDF</span>
            </button>

            {isInteractive && onStartQuiz && (
              <button type="button" className="btn btn-primary btn-sm" onClick={onStartQuiz}>
                <Play size={14} />
                <span>Play Quiz</span>
              </button>
            )}

            {driveViewUrl && (
              <a
                href={driveViewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-soft btn-sm"
              >
                <span>Drive</span>
                <ExternalLink size={12} />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Main Sheet or Original Scan Iframe */}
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
              <strong>Original Google Drive Exam Document ({(exam.ext || 'FILE').toUpperCase()})</strong>
              <a
                href={driveViewUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--accent)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 5 }}
              >
                <span>Open Fullscreen</span>
                <ExternalLink size={13} />
              </a>
            </div>
            <iframe src={drivePreviewUrl} title={exam.title} className="drive-iframe" allow="autoplay" />
          </div>
        ) : (
          <article className="exam-sheet">
            {/* Official EPU Header Box */}
            <header className="exam-header-box">
              <div className="exam-header-col">
                <div style={{ fontSize: 10.5, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#4b5563', fontWeight: 700 }}>
                  Ministry of Higher Education &amp; Scientific Research
                </div>
                <div style={{ fontSize: 14.5, fontWeight: 800, color: '#111827', marginTop: 2 }}>
                  Erbil Polytechnic University
                </div>
                <div>Technical College of Computer &amp; Informatics Engineering</div>
                <div style={{ fontWeight: 700, color: '#0f6e55', marginTop: 2 }}>
                  Dept. of Information Systems Engineering
                </div>
              </div>

              <div className="exam-header-col exam-header-center">
                <div className="epu-seal">EPU</div>
                <div style={{ fontWeight: 800, color: '#111827', fontSize: 12.5 }}>
                  Academic Year: {exam.year || 'EPU Archive'}
                </div>
                <div
                  style={{
                    marginTop: 6,
                    display: 'inline-block',
                    padding: '3px 10px',
                    borderRadius: 999,
                    fontSize: 11,
                    fontWeight: 700,
                    background: exam.track === 'Practical' ? '#e4f7f5' : '#e6f3ee',
                    color: exam.track === 'Practical' ? '#0f766e' : '#0f6e55'
                  }}
                >
                  {exam.track || 'Theoretical'} &mdash; {exam.badge || exam.category || 'Exam'}
                </div>
              </div>

              <div className="exam-header-col">
                <div>
                  <strong style={{ color: '#4b5563' }}>Class:</strong>{' '}
                  <strong>{semester.title} ({semester.stage})</strong>
                </div>
                <div>
                  <strong style={{ color: '#4b5563' }}>Subject:</strong>{' '}
                  <strong>{subject.name}</strong>
                </div>
                <div>
                  <strong style={{ color: '#4b5563' }}>Code:</strong>{' '}
                  <strong style={{ fontFamily: 'var(--font-mono)' }}>{exam.code || subject.code}</strong>
                </div>
                <div>
                  <strong style={{ color: '#4b5563' }}>Date / Paper:</strong>{' '}
                  <span>{exam.date || exam.title}</span>
                </div>
              </div>
            </header>

            {/* INTERACTIVE STRUCTURED EXAM BODY (IOP302 / WED304) */}
            {isInteractive &&
              groupedSections.map((sec) => (
                <section key={sec.name} className="exam-q-section">
                  <h2 className="exam-q-heading">
                    <span>{sec.name}</span>
                    <span style={{ fontSize: 12, fontFamily: 'var(--font-sans)', color: '#6b7280', fontWeight: 600 }}>
                      {sec.items.length} {sec.items.length === 1 ? 'Item' : 'Items'}
                    </span>
                  </h2>

                  {sec.items.map((it, qIdx) => (
                    <div key={it.num} className="exam-q-item">
                      <div className="exam-q-prompt">
                        <strong style={{ marginRight: 6 }}>{qIdx + 1}.</strong>
                        {it.q}
                      </div>

                      {it.code && (
                        <CodeBlock
                          code={it.code}
                          filename={it.filename || `${subject.code}_Q${qIdx + 1}`}
                          lang={subject.code === 'IOP302' ? 'Java' : 'HTML / JS'}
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
                              <strong>Explanation:</strong> {it.exp}
                            </div>
                          )}
                        </>
                      ) : showSolutions ? (
                        <div className="exam-answer-box">
                          <div style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>
                            {it.code ? 'Verified Console Output:' : it.codeAnswer ? 'Verified Code Solution:' : 'Model Answer:'}
                          </div>
                          {it.codeAnswer ? (
                            <CodeBlock
                              code={it.answer}
                              filename={it.filename || 'Solution.java'}
                              lang={subject.code === 'IOP302' ? 'Java' : 'Code'}
                            />
                          ) : (
                            <pre
                              style={{
                                margin: 0,
                                fontFamily: 'var(--font-mono)',
                                fontSize: 12.5,
                                whiteSpace: 'pre-wrap',
                                wordBreak: 'break-word'
                              }}
                            >
                              {it.answer}
                            </pre>
                          )}
                          {it.exp && (
                            <div style={{ marginTop: 8, fontSize: 12.5, color: '#1f2937' }}>
                              <strong>Note:</strong> {it.exp}
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="exam-answer-lines">
                          <div className="exam-blank-line" />
                          {(it.code || it.codeAnswer) && <div className="exam-blank-line" />}
                        </div>
                      )}
                    </div>
                  ))}
                </section>
              ))}

            {/* GOOGLE DRIVE RECREATED EXAM BODY (SEMESTERS 1–8) */}
            {!isInteractive && hasRecreatedContent && (
              <>
                {driveQuestions.map((q, idx) => (
                  <section key={idx} className="exam-q-section">
                    <h2 className="exam-q-heading">
                      <span>{q.label || `Q${idx + 1}`}</span>
                      {q.marks && (
                        <span style={{ fontSize: 12, fontFamily: 'var(--font-sans)', color: '#4b5563', fontWeight: 700 }}>
                          {q.marks}
                        </span>
                      )}
                    </h2>
                    {q.text && <div className="exam-q-prompt">{q.text}</div>}
                    {q.code && (
                      <CodeBlock
                        code={q.code}
                        filename={q.filename || `${subject.code}_Q${idx + 1}`}
                        lang={q.lang || exam.lang || 'Code'}
                      />
                    )}
                  </section>
                ))}

                {!driveQuestions.length &&
                  (exam.codeBlocks || []).map((cb, idx) => (
                    <section key={idx} className="exam-q-section">
                      <h2 className="exam-q-heading">
                        <span>Exam Code Listing {(exam.codeBlocks || []).length > 1 ? `#${idx + 1}` : ''}</span>
                      </h2>
                      <CodeBlock
                        code={cb.code}
                        filename={cb.filename || exam.sourceName || 'ExamCode'}
                        lang={cb.lang || exam.lang || 'Code'}
                      />
                    </section>
                  ))}

                {(exam.method === 'pdf_ocr' || exam.method === 'img_ocr') && drivePreviewUrl && (
                  <div
                    className="no-print"
                    style={{
                      marginTop: 24,
                      padding: '14px 16px',
                      borderRadius: 10,
                      background: '#fef3db',
                      border: '1px solid rgba(180, 83, 9, 0.28)',
                      color: '#78350f',
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 12,
                      fontSize: 12.5
                    }}
                  >
                    <div>
                      <strong>OCR Recreated Paper:</strong> Extracted from a scanned exam sheet. Switch to{' '}
                      <strong>Original Scan</strong> to verify any circuit diagram, math symbol, or figure.
                    </div>
                    <button
                      type="button"
                      className="btn btn-sm btn-primary"
                      onClick={() => setPaperTab('original')}
                    >
                      <Eye size={13} />
                      <span>View Original Scan</span>
                    </button>
                  </div>
                )}
              </>
            )}

            {/* VISUAL / DIAGRAM-ONLY FALLBACK */}
            {!isInteractive && !hasRecreatedContent && (
              <div style={{ textAlign: 'center', padding: '36px 16px' }}>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 20, margin: '0 0 8px' }}>
                  Diagram / Drawing / Tool-Based Exam Sheet
                </h3>
                <p style={{ fontSize: 13.5, color: '#4b5563', maxWidth: 480, margin: '0 auto 20px' }}>
                  This exam ({(exam.ext || 'file').toUpperCase()}) contains technical drawings, circuits, Packet Tracer labs, or scanned diagrams. Preview the original sheet right here or open it in Google Drive.
                </p>
                <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 10 }}>
                  {drivePreviewUrl && (
                    <button type="button" className="btn btn-primary" onClick={() => setPaperTab('original')}>
                      <Eye size={15} />
                      <span>Preview Original Scan</span>
                    </button>
                  )}
                  {driveViewUrl && (
                    <a href={driveViewUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                      <span>Open in Google Drive</span>
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              </div>
            )}

            <footer
              style={{
                marginTop: 28,
                paddingTop: 14,
                borderTop: '1px solid #d1d5db',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                gap: 10,
                fontSize: 12,
                color: '#4b5563'
              }}
            >
              <span>
                <strong>Lecturer:</strong> {exam.lecturer || subject.lecturer || 'EPU ISE Faculty'}
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>
                {exam.sourceName || `${subject.code} Exam Sheet`}
              </span>
            </footer>
          </article>
        )}
      </div>
    </div>
  );
}
