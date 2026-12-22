// =============================================================================
// EPU — Technical College of Computer & Informatics Engineering (TCCIE)
// Department of Information Systems Engineering (ISE)
// Official 8-Semester Bologna Curriculum Dataset
// =============================================================================
window.EPU_CURRICULUM = {
  university: 'Erbil Polytechnic University',
  college: 'Technical College of Computer & Informatics Engineering',
  department: 'Information Systems Engineering (ISE)',
  developer: {
    name: 'Ahmed Ali Palany',
    url: 'https://vers.bio/ahmedalipalany'
  },
  semesters: [
    {
      num: 1,
      id: 'sem-1',
      title: 'Semester 1',
      stage: 'Stage 1',
      term: 'Fall Semester',
      accent: 'sky',
      summary: 'Foundational engineering skills, information systems fundamentals, computer essentials, and technical drawing.',
      subjects: [
        { code: 'KUR101', name: 'Kurdology', theory: 3, practical: 0, ects: 5, lang: 'Kurdish', status: 'soon', desc: 'Kurdish language, history, literature, and cultural foundations.' },
        { code: 'ENS102', name: 'English Skills I', theory: 2, practical: 0, ects: 6, lang: 'English', status: 'soon', desc: 'Academic reading, grammar, speaking, and technical writing fundamentals.' },
        { code: 'COE103', name: 'Computer Essentials', theory: 0, practical: 3, ects: 4, lang: 'English', status: 'soon', desc: 'Practical computer literacy, operating systems, and productivity tools.' },
        { code: 'FIS104', name: 'Fundamental of Information System', theory: 4, practical: 0, ects: 7, lang: 'English', status: 'soon', desc: 'Core concepts of data, information, IS components, and organizational systems.' },
        { code: 'END105', name: 'Engineering Drawing', theory: 2, practical: 2, ects: 8, lang: 'English', status: 'soon', desc: 'Geometric constructions, orthographic projection, and technical drafting.' },
        { code: 'VOL106', name: 'Volunteering', theory: 0, practical: 0, ects: 0, lang: 'English', status: 'soon', desc: 'Community engagement and university voluntary activities.' }
      ]
    },
    {
      num: 2,
      id: 'sem-2',
      title: 'Semester 2',
      stage: 'Stage 1',
      term: 'Spring Semester',
      accent: 'cyan',
      summary: 'First programming course with C++, calculus foundations, computer organization, and AutoCAD drafting.',
      subjects: [
        { code: 'ENS201', name: 'English Skills II', theory: 2, practical: 0, ects: 6, lang: 'English', status: 'soon', desc: 'Intermediate academic English, technical reports, and presentation skills.' },
        { code: 'CAL202', name: 'Calculus 1', theory: 2, practical: 0, ects: 8, lang: 'English', status: 'soon', desc: 'Functions, limits, continuity, differentiation, and applications.' },
        { code: 'CPP203', name: 'Fundamental of Programming with C++', theory: 4, practical: 3, ects: 6, lang: 'English', status: 'soon', desc: 'Variables, control structures, functions, arrays, and problem solving in C++.' },
        { code: 'COR204', name: 'Computer Organization', theory: 2, practical: 3, ects: 6, lang: 'English', status: 'soon', desc: 'Digital logic, number systems, CPU structure, memory, and assembly basics.' },
        { code: 'AUT205', name: 'Engineering Drawing with AutoCAD', theory: 0, practical: 2, ects: 4, lang: 'English', status: 'soon', desc: '2D/3D computer-aided technical drawing and design using AutoCAD.' }
      ]
    },
    {
      num: 3,
      id: 'sem-3',
      title: 'Semester 3',
      stage: 'Stage 2',
      term: 'Fall Semester',
      accent: 'emerald',
      summary: 'Object-Oriented Programming in Java, Web Design (HTML5/CSS3/JS), Calculus 2, Digital Media, and Electronics.',
      subjects: [
        {
          code: 'WED304',
          name: 'Web Design',
          shortName: 'Web Design (HTML, CSS & JS)',
          theory: 2,
          practical: 2,
          ects: 6,
          lang: 'English',
          status: 'active',
          href: 'sem3/web-design.html',
          lecturer: 'Miss. Dina Yousif',
          storageKey: 'epu_wed304_portal_v3',
          totalItems: 28,
          statsLabel: '16 Past Exams · 12 Core Lectures',
          tags: ['HTML5', 'CSS3', 'JavaScript', '16 Exams', '12 Lectures'],
          desc: 'Complete exam & lecture portal with 16 past finals/midterms (2016–2027), interactive quizzes, code output, and 12 lecture takeaways.'
        },
        {
          code: 'IOP302',
          name: 'OOP Java (Intro to Problem Solving & OOP)',
          shortName: 'OOP Java (IOOP)',
          theory: 2,
          practical: 3,
          ects: 7,
          lang: 'English',
          status: 'active',
          href: 'sem3/oop-java.html',
          lecturer: 'Dr. Dana Farhad Doghramachi',
          storageKey: 'epu_iop302_portal_v1',
          totalItems: 32,
          statsLabel: '15 Theoretical · 10 Practical Labs · 44 Code Output Qs',
          tags: ['Java OOP', 'Theoretical', 'Practical Lab', 'Finals', 'Midterms', 'Quizzes'],
          desc: 'Complete 2016–2027 EPU IOOP archive separating 15 Theoretical papers (finals, midterms, quizzes & 44 OpenJDK-verified code-output traces) and 10 Practical coding lab finals with full Java solutions.'
        },
        { code: 'CAL301', name: 'Calculus 2', theory: 3, practical: 0, ects: 7, lang: 'English', status: 'soon', desc: 'Integration techniques, series, sequences, and multivariable calculus.' },
        { code: 'DNM303', name: 'Design New Media', theory: 1, practical: 2, ects: 4, lang: 'English', status: 'soon', desc: 'Visual communication, graphic design principles, and digital media production.' },
        { code: 'PEC305', name: 'Principles of Electronic Circuit', theory: 2, practical: 2, ects: 6, lang: 'English', status: 'soon', desc: 'Semiconductors, diodes, transistors, and fundamental electronic circuit analysis.' }
      ]
    },
    {
      num: 4,
      id: 'sem-4',
      title: 'Semester 4',
      stage: 'Stage 2',
      term: 'Spring Semester',
      accent: 'indigo',
      summary: 'Advanced Java OOP, dynamic Web Development, Engineering Statistics, Multimedia, and Computer Architecture.',
      subjects: [
        { code: 'AOP401', name: 'Advanced Object Oriented Programming', theory: 2, practical: 2, ects: 6, lang: 'English', status: 'soon', desc: 'Inheritance, polymorphism, interfaces, exception handling, GUI, and file I/O.' },
        { code: 'ENS402', name: 'Engineering Statistics', theory: 2, practical: 2, ects: 6, lang: 'English', status: 'soon', desc: 'Probability distributions, descriptive/inferential statistics, and data analysis.' },
        { code: 'WED403', name: 'Web Development', theory: 2, practical: 2, ects: 6, lang: 'English', status: 'soon', desc: 'Server-side programming, dynamic web applications, and database integration.' },
        { code: 'MUS404', name: 'Multimedia Systems', theory: 2, practical: 2, ects: 6, lang: 'English', status: 'soon', desc: 'Audio, image, and video encoding, compression, and interactive multimedia tools.' },
        { code: 'COA405', name: 'Computer Architecture', theory: 2, practical: 2, ects: 6, lang: 'English', status: 'soon', desc: 'Instruction sets, pipelining, cache hierarchy, and processor design.' }
      ]
    },
    {
      num: 5,
      id: 'sem-5',
      title: 'Semester 5',
      stage: 'Stage 3',
      term: 'Fall Semester',
      accent: 'violet',
      summary: 'Data Structures, Data Communication, Internet Technology, Computational Theory, and Image/Video Processing.',
      subjects: [
        { code: 'INT501', name: 'Internet Technology', theory: 2, practical: 2, ects: 6, lang: 'English', status: 'soon', desc: 'Web protocols, HTTP/DNS, client-server architecture, and modern internet services.' },
        { code: 'COT502', name: 'Computational Theory', theory: 2, practical: 2, ects: 6, lang: 'English', status: 'soon', desc: 'Finite automata, regular languages, context-free grammars, and Turing machines.' },
        { code: 'DIP503', name: 'Digital Image and Video Processing', theory: 2, practical: 2, ects: 6, lang: 'English', status: 'soon', desc: 'Spatial/frequency filtering, segmentation, enhancement, and video processing.' },
        { code: 'DAC504', name: 'Data Communication', theory: 2, practical: 2, ects: 6, lang: 'English', status: 'soon', desc: 'Signals, transmission media, modulation, OSI/TCP-IP layers, and error control.' },
        { code: 'DAS505', name: 'Data Structures', theory: 2, practical: 2, ects: 6, lang: 'English', status: 'soon', desc: 'Linked lists, stacks, queues, trees, graphs, sorting, and algorithm complexity.' }
      ]
    },
    {
      num: 6,
      id: 'sem-6',
      title: 'Semester 6',
      stage: 'Stage 3',
      term: 'Spring Semester',
      accent: 'purple',
      summary: 'Information Systems Design, Mobile Applications, Engineering Analysis, Networking Applications, and Summer Training.',
      subjects: [
        { code: 'PMO601', name: 'Principles of Management and Organization', theory: 2, practical: 2, ects: 3, lang: 'English', status: 'soon', desc: 'Management fundamentals, organizational structures, leadership, and IT project planning.' },
        { code: 'ISD602', name: 'Information Systems Design', theory: 2, practical: 2, ects: 6, lang: 'English', status: 'soon', desc: 'SDLC, UML modeling, requirements analysis, and enterprise system design.' },
        { code: 'MOA603', name: 'Mobile Application', theory: 1, practical: 3, ects: 5, lang: 'Kurdish', status: 'soon', desc: 'Design and development of cross-platform and native mobile applications.' },
        { code: 'ENA604', name: 'Engineering Analysis', theory: 3, practical: 2, ects: 6, lang: 'English', status: 'soon', desc: 'Differential equations, transforms, and mathematical modeling for engineers.' },
        { code: 'ADC605', name: 'Application of Data Communication', theory: 2, practical: 2, ects: 6, lang: 'English', status: 'soon', desc: 'Applied networking protocols, routing, switching, and practical communication labs.' },
        { code: 'PRT606', name: 'Practical Training (Summer Holiday)', theory: 0, practical: 0, ects: 4, lang: 'English', status: 'soon', desc: 'Two-month hands-on industry internship during the summer break.' }
      ]
    },
    {
      num: 7,
      id: 'sem-7',
      title: 'Semester 7',
      stage: 'Stage 4',
      term: 'Fall Semester',
      accent: 'amber',
      summary: 'Database Management Systems, Artificial Intelligence, GIS, Network Design & Implementation, and IS Architecture.',
      subjects: [
        { code: 'DMS701', name: 'Database Management Systems', theory: 2, practical: 2, ects: 6, lang: 'English', status: 'soon', desc: 'Relational modeling, SQL, normalization, transactions, and query optimization.' },
        { code: 'ARI702', name: 'Artificial Intelligence', theory: 2, practical: 2, ects: 6, lang: 'English', status: 'soon', desc: 'Search algorithms, knowledge representation, reasoning, and machine learning basics.' },
        { code: 'GIS703', name: 'Geographic Information Systems', theory: 0, practical: 2, ects: 6, lang: 'English', status: 'soon', desc: 'Spatial data capture, cartography, geospatial analysis, and mapping tools.' },
        { code: 'NDI704', name: 'Network Design & Implementation', theory: 2, practical: 2, ects: 6, lang: 'English', status: 'soon', desc: 'Enterprise LAN/WAN design, IPv4/IPv6 subnetting, OSPF, ACLs, and CCNA practices.' },
        { code: 'ISA705', name: 'Information Systems Architecture', theory: 2, practical: 2, ects: 6, lang: 'English', status: 'soon', desc: 'Enterprise architecture frameworks, distributed systems, and scalable IS blueprints.' }
      ]
    },
    {
      num: 8,
      id: 'sem-8',
      title: 'Semester 8',
      stage: 'Stage 4',
      term: 'Spring Semester',
      accent: 'rose',
      summary: 'Information Retrieval, IoT, Information Security, Network Management, and the Senior Graduation Project.',
      subjects: [
        { code: 'INR801', name: 'Information Retrieval', theory: 2, practical: 2, ects: 6, lang: 'English', status: 'soon', desc: 'Indexing, Boolean/vector-space models, ranking algorithms, and search engines.' },
        { code: 'IOT802', name: 'Internet of Things', theory: 2, practical: 2, ects: 6, lang: 'English', status: 'soon', desc: 'Sensors, embedded controllers, IoT protocols, edge computing, and smart systems.' },
        { code: 'INS803', name: 'Information Security', theory: 2, practical: 2, ects: 6, lang: 'English', status: 'soon', desc: 'Cryptography, network defense, authentication, risk management, and cybersecurity.' },
        { code: 'NEM804', name: 'Network Management', theory: 2, practical: 2, ects: 6, lang: 'English', status: 'soon', desc: 'SNMP, network monitoring, fault/performance management, and QoS administration.' },
        { code: 'ISP805', name: 'Information Systems Project', theory: 0, practical: 4, ects: 6, lang: 'English', status: 'soon', desc: 'Capstone graduation thesis and full-stack engineering project defense.' }
      ]
    }
  ]
};

// Helper to read live localStorage progress for any active subject
window.getSubjectProgress = function (subject) {
  if (!subject || !subject.storageKey) {
    return { completed: 0, total: 0, points: 0, avgPct: 0 };
  }
  try {
    const raw = JSON.parse(localStorage.getItem(subject.storageKey)) || {};
    const entries = Object.values(raw);
    const completed = entries.length;
    const points = entries.reduce((sum, s) => sum + (s.earned || 0), 0);
    const avgPct = completed > 0
      ? Math.round(entries.reduce((sum, s) => sum + (s.pct || 0), 0) / completed)
      : 0;
    return { completed, total: subject.totalItems || completed, points, avgPct };
  } catch (e) {
    return { completed: 0, total: subject.totalItems || 0, points: 0, avgPct: 0 };
  }
};
