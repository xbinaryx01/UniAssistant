import React from 'react';
import { Search, Sun, Moon, Languages } from 'lucide-react';

export default function Navbar({
  activeSemNum,
  onNavigate,
  onOpenSearch,
  theme,
  onToggleTheme,
  lang,
  onToggleLang,
  t
}) {
  return (
    <header className="navbar no-print">
      <div className="container navbar-inner">
        <a
          href="#/"
          className="brand-link"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
        >
          <img src="./epu-logo.png" alt="EPU Logo" className="epu-logo-img" />
          <span className="brand-text">
            <span className="brand-name">UniAssistant</span>
            <span className="brand-sub">{t('brandSub')}</span>
          </span>
        </a>

        <nav className="nav-sem-rail" aria-label="Jump to semester">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
            <button
              key={num}
              type="button"
              className={`nav-sem-btn ${activeSemNum === num ? 'active' : ''}`}
              onClick={() => onNavigate(`/semester/${num}`)}
            >
              {t('semShort')} {num}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            id="lang-toggle-btn"
            className="lang-btn"
            onClick={onToggleLang}
            title={t('langTitle')}
            aria-label={t('langTitle')}
          >
            <Languages size={14} />
            <span>{t('langSwitch')}</span>
          </button>
          <button
            type="button"
            id="global-search-trigger"
            className="cmd-trigger"
            onClick={onOpenSearch}
            aria-label={t('search')}
          >
            <Search size={14} />
            <span>{t('search')}</span>
            <span className="kbd-hint">&#8984;K</span>
          </button>
          <button
            type="button"
            id="theme-toggle-btn"
            className="icon-btn"
            onClick={onToggleTheme}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            aria-label="Toggle color theme"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </div>
    </header>
  );
}
