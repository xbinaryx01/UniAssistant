// =============================================================================
// Safe Multi-Language Syntax Tokenizer, YouTube URL Helper & Progress Storage
// =============================================================================

const CODE_KEYWORDS = new Set([
  'public', 'private', 'protected', 'class', 'static', 'void', 'return', 'new', 'if', 'else',
  'elif', 'for', 'while', 'do', 'switch', 'case', 'default', 'break', 'continue', 'final',
  'const', 'this', 'import', 'from', 'extends', 'implements', 'interface', 'abstract', 'try',
  'catch', 'finally', 'throw', 'throws', 'true', 'false', 'null', 'True', 'False', 'None',
  'using', 'namespace', 'include', 'std', 'cout', 'cin', 'endl', 'struct', 'def', 'lambda',
  'function', 'var', 'let', 'echo', 'end', 'elseif', 'SELECT', 'FROM', 'WHERE', 'INSERT',
  'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE', 'CREATE', 'TABLE', 'ALTER', 'DROP', 'JOIN',
  'INNER', 'LEFT', 'RIGHT', 'ON', 'GROUP', 'BY', 'ORDER', 'HAVING', 'AS', 'AND', 'OR', 'NOT',
  'PRIMARY', 'KEY', 'FOREIGN', 'REFERENCES', 'DISTINCT', 'VIEW', 'SEQUENCE', 'MOV', 'ADD',
  'SUB', 'MUL', 'DIV', 'CMP', 'JMP', 'JE', 'JNE', 'LOOP', 'PUSH', 'POP', 'CALL', 'RET', 'INT'
]);

const CODE_TYPES = new Set([
  'int', 'double', 'float', 'boolean', 'bool', 'char', 'byte', 'short', 'long', 'string',
  'String', 'System', 'Scanner', 'ArrayList', 'Vector', 'List', 'Map', 'HashMap', 'Object',
  'Integer', 'Math', 'Arrays', 'VARCHAR', 'VARCHAR2', 'NUMBER', 'DATE', 'CHAR', 'INT',
  'Student', 'Course', 'Main', 'Person', 'Book', 'Employee', 'Teacher', 'Product', 'Movie',
  'LibraryDemo', 'SchoolDemo', 'ClassA', 'ClassB', 'ArrayNum', 'InputOutput', 'Message',
  'MidTerm', 'JFrame', 'JPanel', 'JButton', 'JLabel', 'JTextField', 'ActionEvent',
  'AX', 'BX', 'CX', 'DX', 'AL', 'BL', 'CL', 'DL', 'SI', 'DI', 'SP', 'BP'
]);

export function tokenizeCode(code) {
  if (!code) return [];
  const tokenRe = /(\/\/[^\n]*|#include[^\n]*|#[^\n]*|%[^\n]*|--[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|<\/?[A-Za-z][A-Za-z0-9-]*\b[^>]*>|\b\d+(?:\.\d+)?\b|\b[A-Za-z_]\w*\b)/g;
  const tokens = [];
  let lastIdx = 0;
  let m;
  while ((m = tokenRe.exec(code)) !== null) {
    if (m.index > lastIdx) {
      tokens.push({ cls: null, text: code.slice(lastIdx, m.index) });
    }
    const tok = m[0];
    if (tok.startsWith('#include')) {
      tokens.push({ cls: 'tok-kw', text: tok });
    } else if (tok.startsWith('//') || tok.startsWith('--') || tok.startsWith('#') || tok.startsWith('%')) {
      tokens.push({ cls: 'tok-cmt', text: tok });
    } else if (tok.startsWith('"') || tok.startsWith("'")) {
      tokens.push({ cls: 'tok-str', text: tok });
    } else if (tok.startsWith('<')) {
      tokens.push({ cls: 'tok-tag', text: tok });
    } else if (/^\d/.test(tok)) {
      tokens.push({ cls: 'tok-num', text: tok });
    } else if (CODE_KEYWORDS.has(tok) || CODE_KEYWORDS.has(tok.toUpperCase())) {
      tokens.push({ cls: 'tok-kw', text: tok });
    } else if (CODE_TYPES.has(tok)) {
      tokens.push({ cls: 'tok-type', text: tok });
    } else {
      tokens.push({ cls: null, text: tok });
    }
    lastIdx = tokenRe.lastIndex;
  }
  if (lastIdx < code.length) {
    tokens.push({ cls: null, text: code.slice(lastIdx) });
  }
  return tokens;
}

export function getYouTubeEmbedUrl(url) {
  try {
    const u = new URL(url);
    const list = u.searchParams.get('list');
    if (list) return `https://www.youtube.com/embed/videoseries?list=${encodeURIComponent(list)}`;
    if (u.hostname.includes('youtu.be')) {
      const id = u.pathname.replace('/', '');
      if (id) return `https://www.youtube.com/embed/${encodeURIComponent(id)}`;
    }
    const v = u.searchParams.get('v');
    if (v) return `https://www.youtube.com/embed/${encodeURIComponent(v)}`;
  } catch (e) {}
  return null;
}

export function getStorageKey(subject) {
  return subject.storageKey || `epu_${subject.code.toLowerCase()}_portal_v1`;
}

export function loadSubjectScores(subject) {
  try {
    return JSON.parse(localStorage.getItem(getStorageKey(subject))) || {};
  } catch (e) {
    return {};
  }
}

export function saveSubjectScore(subject, itemId, earned, max) {
  const scores = loadSubjectScores(subject);
  const pct = max > 0 ? Math.round((earned / max) * 100) : 100;
  if (!scores[itemId] || pct >= scores[itemId].pct) {
    scores[itemId] = { earned, max, pct, date: new Date().toLocaleDateString() };
    try {
      localStorage.setItem(getStorageKey(subject), JSON.stringify(scores));
    } catch (e) {}
  }
  return scores;
}

export function toggleReviewedScore(subject, itemId) {
  const scores = loadSubjectScores(subject);
  if (scores[itemId]) {
    delete scores[itemId];
  } else {
    scores[itemId] = { earned: 100, max: 100, pct: 100, date: new Date().toLocaleDateString() };
  }
  try {
    localStorage.setItem(getStorageKey(subject), JSON.stringify(scores));
  } catch (e) {}
  return scores;
}

export function clearSubjectScores(subject) {
  try {
    localStorage.removeItem(getStorageKey(subject));
  } catch (e) {}
}

export function summarizeProgress(subject) {
  const raw = loadSubjectScores(subject);
  const entries = Object.values(raw);
  const completed = entries.length;
  const points = entries.reduce((sum, s) => sum + (s.earned || 0), 0);
  const avgPct = completed > 0
    ? Math.round(entries.reduce((sum, s) => sum + (s.pct || 0), 0) / completed)
    : 0;
  return { completed, points, avgPct };
}
