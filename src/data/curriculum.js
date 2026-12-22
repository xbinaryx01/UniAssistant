// Official 8-Semester Bologna Curriculum — EPU TCCIE (Information Systems Engineering)
export const CURRICULUM = {
  university: 'Erbil Polytechnic University',
  college: 'Technical College of Computer & Informatics Engineering',
  department: 'Information Systems Engineering (ISE)',
  driveRootUrl: 'https://drive.google.com/drive/folders/1V1Ncd4CV-ghvVxsbBWAUrFwlmxrwW0ND',
  featuredCodes: ['IOP302', 'WED304', 'CPP203', 'DAS505'],
  semesters: [
    {
      num: 1,
      id: 'sem-1',
      title: 'Semester 1',
      stage: 'Stage 1',
      term: 'Fall Semester',
      summary: 'Foundational engineering skills, information systems fundamentals, computer essentials, and technical drawing.',
      subjects: [
        { code: 'KUR101', name: 'Kurdology', theory: 3, practical: 0, ects: 5, lang: 'Kurdish', desc: 'Kurdish language, history, literature, and cultural foundations.' },
        { code: 'ENS102', name: 'English Skills I', theory: 2, practical: 0, ects: 6, lang: 'English', desc: 'Academic reading, grammar, speaking, and technical writing fundamentals.' },
        { code: 'COE103', name: 'Computer Essentials', theory: 0, practical: 3, ects: 4, lang: 'English', desc: 'Practical computer literacy, operating systems, and productivity tools.' },
        { code: 'FIS104', name: 'Fundamental of Information System', shortName: 'Info Systems', theory: 4, practical: 0, ects: 7, lang: 'English', desc: 'Core concepts of data, information, IS components, and organizational systems.' },
        { code: 'END105', name: 'Engineering Drawing', theory: 2, practical: 2, ects: 8, lang: 'English', desc: 'Geometric constructions, orthographic projection, and technical drafting.' },
        { code: 'VOL106', name: 'Volunteering', theory: 0, practical: 0, ects: 0, lang: 'English', desc: 'Community engagement and university voluntary activities.' }
      ]
    },
    {
      num: 2,
      id: 'sem-2',
      title: 'Semester 2',
      stage: 'Stage 1',
      term: 'Spring Semester',
      summary: 'First programming course with C++, calculus foundations, computer organization, and AutoCAD drafting.',
      subjects: [
        { code: 'ENS201', name: 'English Skills II', theory: 2, practical: 0, ects: 6, lang: 'English', desc: 'Intermediate academic English, technical reports, and presentation skills.' },
        { code: 'CAL202', name: 'Calculus 1', theory: 2, practical: 0, ects: 8, lang: 'English', desc: 'Functions, limits, continuity, differentiation, and applications.' },
        { code: 'CPP203', name: 'Fundamental of Programming with C++', shortName: 'C++ Programming', theory: 4, practical: 3, ects: 6, lang: 'English', desc: 'Variables, control structures, functions, arrays, and problem solving in C++.' },
        { code: 'COR204', name: 'Computer Organization', theory: 2, practical: 3, ects: 6, lang: 'English', desc: 'Digital logic, number systems, CPU structure, memory, and assembly basics.' },
        { code: 'AUT205', name: 'Engineering Drawing with AutoCAD', shortName: 'AutoCAD', theory: 0, practical: 2, ects: 4, lang: 'English', desc: '2D/3D computer-aided technical drawing and design using AutoCAD.' }
      ]
    },
    {
      num: 3,
      id: 'sem-3',
      title: 'Semester 3',
      stage: 'Stage 2',
      term: 'Fall Semester',
      summary: 'Object-Oriented Programming in Java, Web Design (HTML5/CSS3/JS), Calculus 2, Digital Media, and Electronics.',
      subjects: [
        {
          code: 'IOP302',
          name: 'OOP Java (Intro to Problem Solving & OOP)',
          shortName: 'OOP Java',
          theory: 2,
          practical: 3,
          ects: 7,
          lang: 'English',
          lecturer: 'Dr. Dana Farhad Doghramachi',
          storageKey: 'epu_iop302_portal_v1',
          desc: 'Complete 2016–2027 EPU IOOP archive separating 15 Theoretical papers, 10 Practical coding labs, and 44 OpenJDK-verified Java code-output traces.'
        },
        {
          code: 'WED304',
          name: 'Web Design (HTML5, CSS3 & JS)',
          shortName: 'Web Design',
          theory: 2,
          practical: 2,
          ects: 6,
          lang: 'English',
          lecturer: 'Miss. Dina Yousif',
          storageKey: 'epu_wed304_portal_v3',
          desc: 'Complete exam & lecture portal with 16 verified past finals and midterms (2016–2027), interactive quizzes, code output, and 12 lecture takeaways.'
        },
        { code: 'CAL301', name: 'Calculus 2', theory: 3, practical: 0, ects: 7, lang: 'English', desc: 'Integration techniques, series, sequences, and multivariable calculus.' },
        { code: 'DNM303', name: 'Design New Media', theory: 1, practical: 2, ects: 4, lang: 'English', desc: 'Visual communication, graphic design principles, and digital media production.' },
        { code: 'PEC305', name: 'Principles of Electronic Circuit', shortName: 'Electronic Circuit', theory: 2, practical: 2, ects: 6, lang: 'English', desc: 'Semiconductors, diodes, transistors, and fundamental electronic circuit analysis.' }
      ]
    },
    {
      num: 4,
      id: 'sem-4',
      title: 'Semester 4',
      stage: 'Stage 2',
      term: 'Spring Semester',
      summary: 'Advanced Java OOP, dynamic Web Development, Engineering Statistics, Multimedia, and Computer Architecture.',
      subjects: [
        { code: 'AOP401', name: 'Advanced Object Oriented Programming', shortName: 'Advanced OOP', theory: 2, practical: 2, ects: 6, lang: 'English', desc: 'Inheritance, polymorphism, interfaces, exception handling, GUI, and file I/O.' },
        { code: 'ENS402', name: 'Engineering Statistics', theory: 2, practical: 2, ects: 6, lang: 'English', desc: 'Probability distributions, descriptive/inferential statistics, and data analysis.' },
        { code: 'WED403', name: 'Web Development', theory: 2, practical: 2, ects: 6, lang: 'English', desc: 'Server-side programming, dynamic web applications, and database integration.' },
        { code: 'MUS404', name: 'Multimedia Systems', theory: 2, practical: 2, ects: 6, lang: 'English', desc: 'Audio, image, and video encoding, compression, and interactive multimedia tools.' },
        { code: 'COA405', name: 'Computer Architecture', theory: 2, practical: 2, ects: 6, lang: 'English', desc: 'Instruction sets, pipelining, cache hierarchy, and processor design.' }
      ]
    },
    {
      num: 5,
      id: 'sem-5',
      title: 'Semester 5',
      stage: 'Stage 3',
      term: 'Fall Semester',
      summary: 'Data Structures, Data Communication, Internet Technology, Computational Theory, and Image/Video Processing.',
      subjects: [
        { code: 'DAS505', name: 'Data Structures', theory: 2, practical: 2, ects: 6, lang: 'English', desc: 'Linked lists, stacks, queues, trees, graphs, sorting, and algorithm complexity.' },
        { code: 'INT501', name: 'Internet Technology', theory: 2, practical: 2, ects: 6, lang: 'English', desc: 'Web protocols, HTTP/DNS, client-server architecture, and modern internet services.' },
        { code: 'COT502', name: 'Computational Theory', theory: 2, practical: 2, ects: 6, lang: 'English', desc: 'Finite automata, regular languages, context-free grammars, and Turing machines.' },
        { code: 'DIP503', name: 'Digital Image and Video Processing', shortName: 'Image Processing', theory: 2, practical: 2, ects: 6, lang: 'English', desc: 'Spatial/frequency filtering, segmentation, enhancement, and MATLAB processing.' },
        { code: 'DAC504', name: 'Data Communication', theory: 2, practical: 2, ects: 6, lang: 'English', desc: 'Signals, transmission media, modulation, OSI/TCP-IP layers, and error control.' }
      ]
    },
    {
      num: 6,
      id: 'sem-6',
      title: 'Semester 6',
      stage: 'Stage 3',
      term: 'Spring Semester',
      summary: 'Information Systems Design, Mobile Applications, Engineering Analysis, Networking Applications, and Summer Training.',
      subjects: [
        { code: 'PMO601', name: 'Principles of Management and Organization', shortName: 'Management', theory: 2, practical: 2, ects: 3, lang: 'English', desc: 'Management fundamentals, organizational structures, leadership, and IT project planning.' },
        { code: 'ISD602', name: 'Information Systems Design', shortName: 'IS Design', theory: 2, practical: 2, ects: 6, lang: 'English', desc: 'SDLC, UML modeling, requirements analysis, and enterprise system design.' },
        { code: 'MOA603', name: 'Mobile Application', theory: 1, practical: 3, ects: 5, lang: 'Kurdish', desc: 'Design and development of cross-platform and native mobile applications.' },
        { code: 'ENA604', name: 'Engineering Analysis', theory: 3, practical: 2, ects: 6, lang: 'English', desc: 'Differential equations, transforms, numerical methods, and mathematical modeling.' },
        { code: 'ADC605', name: 'Application of Data Communication', shortName: 'App. Data Comm', theory: 2, practical: 2, ects: 6, lang: 'English', desc: 'Applied networking protocols, routing, switching, and practical communication labs.' },
        { code: 'PRT606', name: 'Practical Training (Summer Holiday)', shortName: 'Summer Training', theory: 0, practical: 0, ects: 4, lang: 'English', desc: 'Two-month hands-on industry internship during the summer break.' }
      ]
    },
    {
      num: 7,
      id: 'sem-7',
      title: 'Semester 7',
      stage: 'Stage 4',
      term: 'Fall Semester',
      summary: 'Database Management Systems, Artificial Intelligence, GIS, Network Design & Implementation, and IS Architecture.',
      subjects: [
        { code: 'DMS701', name: 'Database Management Systems', shortName: 'DBMS (SQL)', theory: 2, practical: 2, ects: 6, lang: 'English', desc: 'Relational modeling, Oracle SQL, normalization, transactions, and query optimization.' },
        { code: 'ARI702', name: 'Artificial Intelligence', shortName: 'AI', theory: 2, practical: 2, ects: 6, lang: 'English', desc: 'Search algorithms, MDPs, neural networks, CNNs, transformers, and Python labs.' },
        { code: 'GIS703', name: 'Geographic Information Systems', shortName: 'GIS', theory: 0, practical: 2, ects: 6, lang: 'English', desc: 'Spatial data capture, cartography, geospatial analysis, and mapping tools.' },
        { code: 'NDI704', name: 'Network Design & Implementation', shortName: 'Network Design', theory: 2, practical: 2, ects: 6, lang: 'English', desc: 'Enterprise LAN/WAN design, IPv4/IPv6 subnetting, OSPF, ACLs, and Packet Tracer.' },
        { code: 'ISA705', name: 'Information Systems Architecture', shortName: 'IS Architecture', theory: 2, practical: 2, ects: 6, lang: 'English', desc: 'Enterprise architecture frameworks, REST endpoints, and scalable IS blueprints.' }
      ]
    },
    {
      num: 8,
      id: 'sem-8',
      title: 'Semester 8',
      stage: 'Stage 4',
      term: 'Spring Semester',
      summary: 'Information Retrieval, IoT, Information Security, Network Management, and the Senior Graduation Project.',
      subjects: [
        { code: 'INR801', name: 'Information Retrieval', theory: 2, practical: 2, ects: 6, lang: 'English', desc: 'Indexing, Boolean/vector-space models, ranking algorithms, and search engines.' },
        { code: 'IOT802', name: 'Internet of Things', shortName: 'IoT', theory: 2, practical: 2, ects: 6, lang: 'English', desc: 'Sensors, Arduino controllers, IoT protocols, Wokwi simulations, and smart systems.' },
        { code: 'INS803', name: 'Information Security', theory: 2, practical: 2, ects: 6, lang: 'English', desc: 'Cryptography, classical & modern ciphers, network defense, and cybersecurity.' },
        { code: 'NEM804', name: 'Network Management', theory: 2, practical: 2, ects: 6, lang: 'English', desc: 'SNMP, network monitoring, fault/performance management, and QoS administration.' },
        { code: 'ISP805', name: 'Information Systems Project', shortName: 'Senior Project', theory: 0, practical: 4, ects: 6, lang: 'English', desc: 'Capstone graduation thesis, academic research writing, and project defense.' }
      ]
    }
  ]
};

export function findSubjectByCode(code) {
  const upper = (code || '').toUpperCase();
  for (const sem of CURRICULUM.semesters) {
    const sub = sem.subjects.find((s) => s.code.toUpperCase() === upper);
    if (sub) return { semester: sem, subject: sub };
  }
  return null;
}
