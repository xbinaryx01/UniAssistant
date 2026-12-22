import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Trophy,
  Flame,
  RotateCcw,
  Eye,
  EyeOff,
  BookOpen,
  Lightbulb,
  Play,
  FileText
} from 'lucide-react';
import CodeBlock from './CodeBlock';

export function QuizEngine({ item, subjectCode, onComplete, onBack, onOpenPaper, onViewAnswers }) {
  const [qIndex, setQIndex] = useState(0);
  const [points, setPoints] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [revealedOpen, setRevealedOpen] = useState(false);
  const [guess, setGuess] = useState('');
  const [results, setResults] = useState([]);
  const [finished, setFinished] = useState(false);

  const questions = item.questions || [];
  const q = questions[qIndex];
  const lang = subjectCode === 'IOP302' ? 'Java' : 'HTML / JS';

  const handleSelectMcq = (idx) => {
    if (answered) return;
    const ok = idx === q.ansIdx;
    const earned = ok ? 10 : 0;
    const nextStreak = ok ? streak + 1 : 0;
    setAnswered(true);
    setSelectedOpt(idx);
    setPoints((p) => p + earned);
    setStreak(nextStreak);
    setBestStreak((b) => Math.max(b, nextStreak));
    setResults((r) => [...r, { qIndex, correct: ok, earned }]);
  };

  const handleGradeOpen = (ok) => {
    if (answered) return;
    const earned = ok ? 10 : 0;
    const nextStreak = ok ? streak + 1 : 0;
    setAnswered(true);
    setPoints((p) => p + earned);
    setStreak(nextStreak);
    setBestStreak((b) => Math.max(b, nextStreak));
    setResults((r) => [...r, { qIndex, correct: ok, earned }]);
  };

  const handleNext = () => {
    if (qIndex + 1 < questions.length) {
      setQIndex((i) => i + 1);
      setAnswered(false);
      setSelectedOpt(null);
      setRevealedOpen(false);
      setGuess('');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const maxPts = questions.length * 10;
      onComplete(item.id, points, maxPts);
      setFinished(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleRetry = () => {
    setQIndex(0);
    setPoints(0);
    setStreak(0);
    setBestStreak(0);
    setAnswered(false);
    setSelectedOpt(null);
    setRevealedOpen(false);
    setGuess('');
    setResults([]);
    setFinished(false);
  };

  if (finished) {
    const maxPts = questions.length * 10;
    const pct = maxPts > 0 ? Math.round((points / maxPts) * 100) : 0;
    const correctCount = results.filter((r) => r.correct).length;
    return (
      <div className="container" style={{ paddingTop: 28 }}>
        <div className="quiz-wrap">
          <div className="quiz-card" style={{ textAlign: 'center' }}>
            <div style={{ display: 'inline-flex', padding: 14, borderRadius: 16, background: 'var(--accent-soft)', color: 'var(--accent)', marginBottom: 14 }}>
              <Trophy size={28} />
            </div>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 30, margin: '0 0 6px' }}>
              Quiz Complete &mdash; {pct}%
            </h1>
            <p className="card-desc" style={{ marginBottom: 22 }}>{item.title}</p>

            <div className="cards-grid-3" style={{ marginBottom: 24, textAlign: 'left' }}>
              <div className="metric-tile">
                <div className="metric-label">Score</div>
                <div className="metric-value">{points} / {maxPts}</div>
              </div>
              <div className="metric-tile">
                <div className="metric-label">Correct</div>
                <div className="metric-value">{correctCount} / {questions.length}</div>
              </div>
              <div className="metric-tile">
                <div className="metric-label">Best Streak</div>
                <div className="metric-value">{bestStreak}</div>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10 }}>
              <button type="button" className="btn btn-primary" onClick={handleRetry}>
                <RotateCcw size={14} />
                <span>Retry Quiz</span>
              </button>
              {onOpenPaper && (
                <button type="button" className="btn btn-soft" onClick={onOpenPaper}>
                  <FileText size={14} />
                  <span>View Exam Paper</span>
                </button>
              )}
              {onViewAnswers && (
                <button type="button" className="btn btn-secondary" onClick={onViewAnswers}>
                  <BookOpen size={14} />
                  <span>Full Answer Key</span>
                </button>
              )}
              <button type="button" className="btn btn-secondary" onClick={onBack}>
                <ArrowLeft size={14} />
                <span>Back to Portal</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!q) return null;

  return (
    <div>
      <div className="paper-topbar">
        <div className="container paper-topbar-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={onBack}>
              <ArrowLeft size={14} />
              <span>Exit</span>
            </button>
            <div>
              <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>{q.section}</div>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{item.title}</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 13, fontWeight: 700 }}>
            <span className="card-meta-item" style={{ color: 'var(--accent)' }}>
              <Trophy size={14} /> {points} pts
            </span>
            <span className="card-meta-item" style={{ color: 'var(--amber)' }}>
              <Flame size={14} /> {streak}
            </span>
            <span style={{ color: 'var(--ink-muted)', fontFamily: 'var(--font-mono)', fontSize: 12 }}>
              {qIndex + 1} / {questions.length}
            </span>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="quiz-wrap">
          <div className="quiz-card">
            <div className="quiz-progress-bar">
              <div className="quiz-progress-fill" style={{ width: `${((qIndex + (answered ? 1 : 0)) / questions.length) * 100}%` }} />
            </div>

            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>
              Question {qIndex + 1} of {questions.length}
            </div>
            <h2 style={{ margin: '0 0 14px', fontSize: 18, lineHeight: 1.5, whiteSpace: 'pre-line' }}>
              {q.q}
            </h2>

            {q.code && <CodeBlock code={q.code} filename={q.filename || 'ExamSnippet'} lang={lang} />}

            {q.type === 'mcq' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 18 }}>
                {(q.options || []).map((opt, idx) => {
                  let cls = 'quiz-opt-btn';
                  if (answered) {
                    if (idx === q.ansIdx) cls += ' is-correct';
                    else if (idx === selectedOpt) cls += ' is-wrong';
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={answered}
                      className={cls}
                      onClick={() => handleSelectMcq(idx)}
                    >
                      <span>{opt}</span>
                      {answered && idx === q.ansIdx && <CheckCircle2 size={16} />}
                      {answered && idx === selectedOpt && idx !== q.ansIdx && <XCircle size={16} />}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <textarea
                  rows={3}
                  value={guess}
                  onChange={(e) => setGuess(e.target.value)}
                  placeholder={q.code ? 'Type your predicted console output here before revealing...' : 'Jot down your answer before revealing...'}
                  style={{
                    width: '100%',
                    padding: '12px 14px',
                    borderRadius: 12,
                    border: '1px solid var(--border-medium)',
                    background: 'var(--bg-canvas)',
                    color: 'var(--ink-primary)',
                    fontFamily: q.code ? 'var(--font-mono)' : 'inherit',
                    fontSize: 13.5,
                    resize: 'vertical'
                  }}
                />
                {!revealedOpen ? (
                  <button type="button" className="btn btn-primary" onClick={() => setRevealedOpen(true)}>
                    <Eye size={15} />
                    <span>Reveal Verified Answer</span>
                  </button>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <div
                      style={{
                        padding: '14px 16px',
                        borderRadius: 12,
                        background: 'var(--accent-soft)',
                        border: '1px solid var(--accent-border)'
                      }}
                    >
                      <div style={{ fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--accent)', marginBottom: 6 }}>
                        Verified Answer
                      </div>
                      {q.codeAnswer ? (
                        <CodeBlock code={q.answer} filename={q.filename || 'Solution.java'} lang={lang} />
                      ) : (
                        <pre style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: 13, whiteSpace: 'pre-wrap', color: 'var(--ink-primary)' }}>
                          {q.answer}
                        </pre>
                      )}
                    </div>

                    {!answered && (
                      <div style={{ display: 'flex', gap: 10 }}>
                        <button type="button" className="btn btn-emerald" style={{ flex: 1 }} onClick={() => handleGradeOpen(true)}>
                          <CheckCircle2 size={15} />
                          <span>I Got It Right (+10)</span>
                        </button>
                        <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={() => handleGradeOpen(false)}>
                          <XCircle size={15} />
                          <span>Need Review</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {answered && (
              <div style={{ marginTop: 18, paddingTop: 16, borderTop: '1px solid var(--border-hairline)', display: 'flex', flexDirection: 'column', gap: 12 }}>
                {q.exp && (
                  <div style={{ padding: '12px 14px', borderRadius: 10, background: 'var(--bg-subtle)', fontSize: 13, color: 'var(--ink-secondary)' }}>
                    <strong style={{ color: 'var(--ink-primary)' }}>Explanation:</strong> {q.exp}
                  </div>
                )}
                <button type="button" className="btn btn-primary" onClick={handleNext}>
                  <span>{qIndex + 1 < questions.length ? 'Next Question' : 'Finish & View Score'}</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function AnswerSheetView({ item, subjectCode, onBack, onStartQuiz, onOpenPaper }) {
  const [hideAnswers, setHideAnswers] = useState(false);
  const lang = subjectCode === 'IOP302' ? 'Java' : 'HTML / JS';

  const sections = [];
  const map = new Map();
  (item.questions || []).forEach((q, idx) => {
    const s = q.section || 'Questions';
    if (!map.has(s)) {
      map.set(s, []);
      sections.push(s);
    }
    map.get(s).push({ ...q, num: idx + 1 });
  });

  return (
    <div>
      <div className="paper-topbar">
        <div className="container paper-topbar-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={onBack}>
              <ArrowLeft size={14} />
              <span>Back</span>
            </button>
            <div>
              <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>Complete Answer Key</div>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{item.title}</div>
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setHideAnswers((h) => !h)}>
              {hideAnswers ? <Eye size={14} /> : <EyeOff size={14} />}
              <span>{hideAnswers ? 'Show Answers' : 'Hide Answers'}</span>
            </button>
            {onOpenPaper && (
              <button type="button" className="btn btn-soft btn-sm" onClick={onOpenPaper}>
                <FileText size={14} />
                <span>Exam Paper</span>
              </button>
            )}
            <button type="button" className="btn btn-primary btn-sm" onClick={onStartQuiz}>
              <Play size={14} />
              <span>Play Quiz</span>
            </button>
          </div>
        </div>
      </div>

      <div className="container" style={{ maxWidth: 880 }}>
        {sections.map((sec) => (
          <section key={sec} style={{ marginBottom: 32 }}>
            <h2 className="section-title" style={{ marginBottom: 14, paddingBottom: 8, borderBottom: '1px solid var(--border-medium)' }}>
              {sec}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {map.get(sec).map((it) => (
                <div key={it.num} className="card">
                  <div style={{ fontSize: 15, fontWeight: 700, whiteSpace: 'pre-line' }}>
                    {it.num}. {it.q}
                  </div>
                  {it.code && <CodeBlock code={it.code} filename={it.filename || 'Snippet'} lang={lang} />}
                  {it.type === 'mcq' ? (
                    <>
                      <div className="cards-grid-2" style={{ gap: 8 }}>
                        {(it.options || []).map((o, i) => (
                          <div
                            key={i}
                            style={{
                              padding: '8px 12px',
                              borderRadius: 9,
                              fontSize: 13,
                              border: `1px solid ${!hideAnswers && i === it.ansIdx ? 'var(--accent)' : 'var(--border-hairline)'}`,
                              background: !hideAnswers && i === it.ansIdx ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                              color: !hideAnswers && i === it.ansIdx ? 'var(--accent)' : 'var(--ink-secondary)',
                              fontWeight: !hideAnswers && i === it.ansIdx ? 700 : 500
                            }}
                          >
                            {o}
                          </div>
                        ))}
                      </div>
                      {!hideAnswers && it.exp && (
                        <div style={{ fontSize: 12.5, color: 'var(--ink-muted)' }}>
                          <strong style={{ color: 'var(--accent)' }}>Note:</strong> {it.exp}
                        </div>
                      )}
                    </>
                  ) : (
                    !hideAnswers && (
                      <div style={{ padding: '12px 14px', borderRadius: 10, background: 'var(--accent-soft)', border: '1px solid var(--accent-border)' }}>
                        {it.codeAnswer ? (
                          <CodeBlock code={it.answer} filename={it.filename || 'Solution.java'} lang={lang} />
                        ) : (
                          <pre style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: 12.5, whiteSpace: 'pre-wrap' }}>
                            {it.answer}
                          </pre>
                        )}
                        {it.exp && <div style={{ marginTop: 8, fontSize: 12.5, color: 'var(--ink-secondary)' }}>{it.exp}</div>}
                      </div>
                    )
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

export function TakeawaysView({ lecture, subjectCode, onBack, onStartQuiz }) {
  const lang = subjectCode === 'IOP302' ? 'Java' : 'HTML / CSS / JS';
  return (
    <div>
      <div className="paper-topbar">
        <div className="container paper-topbar-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={onBack}>
              <ArrowLeft size={14} />
              <span>Back</span>
            </button>
            <div>
              <div style={{ fontSize: 11.5, color: 'var(--ink-muted)' }}>{lecture.badge} &middot; {lecture.category}</div>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{lecture.title}</div>
            </div>
          </div>
          <button type="button" className="btn btn-primary btn-sm" onClick={onStartQuiz}>
            <Play size={14} />
            <span>Practice MCQs</span>
          </button>
        </div>
      </div>

      <div className="container" style={{ maxWidth: 880, display: 'flex', flexDirection: 'column', gap: 16 }}>
        {(lecture.takeaways || []).map((t, idx) => (
          <article key={idx} className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--accent)', fontWeight: 700, fontSize: 12 }}>
              <Lightbulb size={15} />
              <span>Concept {idx + 1}</span>
            </div>
            <h3 className="card-title" style={{ fontSize: 18, fontFamily: 'var(--font-serif)' }}>{t.title}</h3>
            <p className="card-desc" style={{ fontSize: 14 }}>{t.desc}</p>
            {t.code && <CodeBlock code={t.code} filename={`Concept_${idx + 1}`} lang={lang} />}
            {t.tip && (
              <div style={{ padding: '10px 14px', borderRadius: 10, background: 'var(--amber-soft)', border: '1px solid var(--amber-border)', color: 'var(--amber)', fontSize: 12.5, fontWeight: 600 }}>
                Exam Tip: {t.tip}
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
