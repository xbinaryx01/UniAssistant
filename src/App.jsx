import React, { useState, useEffect, useCallback } from 'react';
import { CURRICULUM, findSubjectByCode } from './data/curriculum';
import videosByCode from './data/videos.json';
import subjectStats from './data/stats.json';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CommandSearch from './components/CommandSearch';
import HomePage from './pages/HomePage';
import SemesterPage from './pages/SemesterPage';
import SubjectPage from './pages/SubjectPage';

function parseHashRoute() {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const parts = raw.split('/').filter(Boolean);
  if (parts[0] === 'semester' && parts[1]) {
    return { page: 'semester', semNum: Math.min(8, Math.max(1, parseInt(parts[1], 10) || 1)) };
  }
  if (parts[0] === 'subject' && parts[1]) {
    return { page: 'subject', code: parts[1].toUpperCase() };
  }
  return { page: 'home' };
}

export default function App() {
  const [route, setRoute] = useState(parseHashRoute);
  const [searchOpen, setSearchOpen] = useState(false);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('epu_uniassistant_theme') || 'light';
    } catch (e) {
      return 'light';
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('epu_uniassistant_theme', theme);
    } catch (e) {}
  }, [theme]);

  useEffect(() => {
    const onHash = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const navigate = useCallback((path) => {
    const target = `#${path.startsWith('/') ? path : '/' + path}`;
    if (window.location.hash !== target) {
      window.location.hash = target;
    } else {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const subjectLookup = route.page === 'subject' ? findSubjectByCode(route.code) : null;
  const activeSemNum =
    route.page === 'semester'
      ? route.semNum
      : subjectLookup
      ? subjectLookup.semester.num
      : null;

  useEffect(() => {
    if (route.page === 'subject' && subjectLookup) {
      document.title = `${subjectLookup.subject.name} (${subjectLookup.subject.code}) — EPU UniAssistant`;
    } else if (route.page === 'semester') {
      document.title = `Semester ${route.semNum} — EPU UniAssistant`;
    } else {
      document.title = 'UniAssistant — EPU Information Systems Engineering Portal';
    }
  }, [route, subjectLookup]);

  return (
    <div className="app-shell">
      <Navbar
        activeSemNum={activeSemNum}
        onNavigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      />

      <main className="main-content">
        {route.page === 'semester' ? (
          <SemesterPage
            curriculum={CURRICULUM}
            semNum={route.semNum}
            subjectStats={subjectStats}
            onNavigate={navigate}
          />
        ) : route.page === 'subject' && subjectLookup ? (
          <SubjectPage
            semester={subjectLookup.semester}
            subject={subjectLookup.subject}
            videoData={videosByCode[subjectLookup.subject.code] || null}
            onNavigate={navigate}
          />
        ) : (
          <HomePage
            curriculum={CURRICULUM}
            subjectStats={subjectStats}
            onNavigate={navigate}
          />
        )}
      </main>

      <Footer />

      <CommandSearch
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        curriculum={CURRICULUM}
        videosByCode={videosByCode}
        onNavigate={navigate}
      />
    </div>
  );
}
