import React, { useState, useMemo } from 'react';
import { ArrowRight, ExternalLink, FileText, Terminal, GraduationCap } from 'lucide-react';
import YouTubeIcon from '../components/YouTubeIcon';
import MetricTile from '../components/MetricTile';
import FilterPills from '../components/FilterPills';
import SearchInput from '../components/SearchInput';
import SemesterCard from '../components/SemesterCard';

export default function HomePage({ curriculum, subjectStats, onNavigate, t }) {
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
    { key: 'All', label: t('allSemestersCount') },
    { key: 'Stage 1', label: `${t('stage')} 1` },
    { key: 'Stage 2', label: `${t('stage')} 2` },
    { key: 'Stage 3', label: `${t('stage')} 3` },
    { key: 'Stage 4', label: `${t('stage')} 4` }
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
                  <img src="./epu-logo.png" alt="Erbil Polytechnic University Logo" />
                </div>
                <div>
                  <div className="hero-eyebrow">
                    <GraduationCap size={14} />
                    <span>{t('heroEyebrow')}</span>
                  </div>
                  <h1 className="hero-title">{t('heroTitle')}</h1>
                </div>
              </div>
              <p className="hero-lead">{t('heroLead')}</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 20 }}>
                <button type="button" className="btn btn-emerald" onClick={() => onNavigate('/semester/3')}>
                  <span>{t('exploreSem3')}</span>
                  <ArrowRight size={15} />
                </button>
                <a
                  href={curriculum.driveRootUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-hero-ghost"
                >
                  <span>{t('openDriveArchive')}</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </div>

            <div className="hero-metrics">
              <MetricTile label={t('metricSemesters')} value={totals.semesters} sub={t('metricSemSub')} />
              <MetricTile label={t('metricExams')} value={totals.exams} sub={t('metricExamsSub')} />
              <MetricTile label={t('metricCode')} value={totals.code} sub={t('metricCodeSub')} />
              <MetricTile label={t('metricVideos')} value={totals.videos} sub={t('metricVideosSub')} />
            </div>
          </div>
        </div>
      </section>

      <div className="container page-body-overlap">
        {/* Featured Interactive Portals */}
        <section className="featured-panel">
          <div className="section-head" style={{ marginBottom: 14 }}>
            <div>
              <h2 className="section-title">{t('featuredTitle')}</h2>
              <p className="section-desc">{t('featuredDesc')}</p>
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
                      <FileText size={12} /> {st.exams || 0} {t('papers')}
                    </span>
                    {(st.code || 0) > 0 && (
                      <span className="card-meta-item" style={{ fontWeight: 600, color: 'var(--amber)' }}>
                        <Terminal size={12} /> {st.code} {t('codeQs')}
                      </span>
                    )}
                    {(st.videos || 0) > 0 && (
                      <span className="card-meta-item" style={{ fontWeight: 600, color: 'var(--crimson)' }}>
                        <YouTubeIcon size={12} /> {st.videos} {t('videos')}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    style={{ width: '100%' }}
                    onClick={() => onNavigate(`/subject/${sub.code}`)}
                  >
                    <span>{t('launchPortal')}</span>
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
              <h2 className="section-title">{t('allSemSectionTitle')}</h2>
              <p className="section-desc">{t('allSemSectionDesc')}</p>
            </div>
          </div>

          <div className="toolbar">
            <FilterPills
              label={t('stage')}
              options={stageOptions}
              value={stageFilter}
              onChange={setStageFilter}
              tone="emerald"
            />
            <SearchInput
              id="home-search-input"
              value={search}
              onChange={setSearch}
              placeholder={t('placeholderSearchSem')}
            />
          </div>

          {filteredSemesters.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', padding: '44px 24px', alignItems: 'center' }}>
              <p className="card-desc">{t('noResults')}</p>
              <button
                type="button"
                className="btn btn-soft btn-sm"
                onClick={() => {
                  setSearch('');
                  setStageFilter('All');
                }}
              >
                {t('btnResetFilters')}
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
                  t={t}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
