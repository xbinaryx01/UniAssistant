import React from 'react';
import { ArrowRight, Clock, Award, FileText, Trophy, Code2 } from 'lucide-react';
import YouTubeIcon from './YouTubeIcon';
import { summarizeProgress } from '../utils/highlight';

export default function SubjectCard({ subject, stats = {}, onNavigate, t }) {
  const prog = summarizeProgress(subject);
  const examCount = stats.exams || 0;
  const theoCount = stats.theo || 0;
  const pracCount = stats.prac || 0;
  const codeCount = stats.code || 0;
  const videoCount = stats.videos || 0;

  return (
    <article className="card card-theory">
      <div>
        <div className="flagship-top" style={{ marginBottom: 12 }}>
          <span className="code-chip">{subject.code}</span>
          <span className="badge badge-emerald">{t('interactiveBadge')}</span>
        </div>

        <h3 className="card-title">{subject.name}</h3>
        {subject.lecturer && (
          <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--indigo)', marginTop: 4 }}>
            {subject.lecturer}
          </div>
        )}
        <p className="card-desc">{subject.desc}</p>

        <div className="card-meta-row" style={{ marginTop: 12 }}>
          <span className="card-meta-item">
            <Clock size={13} />
            {subject.theory}h / {subject.practical}h
          </span>
          <span className="card-meta-item">
            <Award size={13} />
            {subject.ects} ECTS
          </span>
        </div>

        <div className="card-meta-row" style={{ marginTop: 8 }}>
          {examCount > 0 && (
            <span className="card-meta-item" style={{ color: 'var(--ink-secondary)', fontWeight: 600 }}>
              <FileText size={13} />
              {theoCount} {t('theoretical')}{pracCount > 0 ? ` · ${pracCount} ${t('practicalLabs')}` : ''}
            </span>
          )}
          {codeCount > 0 && (
            <span className="card-meta-item" style={{ color: 'var(--amber)', fontWeight: 600 }}>
              <Code2 size={13} />
              {codeCount} {t('codeQs')}
            </span>
          )}
          {videoCount > 0 && (
            <span className="card-meta-item" style={{ color: 'var(--crimson)', fontWeight: 600 }}>
              <YouTubeIcon size={13} />
              {videoCount} {t('videos')}
            </span>
          )}
        </div>

        {prog.completed > 0 && (
          <div
            style={{
              marginTop: 12,
              padding: '8px 11px',
              borderRadius: 10,
              background: 'var(--accent-soft)',
              border: '1px solid var(--accent-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: 12,
              fontWeight: 700,
              color: 'var(--accent)'
            }}
          >
            <span className="card-meta-item">
              <Trophy size={13} />
              {prog.completed} {t('studied')}
            </span>
            <span>{prog.points} pts ({prog.avgPct}%)</span>
          </div>
        )}
      </div>

      <div className="card-actions">
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => onNavigate(`/subject/${subject.code}`)}
        >
          <span>{t('openPortal')}</span>
          <ArrowRight size={14} />
        </button>
      </div>
    </article>
  );
}
