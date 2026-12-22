import React, { useState, useMemo } from 'react';
import { ArrowRight, ExternalLink, FileText, Terminal, GraduationCap } from 'lucide-react';
import YouTubeIcon from '../components/YouTubeIcon';
import MetricTile from '../components/MetricTile';
import FilterPills from '../components/FilterPills';
import SearchInput from '../components/SearchInput';
import SemesterCard from '../components/SemesterCard';

export default function HomePage({ curriculum, subjectStats, onNavigate }) {
  const [stageFilter, setStageFilter] = useState('All');
  const [search, setSearch] = useState('');

  const totals = useMemo(() => {
    let subjects = 0;
    let exams = 0;
    let code = 0;
    let videos = 0;
    curriculum.semesters.forEach((sem) => {
      subjects += sem.subjects.length;
      sem.subjects.forEach((s) => {
        const st = subjectStats[s.code] || {};
        exams += st.exams || 0;
        code += st.code || 0;
        videos += st.videos || 0;
      });
    });
    return { semesters: curriculum.semesters.length, subjects, exams, code, videos };
  }, [curriculum, subjectStats]);

  const featuredSubjects = useMemo(() => {
    const out = [];
    for (const code of curriculum.featuredCodes) {
      for (const sem of curriculum.semesters) {
        const sub = sem.subjects.find((s) => s.code === code);
        if (sub) {
          out.push({ sub, sem, st: subjectStats[sub.code] || {} });
          break;
        }
      }
    }
    return out;
  }, [curriculum, subjectStats]);

  const filteredSemesters = useMemo(() => {
    const q = search.trim().toLowerCase();
    return curriculum.semesters.filter((sem) => {
      const matchStage = stageFilter === 'All' || sem.stage === stageFilter;
      if (!matchStage) return false;
      if (!q) return true;
      return (
        sem.title.toLowerCase().includes(q) ||
        sem.stage.toLowerCase().includes(q) ||
        sem.summary.toLowerCase().includes(q) ||
        sem.subjects.some(
          (s) =>
            s.name.toLowerCase().includes(q) ||
            s.code.toLowerCase().includes(q) ||
            (s.desc && s.desc.toLowerCase().includes(q))
        )
      );
    });
  }, [curriculum, stageFilter, search]);

  const stageOptions = [
    { key: 'All', label: 'All Semesters (8)' },
    { key: 'Stage 1', label: `Stage 1` },
    { key: 'Stage 2', label: `Stage 2` },
    { key: 'Stage 3', label: `Stage 3` },
    { key: 'Stage 4', label: `Stage 4` }
  ];

  return (
    <div>
      {/* Dark Slate-to-Indigo Hero Band with EPU Logo */}
      <section className="hero-band">
        <div className="hero-glow-left" />
        <div className="hero-glow-right" />
        <div className="container hero-inner">
          <div className="hero-layout">
            <div>
              <div className="hero-brand-row">
                <div className="hero-logo-box">
                  <img src="./logo.png" alt="Erbil Polytechnic University Logo" />
                </div>
                <div>
                  <div className="hero-eyebrow">
                    <GraduationCap size={14} />
                    <span>Erbil Polytechnic University · TCCIE · Information Systems Engineering</span>
                  </div>
                  <h1 className="hero-title">Every Semester, Exam Paper, Quiz & Video Playlist.</h1>
                </div>
              </div>
              <p className="hero-lead">Browse all 8 semesters and 42 official ISE subjects. Practice every exam as an interactive quiz, inspect complete answers with embedded diagrams & code blocks, or watch curated YouTube playlists.</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 20 }}>
                <button type="button" className="btn btn-emerald" onClick={() => onNavigate('/semester/3')}>
                  <span>Explore Semester 3</span>
                  <ArrowRight size={15} />
                </button>
                <a
                  href={curriculum.driveRootUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-hero-ghost"
                >
                  <span>Open Drive Archive</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>

            <div className="hero-metrics">
              <MetricTile label="Semesters" value={totals.semesters} sub="42 Bologna subjects" />
              <MetricTile label="Exam Papers" value={totals.exams} sub="Finals, midterms & quizzes" />
              <MetricTile label="Code Questions" value={totals.code} sub="Syntax-highlighted labs" />
              <MetricTile label="Video Links" value={totals.videos} sub="YouTube & Drive playlists" />
            </div>
          </div>
        </div>
      </section>

      <div className="container page-body-overlap">
        {/* Featured Interactive Portals */}
        <section className="featured-panel">
          <div className="section-head" style={{ marginBottom: 14 }}>
            <div>
              <h2 className="section-title">Featured Interactive Portals</h2>
              <p className="section-desc">Jump straight into flagship quizzes, code-output banks, and high-density programming courses.</p>
            </div>
          </div>

          <div className="flagship-grid">
            {featuredSubjects.map(({ sub, sem, st }) => (
              <article key={sub.code} className="flagship-card">
                <div>
                  <div className="flagship-top" style={{ marginBottom: 8 }}>
                    <span className="code-chip">{sub.code}</span>
                    <span className="badge badge-indigo">{sem.title}</span>
                  </div>
                  <h3 className="card-title">{sub.shortName || sub.name}</h3>
                  <p className="card-desc" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {sub.desc}
                  </p>
                </div>
                <div>
                  <div className="card-meta-row" style={{ marginBottom: 10 }}>
                    <span className="card-meta-item" style={{ fontWeight: 600, color: 'var(--ink-secondary)' }}>
                      <FileText size={12} /> {st.exams || 0} Papers
                    </span>
                    {(st.code || 0) > 0 && (
                      <span className="card-meta-item" style={{ fontWeight: 600, color: 'var(--amber)' }}>
                        <Terminal size={12} /> {st.code} Code Qs
                      </span>
                    )}
                    {(st.videos || 0) > 0 && (
                      <span className="card-meta-item" style={{ fontWeight: 600, color: 'var(--crimson)' }}>
                        <YouTubeIcon size={12} /> {st.videos} Videos
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    style={{ width: '100%' }}
                    onClick={() => onNavigate(`/subject/${sub.code}`)}
                  >
                    <span>Launch Portal</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* All 8 Semesters */}
        <section>
          <div className="section-head">
            <div>
              <h2 className="section-title">All 8 Semesters</h2>
              <p className="section-desc">Select a semester to view its subjects, or tap any subject chip to open its exam quiz & archive.</p>
            </div>
          </div>

          <div className="toolbar">
            <FilterPills
              label="Stage"
              options={stageOptions}
              value={stageFilter}
              onChange={setStageFilter}
              tone="emerald"
            />
            <SearchInput
              id="home-search-input"
              value={search}
              onChange={setSearch}
              placeholder="Filter by semester, subject, or code..."
            />
          </div>

          {filteredSemesters.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '44px 24px', alignItems: 'center' }}>
              <p className="card-desc">No matching results found.</p>
              <button
                type="button"
                className="btn btn-soft btn-sm"
                onClick={() => {
                  setSearch('');
                  setStageFilter('All');
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="semester-grid">
              {filteredSemesters.map((sem) => (
                <SemesterCard
                  key={sem.id}
                  semester={sem}
                  subjectStats={subjectStats}
                  onNavigate={onNavigate}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
