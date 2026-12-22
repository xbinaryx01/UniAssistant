import React, { useState, useMemo } from 'react';
import { ArrowRight, ExternalLink, FileText, Terminal } from 'lucide-react';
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
    { key: 'Stage 1', label: 'Stage 1' },
    { key: 'Stage 2', label: 'Stage 2' },
    { key: 'Stage 3', label: 'Stage 3' },
    { key: 'Stage 4', label: 'Stage 4' }
  ];

  return (
    <div className="container">
      {/* Editorial Academic Hero */}
      <section className="hero-section">
        <div className="hero-eyebrow">
          Erbil Polytechnic University &middot; TCCIE &middot; Information Systems Engineering
        </div>
        <div className="hero-layout">
          <div>
            <h1 className="hero-title">
              Every Semester, Exam Paper &amp; Lecture Playlist in One Place.
            </h1>
            <p className="hero-lead">
              Browse all 8 semesters and {totals.subjects} official ISE subjects. Open any exam as a clean, recreated EPU exam paper with syntax-highlighted code blocks, practice interactive quizzes, or jump directly into curated YouTube playlists.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 22 }}>
              <button type="button" className="btn btn-emerald" onClick={() => onNavigate('/semester/3')}>
                <span>Explore Semester 3</span>
                <ArrowRight size={15} />
              </button>
              <a
                href={curriculum.driveRootUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <span>Open Source Drive Archive</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>

          <div className="hero-metrics">
            <MetricTile label="Semesters" value={totals.semesters} sub={`${totals.subjects} Bologna subjects`} />
            <MetricTile label="Exam Papers" value={totals.exams} sub="Finals, midterms & quizzes" />
            <MetricTile label="Code Snippets" value={totals.code} sub="Syntax-highlighted labs" />
            <MetricTile label="Video Links" value={totals.videos} sub="YouTube & Drive playlists" />
          </div>
        </div>
      </section>

      {/* Featured Interactive Portals */}
      <section style={{ marginBottom: 42 }}>
        <div className="section-head">
          <div>
            <h2 className="section-title">Featured Study Portals</h2>
            <p className="section-desc">
              Jump directly into flagship interactive exam portals and high-density programming courses.
            </p>
          </div>
        </div>

        <div className="flagship-grid">
          {featuredSubjects.map(({ sub, sem, st }) => (
            <article key={sub.code} className="flagship-card">
              <div>
                <div className="flagship-top" style={{ marginBottom: 10 }}>
                  <span className="code-chip">{sub.code}</span>
                  <span className="badge badge-neutral">{sem.title}</span>
                </div>
                <h3 className="card-title">{sub.shortName || sub.name}</h3>
                <p className="card-desc" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                  {sub.desc}
                </p>
              </div>
              <div>
                <div className="card-meta-row" style={{ marginBottom: 12 }}>
                  <span className="card-meta-item" style={{ fontWeight: 600, color: 'var(--ink-secondary)' }}>
                    <FileText size={12} /> {st.exams || 0} Exams
                  </span>
                  {(st.code || 0) > 0 && (
                    <span className="card-meta-item" style={{ fontWeight: 600, color: 'var(--amber)' }}>
                      <Terminal size={12} /> {st.code} Code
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

      {/* All 8 Semesters Section */}
      <section>
        <div className="section-head">
          <div>
            <h2 className="section-title">All 8 Semesters</h2>
            <p className="section-desc">
              Select a semester to inspect all subjects, or click any subject chip to open its exam archive immediately.
            </p>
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
            <p className="card-desc">No semesters or subjects match &ldquo;{search}&rdquo;.</p>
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
  );
}
