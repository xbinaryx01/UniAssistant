import React, { useState, useMemo } from 'react';
import { GraduationCap } from 'lucide-react';
import Breadcrumb from '../components/Breadcrumb';
import MetricTile from '../components/MetricTile';
import SearchInput from '../components/SearchInput';
import SubjectCard from '../components/SubjectCard';

export default function SemesterPage({ curriculum, semNum, subjectStats, onNavigate }) {
  const [search, setSearch] = useState('');

  const semester =
    curriculum.semesters.find((s) => s.num === Number(semNum)) || curriculum.semesters[0];

  const semTotals = useMemo(() => {
    let ects = 0;
    let exams = 0;
    let videos = 0;
    semester.subjects.forEach((s) => {
      ects += s.ects || 0;
      const st = subjectStats[s.code] || {};
      exams += st.exams || 0;
      videos += st.videos || 0;
    });
    return { ects, exams, videos };
  }, [semester, subjectStats]);

  const filteredSubjects = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return semester.subjects;
    return semester.subjects.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.code.toLowerCase().includes(q) ||
        (s.desc && s.desc.toLowerCase().includes(q)) ||
        (s.lecturer && s.lecturer.toLowerCase().includes(q))
    );
  }, [semester, search]);

  return (
    <div>
      <section className="hero-band">
        <div className="hero-glow-left" />
        <div className="hero-glow-right" />
        <div className="container hero-inner">
          <Breadcrumb
            items={[{ label: 'All Semesters', to: '/' }, { label: semester.title }]}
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
                    <span>{semester.stage} &middot; {semester.term}</span>
                  </div>
                  <h1 className="hero-title">{semester.title}</h1>
                </div>
              </div>
              <p className="hero-lead">{semester.summary}</p>
            </div>

            <div className="hero-metrics">
              <MetricTile label="Subjects" value={semester.subjects.length} sub={`${semTotals.ects} ECTS`} />
              <MetricTile label="Exam Archive" value={semTotals.exams} sub={`${semTotals.videos} Video Links`} />
            </div>
          </div>
        </div>
      </section>

      <div className="container page-body-overlap">
        <div className="toolbar">
          <div className="pill-group" role="tablist" aria-label="Switch semester">
            {curriculum.semesters.map((s) => (
              <button
                key={s.num}
                type="button"
                className={`pill ${s.num === semester.num ? 'active-emerald' : ''}`}
                onClick={() => {
                  setSearch('');
                  onNavigate(`/semester/${s.num}`);
                }}
              >
                Sem {s.num}
              </button>
            ))}
          </div>

          <SearchInput
            id="semester-search-input"
            value={search}
            onChange={setSearch}
            placeholder={`Search ${semester.title}...`}
          />
        </div>

        {filteredSubjects.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '44px 24px', alignItems: 'center' }}>
            <p className="card-desc">No matching results found.</p>
            <button type="button" className="btn btn-soft btn-sm" onClick={() => setSearch('')}>
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="cards-grid-3">
            {filteredSubjects.map((sub) => (
              <SubjectCard
                key={sub.code}
                subject={sub}
                stats={subjectStats[sub.code] || {}}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
