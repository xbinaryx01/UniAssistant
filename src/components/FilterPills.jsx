import React from 'react';

export default function FilterPills({ label, options, value, onChange, tone = 'default' }) {
  const getActiveClass = (key) => {
    if (key !== value) return '';
    if (tone === 'emerald') return 'active-emerald';
    if (tone === 'track') return key === 'Practical' ? 'active-teal' : 'active';
    return 'active';
  };

  return (
    <div className="pill-group" role="group" aria-label={label || 'Filter'}>
      {label && <span className="pill-label">{label}</span>}
      {options.map((opt) => (
        <button
          key={opt.key}
          type="button"
          className={`pill ${getActiveClass(opt.key)}`}
          onClick={() => onChange(opt.key)}
        >
          {opt.icon}
          <span>{opt.label}</span>
        </button>
      ))}
    </div>
  );
}
