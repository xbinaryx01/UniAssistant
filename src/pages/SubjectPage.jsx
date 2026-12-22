import React, { useState, useEffect, useMemo } from 'react';
import {
  FileText,
  Terminal,
  BookOpen,
  FolderOpen,
  ExternalLink,
  Laptop,
  Lightbulb,
  Play,
  ListChecks,
  RotateCcw,
  GraduationCap
} from 'lucide-react';
import YouTubeIcon from '../components/YouTubeIcon';
import iopData from '../data/iop302.json';
import wedData from '../data/wed304.json';
import Breadcrumb from '../components/Breadcrumb';
import MetricTile from '../components/MetricTile';
import FilterPills from '../components/FilterPills';
import SearchInput from '../components/SearchInput';
import ExamCard from '../components/ExamCard';
import ExamPaperView from '../components/ExamPaperView';
import CodeBank from '../components/CodeBank';
import VideosHub from '../components/VideosHub';
import { QuizEngine, AnswerSheetView, TakeawaysView } from '../components/QuizEngine';
import {
  loadSubjectScores,
  saveSubjectScore,
  clearSubjectScores
} from '../utils/highlight';

const SEM_CACHE = {};

export default function SubjectPage({ semester, subject, videoData, onNavigate }) {
  const isInteractive = subject.code === 'IOP302' || subject.code === 'WED304';

  const [driveExams, setDriveExams] = useState([]);
  const [loading, setLoading] = useState(!isInteractive);
  const [scores, setScores] = useState(() => loadSubjectScores(subject));

  const [subView, setSubView] = useState({ type: 'home' }); // 'home' | 'paper' | 'quiz' | 'answers' | 'takeaways'
  const [mode, setMode] = useState('exams'); // 'exams' | 'code' | 'lectures' | 'videos'
  const [trackFilter, setTrackFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [lecFilter, setLecFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    setScores(loadSubjectScores(subject));
    setSubView({ type: 'home' });
    setMode('exams');
    setTrackFilter('All');
    setTypeFilter('All');
    setLecFilter('All');
    setSearch('');
    setConfirmReset(false);

    if (isInteractive) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    const semKey = semester.num;
    if (SEM_CACHE[semKey]) {
      setDriveExams(SEM_CACHE[semKey][subject.code] || []);
      setLoading(false);
      return;
    }

    setLoading(true);
    fetch(`./data/exams-sem${semKey}.json`)
      .then((res) => (res.ok ? res.json() : {}))
      .then((bundle) => {
        SEM_CACHE[semKey] = bundle || {};
        if (!cancelled) {
          const list = SEM_CACHE[semKey][subject.code] || [];
          setDriveExams(list);
          setLoading(false);
          if (list.length === 0 && (videoData?.youtube?.length || videoData?.driveVideos?.length)) {
            setMode('videos');
          }
        }
      })
      .catch(() => {
        if (!cancelled) {
          setDriveExams([]);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [subject, semester.num, isInteractive, videoData]);

  const curated = useMemo(() => {
    if (subject.code === 'IOP302') return iopData;
    if (subject.code === 'WED304') return wedData;
    return null;
  }, [subject.code]);

  const exams = useMemo(() => {
    if (isInteractive && curated) {
      return curated.exams.map((e) => ({
        ...e,
        track: e.track || 'Theoretical'
      }));
    }
    return driveExams;
  }, [isInteractive, curated, driveExams]);

  const lectures = useMemo(() => (isInteractive && curated ? curated.lectures || [] : []), [isInteractive, curated]);

  const codeItems = useMemo(() => {
    const list = [];
    if (isInteractive) {
      exams.forEach((exam) => {
        (exam.questions || []).forEach((q, idx) => {
          const include = subject.code === 'IOP302' ? q.isCodeQuestion && q.code : !!q.code;
          if (include) {
            list.push({
              id: `${exam.id}-q${idx}`,
              examId: exam.id,
              examTitle: exam.title,
              category: exam.category,
              badge: exam.badge,
              year: exam.year,
              section: q.section,
              q: q.q,
              code: q.code,
              filename: q.filename || (subject.code === 'IOP302' ? 'Main.java' : 'Snippet.html'),
              lang: subject.code === 'IOP302' ? 'Java' : 'HTML / JS',
              answer: q.answer,
              exp: q.exp
            });
          }
        });
      });
    } else {
      exams.forEach((exam) => {
        if (exam.method === 'curated') {
          (exam.questions || []).forEach((q, idx) => {
            if (q.code && !q.codeAnswer) {
              list.push({
                id: `${exam.id}-q${idx}`,
                examId: exam.id,
                examTitle: exam.title,
                category: exam.category,
                badge: exam.badge || exam.category,
                year: exam.year,
                section: q.section,
                q: q.q,
                code: q.code,
                filename: q.filename || exam.sourceName,
                lang: q.lang || exam.lang || 'Code',
                answer: q.answer,
                exp: q.exp
              });
            }
          });
        }
        if (exam.method === 'code') {
          (exam.codeBlocks || []).forEach((cb, idx) => {
            list.push({
              id: `${exam.id}-cb-${idx}`,
              examId: exam.id,
              examTitle: exam.title,
              category: exam.category,
              badge: exam.category,
              year: exam.year,
              driveId: exam.driveId,
              code: cb.code,
              filename: cb.filename || exam.sourceName,
              lang: cb.lang || exam.lang || 'Code',
              context: cb.context || ''
            });
          });
        }
      });
    }
    return list;
  }, [exams, isInteractive, subject.code]);

  const codeMarathonItem = useMemo(() => {
    if (!codeItems.length) return null;
    return {
      id: `${subject.code.toLowerCase()}-code-marathon`,
      title: `All ${codeItems.length} Code-Output Questions (${subject.shortName || subject.name})`,
      questions: codeItems.map((cq) => ({
        type: 'open',
        section: `${cq.badge || cq.category} · ${cq.section || cq.examTitle}`,
        q: `${cq.examTitle}\n${cq.q || 'Study and solve this code snippet:'}`,
        answer: cq.answer || 'Check the original exam scan or solution key.',
        code: cq.code,
        exp: cq.exp || '',
        filename: cq.filename,
        lang: cq.lang
      }))
    };
  }, [codeItems, subject]);

  const videoCount =
    (videoData?.youtube?.length || 0) +
    (videoData?.telegram?.length || 0) +
    (videoData?.driveVideos?.length || 0) +
    (videoData?.externalLinks?.length || 0);

  const theoCount = exams.filter((e) => e.track !== 'Practical').length;
  const pracCount = exams.filter((e) => e.track === 'Practical').length;
  const doneCount = exams.filter((e) => scores[e.id]).length;

  const filteredExams = useMemo(() => {
    const q = search.trim().toLowerCase();
    return exams.filter((e) => {
      const mTrack = trackFilter === 'All' || (e.track || 'Theoretical') === trackFilter;
      const mType = typeFilter === 'All' || e.category === typeFilter;
      const mQ =
        !q ||
        e.title.toLowerCase().includes(q) ||
        (e.year && e.year.toLowerCase().includes(q)) ||
        (e.date && e.date.toLowerCase().includes(q)) ||
        (e.lecturer && e.lecturer.toLowerCase().includes(q)) ||
        (e.rawPreview && e.rawPreview.toLowerCase().includes(q));
      return mTrack && mType && mQ;
    });
  }, [exams, trackFilter, typeFilter, search]);

  const filteredCode = useMemo(() => {
    const q = search.trim().toLowerCase();
    return codeItems.filter((c) => {
      const mType = typeFilter === 'All' || c.category === typeFilter;
      const mQ =
        !q ||
        c.examTitle.toLowerCase().includes(q) ||
        (c.section && c.section.toLowerCase().includes(q)) ||
        c.code.toLowerCase().includes(q);
      return mType && mQ;
    });
  }, [codeItems, typeFilter, search]);

  const lecCategories = useMemo(() => ['All', ...Array.from(new Set(lectures.map((l) => l.category)))], [lectures]);
  const filteredLectures = useMemo(() => {
    const q = search.trim().toLowerCase();
    return lectures.filter((l) => {
      const mCat = lecFilter === 'All' || l.category === lecFilter;
      const mQ =
        !q ||
        l.title.toLowerCase().includes(q) ||
        (l.shortExplain && l.shortExplain.toLowerCase().includes(q));
      return mCat && mQ;
    });
  }, [lectures, lecFilter, search]);

  const handleSaveQuizScore = (itemId, earned, max) => {
    setScores(saveSubjectScore(subject, itemId, earned, max));
  };

  // ---------------- SUB-VIEW ROUTING ----------------
  if (subView.type === 'paper') {
    const activeExam = exams.find((e) => e.id === subView.id);
    if (activeExam) {
      const hasVerifiedQuiz = isInteractive || activeExam.method === 'curated' || activeExam.method === 'code';
      return (
        <ExamPaperView
          exam={activeExam}
          subject={subject}
          hasVerifiedQuiz={hasVerifiedQuiz}
          onBack={() => setSubView({ type: 'home' })}
          onStartQuiz={hasVerifiedQuiz ? () => setSubView({ type: 'quiz', kind: 'exam', id: activeExam.id }) : null}
          onViewAnswers={hasVerifiedQuiz ? () => setSubView({ type: 'answers', kind: 'exam', id: activeExam.id }) : null}
        />
      );
    }
  }

  if (subView.type === 'quiz') {
    const item =
      subView.kind === 'marathon'
        ? codeMarathonItem
        : subView.kind === 'lecture'
        ? lectures.find((l) => l.id === subView.id)
        : exams.find((e) => e.id === subView.id);
    if (item) {
      return (
        <QuizEngine
          item={item}
          subjectCode={subject.code}
          onComplete={handleSaveQuizScore}
          onBack={() => setSubView({ type: 'home' })}
          onOpenPaper={subView.kind === 'exam' && (item.driveId || item.imageUrl) ? () => setSubView({ type: 'paper', id: item.id }) : null}
          onViewAnswers={subView.kind !== 'marathon' ? () => setSubView({ type: 'answers', kind: subView.kind, id: item.id }) : null}
        />
      );
    }
  }

  if (subView.type === 'answers') {
    const item =
      subView.kind === 'lecture'
        ? lectures.find((l) => l.id === subView.id)
        : exams.find((e) => e.id === subView.id);
    if (item) {
      return (
        <AnswerSheetView
          item={item}
          subjectCode={subject.code}
          onBack={() => setSubView({ type: 'home' })}
          onStartQuiz={() => setSubView({ type: 'quiz', kind: subView.kind, id: item.id })}
          onOpenPaper={subView.kind === 'exam' && (item.driveId || item.imageUrl) ? () => setSubView({ type: 'paper', id: item.id }) : null}
        />
      );
    }
  }

  if (subView.type === 'takeaways') {
    const lec = lectures.find((l) => l.id === subView.id);
    if (lec) {
      return (
        <TakeawaysView
          lecture={lec}
          subjectCode={subject.code}
          onBack={() => setSubView({ type: 'home' })}
          onStartQuiz={() => setSubView({ type: 'quiz', kind: 'lecture', id: lec.id })}
        />
      );
    }
  }

  const trackBase = trackFilter === 'All' ? exams : exams.filter((e) => (e.track || 'Theoretical') === trackFilter);
  const typeCategories = Array.from(new Set(exams.map((e) => e.category).filter(Boolean)));
  const typeOptions = [
    { key: 'All', label: `All (${trackBase.length})` },
    ...typeCategories.map((cat) => ({
      key: cat,
      label: `${cat === 'Final' ? 'Finals' : cat === 'Midterm' ? 'Midterms' : cat === 'Quiz' ? 'Quizzes' : cat} (${trackBase.filter((e) => e.category === cat).length})`
    }))
  ];

  const trackOptions = [
    { key: 'All', label: `All Tracks (${exams.length})` },
    { key: 'Theoretical', label: `Theoretical (${theoCount})`, icon: <BookOpen size={12} /> },
    { key: 'Practical', label: `Practical Labs (${pracCount})`, icon: <Laptop size={12} /> }
  ];

  return (
    <div>
      {/* Dark Slate-to-Indigo Subject Hero */}
      <section className="hero-band">
        <div className="hero-glow-left" />
        <div className="hero-glow-right" />
        <div className="container hero-inner">
          <Breadcrumb
            items={[
              { label: 'All Semesters', to: '/' },
              { label: semester.title, to: `/semester/${semester.num}` },
              { label: `${subject.name} (${subject.code})` }
            ]}
            onNavigate={onNavigate}
          />

          <div className="hero-layout">
            <div>
              <div className="hero-brand-row">
                <div className="hero-logo-box">
                  <img src="./logo.png" alt="UniAssistant Logo" />
                </div>
                <div>
                  <div className="hero-eyebrow">
                    <GraduationCap size={14} />
                    <span>{semester.title} &middot; {subject.code} &middot; {subject.ects} ECTS</span>
                  </div>
                  <h1 className="hero-title">{subject.name}</h1>
                </div>
              </div>
              <p className="hero-lead">
                {subject.lecturer ? `${subject.lecturer} · ` : ''}
                {subject.desc}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginTop: 18 }}>
                {videoData?.driveFolderId && (
                  <a
                    href={`https://drive.google.com/drive/folders/${videoData.driveFolderId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-emerald btn-sm"
                  >
                    <FolderOpen size={13} />
                    <span>Open Subject Drive Folder</span>
                    <ExternalLink size={12} />
                  </a>
                )}
                {semester.subjects
                  .filter((s) => s.code !== subject.code)
                  .map((s) => (
                    <button
                      key={s.code}
                      type="button"
                      className="btn btn-hero-ghost btn-sm"
                      onClick={() => onNavigate(`/subject/${s.code}`)}
                    >
                      {s.shortName || s.code}
                    </button>
                  ))}
              </div>
            </div>

            <div className="hero-metrics">
              <MetricTile
                label="Exam Papers"
                value={loading ? '…' : exams.length}
                sub={`${theoCount} Theoretical · ${pracCount} Practical Labs`}
              />
              <MetricTile
                label="Code Questions"
                value={loading ? '…' : codeItems.length}
                sub={isInteractive ? 'Verified traces' : 'Code listings'}
              />
              <MetricTile
                label="Video Links"
                value={videoCount}
                sub={`${videoData?.youtube?.length || 0} YouTube ${(videoData?.youtube?.length || 0) === 1 ? 'playlist' : 'playlists'}`}
              />
              <MetricTile
                label="Progress"
                value={`${doneCount} / ${exams.length}`}
                sub="Completed"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="container page-body-overlap">
        <div className="toolbar" style={{ flexDirection: 'column', alignItems: 'stretch', gap: 12 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
            <div className="mode-tabs" role="tablist">
              <button
                type="button"
                className={`mode-tab ${mode === 'exams' ? 'active' : ''}`}
                onClick={() => {
                  setMode('exams');
                  setSearch('');
                }}
              >
                <FileText size={14} />
                <span>Exams & Quizzes ({exams.length})</span>
              </button>

              {codeItems.length > 0 && (
                <button
                  type="button"
                  className={`mode-tab ${mode === 'code' ? 'active' : ''}`}
                  onClick={() => {
                    setMode('code');
                    setSearch('');
                    setTypeFilter('All');
                  }}
                >
                  <Terminal size={14} />
                  <span>Code Questions ({codeItems.length})</span>
                </button>
              )}

              {lectures.length > 0 && (
                <button
                  type="button"
                  className={`mode-tab ${mode === 'lectures' ? 'active' : ''}`}
                  onClick={() => {
                    setMode('lectures');
                    setSearch('');
                  }}
                >
                  <BookOpen size={14} />
                  <span>Lectures & Concepts ({lectures.length})</span>
                </button>
              )}

              <button
                type="button"
                className={`mode-tab ${mode === 'videos' ? 'active-yt' : ''}`}
                onClick={() => setMode('videos')}
              >
                <YouTubeIcon size={14} />
                <span>YouTube & Videos ({videoCount})</span>
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: '1 1 auto', justifyContent: 'flex-end' }}>
              {mode !== 'videos' && (
                <SearchInput
                  id="subject-search-input"
                  value={search}
                  onChange={setSearch}
                  placeholder={
                    mode === 'exams'
                      ? 'Search exams, years, topics...'
                      : mode === 'code'
                      ? 'Search code snippets...'
                      : 'Search lectures...'
                  }
                />
              )}
              {Object.keys(scores).length > 0 && (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setConfirmReset(true)}
                >
                  <RotateCcw size={13} />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          {mode === 'exams' && exams.length > 0 && (
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                paddingTop: 12,
                borderTop: '1px solid var(--border-hairline)'
              }}
            >
              <FilterPills label="Track" options={trackOptions} value={trackFilter} onChange={setTrackFilter} tone="track" />
              <FilterPills label="Type" options={typeOptions} value={typeFilter} onChange={setTypeFilter} tone="emerald" />
            </div>
          )}

          {mode === 'lectures' && lecCategories.length > 1 && (
            <div style={{ paddingTop: 12, borderTop: '1px solid var(--border-hairline)' }}>
              <FilterPills
                label="Topic"
                options={lecCategories.map((c) => ({ key: c, label: c }))}
                value={lecFilter}
                onChange={setLecFilter}
                tone="emerald"
              />
            </div>
          )}
        </div>

        {confirmReset && (
          <div
            className="toolbar"
            style={{
              background: 'var(--crimson-soft)',
              borderColor: 'var(--crimson-border)',
              color: 'var(--crimson)'
            }}
          >
            <span style={{ fontSize: 13, fontWeight: 700 }}>
              Reset all saved quiz scores and reviewed marks for {subject.code}?
            </span>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setConfirmReset(false)}>
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-crimson btn-sm"
                onClick={() => {
                  clearSubjectScores(subject);
                  setScores({});
                  setConfirmReset(false);
                }}
              >
                Confirm Reset
              </button>
            </div>
          </div>
        )}

        {loading ? (
          <div className="card" style={{ textAlign: 'center', padding: '48px 24px', color: 'var(--ink-muted)' }}>
            Loading exam archive...
          </div>
        ) : mode === 'exams' ? (
          filteredExams.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '44px 24px', alignItems: 'center' }}>
              <p className="card-desc">No matching results found.</p>
              {exams.length > 0 && (
                <button
                  type="button"
                  className="btn btn-soft btn-sm"
                  onClick={() => {
                    setTrackFilter('All');
                    setTypeFilter('All');
                    setSearch('');
                  }}
                >
                  Reset Filters
                </button>
              )}
            </div>
          ) : (
            <div className="cards-grid-3">
              {filteredExams.map((exam) => (
                <ExamCard
                  key={exam.id}
                  exam={exam}
                  score={scores[exam.id]}
                  isInteractive={isInteractive}
                  onOpenPaper={(id, tab) => setSubView({ type: 'paper', id, tab })}
                  onStartQuiz={(id) => setSubView({ type: 'quiz', kind: 'exam', id })}
                  onViewAnswers={(id) => setSubView({ type: 'answers', kind: 'exam', id })}
                />
              ))}
            </div>
          )
        ) : mode === 'code' ? (
          <CodeBank
            items={filteredCode}
            isInteractive={isInteractive}
            subjectCode={subject.code}
            onPlayMarathon={codeMarathonItem ? () => setSubView({ type: 'quiz', kind: 'marathon', id: codeMarathonItem.id }) : null}
            onOpenExamPaper={(examId) => setSubView({ type: 'paper', id: examId, tab: 'recreated' })}
          />
        ) : mode === 'lectures' ? (
          <div className="cards-grid-3">
            {filteredLectures.map((lec) => (
              <article key={lec.id} className="card card-theory">
                <div>
                  <div className="flagship-top" style={{ marginBottom: 10 }}>
                    <span className="code-chip">{lec.badge}</span>
                    <span className="badge badge-indigo">{lec.category}</span>
                  </div>
                  <h3 className="card-title">{lec.title}</h3>
                  <p className="card-desc">{lec.shortExplain}</p>
                  {lec.cardBullets && (
                    <ul style={{ margin: '10px 0 0', paddingInlineStart: 18, fontSize: 12.5, color: 'var(--ink-secondary)', display: 'flex', flexDirection: 'column', gap: 4 }}>
                      {lec.cardBullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="card-actions">
                  <button
                    type="button"
                    className="btn btn-soft btn-sm"
                    onClick={() => setSubView({ type: 'takeaways', id: lec.id })}
                  >
                    <Lightbulb size={13} />
                    <span>Notes</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setSubView({ type: 'answers', kind: 'lecture', id: lec.id })}
                  >
                    <ListChecks size={13} />
                    <span>MCQs</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => setSubView({ type: 'quiz', kind: 'lecture', id: lec.id })}
                  >
                    <Play size={13} />
                    <span>Quiz</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <VideosHub subjectName={subject.name} videoData={videoData} />
        )}
      </div>
    </div>
  );
}
