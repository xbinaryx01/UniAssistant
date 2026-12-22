import React from 'react';
import { ArrowRight, FileText } from 'lucide-react';
import YouTubeIcon from './YouTubeIcon';

export default function SemesterCard({ semester, subjectStats, onNavigate, t }) {
  const totalExams = semester.subjects.reduce((sum, s) => sum + ((subjectStats[s.code]?.exams) || 0), 0);
  const totalVideos = semester.subjects.reduce((sum, s) => sum + ((subjectStats[s.code]?.videos) || 0), 0);

  return (
    <article className="semester-card">
      <div>
        <div className="sem-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
            <div className="sem-num">0{semester.num}</div>
            <div className="sem-title-block">
              <h3>{semester.title}</h3>
              <div className="sem-meta">
                {semester.stage} &middot; {semester.term} &middot; {semester.subjects.length} {t('subjects')}
              </div>
            </div>
          </div>
          <span className="badge badge-emerald">{t('active')}</span>
        </div>

        <p className="sem-summary">{semester.summary}</p>
      </div>

      <div className="subject-list-inline">
        {semester.subjects.map((sub) => {
          const st = subjectStats[sub.code] || {};
          return (
            <a
              key={sub.code}
              href={`#/subject/${sub.code}`}
              className="subject-chip-link"
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/subject/${sub.code}`);
              }}
            >
              <span>{sub.shortName || sub.name}</span>
              {st.exams > 0 && <span className="subject-chip-count">{st.exams}</span>}
            </a>
          );
        })}
      </div>

      <div className="sem-footer">
        <div className="sem-counts">
          <span className="card-meta-item">
            <FileText size={13} />
            {totalExams} {t('examPapers')}
          </span>
          {totalVideos > 0 && (
            <span className="card-meta-item">
              <YouTubeIcon size={13} color="var(--crimson)" />
              {totalVideos} {t('videoLinks')}
            </span>
          )}
        </div>
        <button
          type="button"
          className="btn btn-primary btn-sm"
          onClick={() => onNavigate(`/semester/${semester.num}`)}
        >
          <span>{t('openSemester')}</span>
          <ArrowRight size={14} />
        </button>
      </div>
    </article>
  );
}
