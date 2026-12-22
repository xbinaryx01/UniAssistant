import React from 'react';
import { Search, Sun, Moon } from 'lucide-react';

export default function Navbar({ activeSemNum, onNavigate, onOpenSearch, theme, onToggleTheme }) {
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
          <span className="brand-crest" aria-hidden="true">U</span>
          <span className="brand-text">
            <span className="brand-name">UniAssistant</span>
            <span className="brand-sub">EPU &middot; ISE Dept.</span>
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
              Sem {num}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            id="global-search-trigger"
            className="cmd-trigger"
            onClick={onOpenSearch}
            aria-label="Search semesters, subjects, and exams"
          >
            <Search size={14} />
            <span>Search</span>
            <span className="kbd-hint">&#8984;K</span>
          </button>
          <button
            type="button"
            id="theme-toggle-btn"
            className="icon-btn"
            onClick={onToggleTheme}
            title={theme === 'dark' ? 'Switch to Paper Light Mode' : 'Switch to Obsidian Dark Mode'}
            aria-label="Toggle color theme"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
      </div>
    </header>
  );
}
