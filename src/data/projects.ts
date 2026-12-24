export type ProjectCategory =
  | "All"
  | "AI & Scientific"
  | "Web & Full Stack"
  | "Mobile"
  | "Systems & Compilers"
  | "Developer Utilities";

export interface ProjectItem {
  id: string;
  title: string;
  category: "AI & Scientific" | "Web & Full Stack" | "Mobile" | "Systems & Compilers" | "Developer Utilities";
  filterCategory: "ai-scientific" | "web" | "mobile" | "systems" | "utilities";
  tagline: string;
  cvDescription: string;
  fullProblem: string;
  fullSolution: string;
  verifiedFeatures: string[];
  technologies: string[];
  myContribution: string;
  year: number;
  featured: boolean;
  githubUrl: string;
  liveDemoUrl?: string;
  image?: string;
  hasInteractiveDemo?: boolean;
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "pub-campusmate",
    title: "PUB CampusMate (Team_HAIL_HYDRA)",
    category: "AI & Scientific",
    filterCategory: "ai-scientific",
    tagline: "Smart Campus Companion with AI · Hackathon Project",
    cvDescription: "Smart AI-based campus companion for Daily Helping Hand, Academic Planning, Course Registration, and AI Helpdesk.",
    fullProblem:
      "University students frequently juggle fragmented portals for course registration, academic schedules, campus notices, and routine academic guidance without an intelligent unified assistant.",
    fullSolution:
      "Built an AI-powered smart campus companion for Pundra University students combining an AI Helpdesk, academic planning tools, guided course registration workflows, and daily student assistance.",
    verifiedFeatures: [
      "AI Helpdesk providing instant campus, syllabus, and departmental guidance",
      "Academic planning dashboard for schedules, deadlines, and semester progress",
      "Guided course registration helper & daily campus utility toolkit",
      "Responsive modern web interface built under competitive hackathon conditions"
    ],
    technologies: ["AI / LLM Integration", "React.js", "TypeScript", "Tailwind CSS", "Vercel"],
    myContribution:
      "Core system architecture, AI helpdesk workflow integration, and student-centric academic planning UI with Team_HAIL_HYDRA.",
    year: 2026,
    featured: true,
    githubUrl: "https://github.com/ahsanur-official",
    liveDemoUrl: "https://pub-campus-mate.vercel.app/"
  },
  {
    id: "medical-image-enhancement",
    title: "Medical Image Enhancement for Diagnosis Support",
    category: "AI & Scientific",
    filterCategory: "ai-scientific",
    tagline: "Digital Image Processing Sessional · Clinical Enhancement Pipeline",
    cvDescription: "Developed a medical image enhancement pipeline using denoising, CLAHE, contrast enhancement, and edge-preserving techniques.",
    fullProblem:
      "Clinical radiographs and diagnostic scans often suffer from acquisition noise, poor contrast, and blurred anatomical boundaries that obscure subtle clinical findings.",
    fullSolution:
      "Engineered a structured medical image enhancement pipeline combining noise suppression, Contrast Limited Adaptive Histogram Equalization (CLAHE), contrast stretching, and edge-preserving filtering to sharpen diagnostic detail without amplifying artifacts.",
    verifiedFeatures: [
      "Multi-stage noise reduction preserving subtle structural anatomy",
      "CLAHE local contrast enhancement for low-contrast medical scans",
      "Edge-preserving smoothing and boundary sharpening filters",
      "Quantitative image quality comparison before and after enhancement"
    ],
    technologies: ["Python", "OpenCV", "CLAHE", "Digital Image Processing", "NumPy", "Matplotlib"],
    myContribution:
      "Designed and implemented the full preprocessing, CLAHE, denoising, and visual diagnostic comparison pipeline for the DIP Sessional course.",
    year: 2026,
    featured: true,
    githubUrl: "https://github.com/ahsanur-official/Medical-Image-Enhancement"
  },
  {
    id: "marsway-martian-map",
    title: "MARSWAY — Martian Map (Team UnknownX)",
    category: "AI & Scientific",
    filterCategory: "ai-scientific",
    tagline: "Science-Aware Marswalk Mission Planner with NASA Data",
    cvDescription: "A NASA-data-based interactive Mars mission planner with optimized route selection.",
    fullProblem:
      "Planning human EVA (extravehicular activity) routes across Martian terrain demands calculating terrain slopes, hazard proximity, resource availability, and solar exposure while avoiding fatal rover/astronaut traps.",
    fullSolution:
      "Engineered an interactive spatial exploration planner utilizing NASA topographical datasets. Integrates waypoint routing algorithms that balance elevation contours, hazard tolerance, and travel distance.",
    verifiedFeatures: [
      "Topographical elevation and crater traversal calculation",
      "Waypoint selection with shortest-path and hazard-mitigated path routing",
      "Solar and distance telemetry estimates for EVA planners",
      "Responsive canvas interface with planetary coordinate mapping"
    ],
    technologies: ["NASA Open Datasets", "JavaScript", "React", "Spatial Algorithms", "Tailwind CSS"],
    myContribution:
      "Architected core routing graph algorithms, integrated NASA orbital telemetry coordinates, and designed the interplanetary mission control interface with Team UnknownX.",
    year: 2026,
    featured: true,
    githubUrl: "https://github.com/ahsanur-official/Interplanetary-Survival-Guide-Martian-Map",
    liveDemoUrl: "https://marsway-cyan.vercel.app/",
    image: "/assets/images/marsway_mission_map_1791200571783.jpg"
  },
  {
    id: "exam-proctor-hackathon",
    title: "Exam Proctor (Hackathon)",
    category: "AI & Scientific",
    filterCategory: "ai-scientific",
    tagline: "Online Examination Proctoring System with Face Detection",
    cvDescription: "Developed a browser-based exam proctoring system with webcam monitoring, face detection, violation tracking, and automated exam submission.",
    fullProblem:
      "Remote academic assessments struggle to maintain exam integrity when students switch tabs, leave the camera frame, or receive unauthorized off-screen assistance.",
    fullSolution:
      "Engineered a browser-based AI exam proctoring platform that continuously monitors candidate presence via webcam face detection, logs behavioral violations in real time, and triggers automated exam submission upon threshold breaches.",
    verifiedFeatures: [
      "Live webcam feed with real-time browser face detection",
      "Automated violation detection and timestamped incident tracking",
      "Tab-switch and focus-loss alerts with strike limits",
      "Automated exam submission when integrity thresholds are exceeded"
    ],
    technologies: ["JavaScript", "Computer Vision / Face Detection", "WebRTC / Webcam API", "HTML5", "CSS3"],
    myContribution:
      "Implemented browser webcam monitoring, face-presence detection checks, violation strike tracker, and automated submission engine.",
    year: 2025,
    featured: true,
    githubUrl: "https://github.com/ahsanur-official/Exam-Prcotoring"
  },
  {
    id: "daily-task-tracker",
    title: "Daily Task Tracker",
    category: "Web & Full Stack",
    filterCategory: "web",
    tagline: "Task & Productivity Management with Firebase Cloud Persistence",
    cvDescription: "A responsive task-management application with Firebase data storage.",
    fullProblem:
      "Modern students and researchers need frictionless daily task prioritization without cumbersome overhead or loss of real-time sync across devices.",
    fullSolution:
      "Engineered an intuitive single-page productivity dashboard with real-time Firebase Firestore synchronization, task status filtering, and progress tracking.",
    verifiedFeatures: [
      "Real-time task synchronization across clients via Firebase",
      "Status categorization (Pending, In Progress, Completed)",
      "Priority tagging and deadline tracking",
      "Optimistic UI updates for zero perceptible latency"
    ],
    technologies: ["React.js", "Firebase Firestore", "JavaScript", "Tailwind CSS", "Netlify"],
    myContribution:
      "Built client state management, Firebase CRUD data handlers, and clean responsive layout.",
    year: 2026,
    featured: true,
    githubUrl: "https://github.com/ahsanur-official/Daily-Task-Tracker",
    liveDemoUrl: "https://dailytasktrackerbd.netlify.app/"
  },
  {
    id: "writer-ahona-web",
    title: "Writer Ahona Web",
    category: "Web & Full Stack",
    filterCategory: "web",
    tagline: "Bengali Literary Writer Portfolio & Content Management System",
    cvDescription: "Developed a Bengali writer platform using Next.js, React, and TypeScript.",
    fullProblem:
      "Bengali authors require bespoke typographic rendering, publication archives, reader engagement tools, and clean content management that respects Bengali script typography.",
    fullSolution:
      "Built a modern, responsive publication portfolio and CMS with Next.js, featuring optimized Bengali font rendering, category-based essay/book discovery, and dynamic content routing.",
    verifiedFeatures: [
      "Optimized Bengali typography rendering with SolaimanLipi/Hind Siliguri support",
      "Dynamic book catalog and essay publishing engine",
      "Responsive reading interface with dark/light legibility controls",
      "Server-side rendering for optimal literary SEO"
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "CMS Architecture"],
    myContribution:
      "Full frontend & backend architecture, typographic scale tuning, reading experience optimization, and responsive design.",
    year: 2026,
    featured: true,
    githubUrl: "https://github.com/ahsanur-official/Writer-Ahona-Web",
    liveDemoUrl: "https://ahona-islam.vercel.app/"
  },
  {
    id: "crypto-chat",
    title: "Crypto Chat",
    category: "Systems & Compilers",
    filterCategory: "systems",
    tagline: "Secure Real-Time Messaging with Modern Cryptography",
    cvDescription: "A secure real-time chat system using encryption and authentication techniques.",
    fullProblem:
      "Conventional messaging protocols often expose metadata and plaintext payloads across intermediate servers without end-to-end mathematical verification.",
    fullSolution:
      "Constructed a secure client-server real-time chat application embedding cryptographic primitives for key exchange, authenticated sessions, and payload encryption.",
    verifiedFeatures: [
      "End-to-end payload encryption & cipher validation",
      "Session-based cryptographic authentication",
      "Real-time bidirectional message dispatch",
      "Tamper-resistant message verification checks"
    ],
    technologies: ["Node.js", "WebSocket / Real-Time", "Cryptography", "JavaScript", "Express"],
    myContribution:
      "Implemented encryption and decryption routines, session token lifecycle, and secure socket event handlers.",
    year: 2026,
    featured: true,
    githubUrl: "https://github.com/ahsanur-official/CryptoGraphy-Latest-Project"
  },
  {
    id: "chroma-studio",
    title: "Chroma Studio",
    category: "Developer Utilities",
    filterCategory: "utilities",
    tagline: "Color Palette & Gradient Generator",
    cvDescription: "Web-based tool for generating, customizing, and exploring color palettes.",
    fullProblem:
      "Designers and frontend engineers need instant color harmony generation, custom gradient builders, and copy-ready CSS/HEX values without ad clutter.",
    fullSolution:
      "Engineered a sleek web-based color studio computing harmonious palettes, customizable CSS gradients, and instant HEX/RGB/HSL exports.",
    verifiedFeatures: [
      "Instant palette generation with color-locking workflow",
      "Custom gradient composer with live CSS code export",
      "HEX, RGB, and HSL format conversion & one-click copy",
      "Responsive dark studio interface deployed on Netlify"
    ],
    technologies: ["JavaScript", "Color Theory Math", "CSS Gradients", "HTML5", "Netlify"],
    myContribution:
      "Designed and developed the full palette generation engine, gradient workbench, and responsive UI.",
    year: 2026,
    featured: true,
    githubUrl: "https://github.com/ahsanur-official",
    liveDemoUrl: "https://chroma-studio-bd.netlify.app/"
  },
  {
    id: "personal-finance-tracker",
    title: "Personal Finance Tracker",
    category: "Web & Full Stack",
    filterCategory: "web",
    tagline: "Personal Budget & Expense Management Application",
    cvDescription: "Finance management web application for tracking income, expenses, transactions, and budgets.",
    fullProblem:
      "Managing student and household finances requires straightforward income/expense logging, transaction history, and clear visual budget summaries.",
    fullSolution:
      "Created a clean personal finance management web app for logging income and expenses, tracking categorized transactions, and monitoring real-time balance analytics.",
    verifiedFeatures: [
      "Income and expense transaction ledger with instant balance updates",
      "Category-wise budget breakdown and spending summaries",
      "Transaction filtering, search, and clean reporting",
      "Responsive web dashboard deployed on Netlify"
    ],
    technologies: ["React.js", "JavaScript", "Charting & Analytics", "Tailwind CSS", "Local Storage"],
    myContribution:
      "Developed ledger state management, financial balance calculators, visual charts, and deployment.",
    year: 2025,
    featured: true,
    githubUrl: "https://github.com/ahsanur-official",
    liveDemoUrl: "https://personalfinancetrackerbd.netlify.app/"
  },
  // Additional verified projects & repositories
  {
    id: "khalierror-lang",
    title: "KhaliError-Lang",
    category: "Systems & Compilers",
    filterCategory: "systems",
    tagline: "Custom Programming Language & Compiler Pipeline",
    cvDescription: "Designed a custom programming language to explore lexical analysis, parsing, and code generation for the Compiler Design Sessional Course.",
    fullProblem:
      "Understanding compiler stages requires hands-on syntax tokenization, context-free grammar parsing, symbol table resolution, and AST evaluation.",
    fullSolution:
      "Designed and implemented a domain-specific toy programming language with structured lexer, parser, custom syntax rules, syntax error reporting, and intermediate execution.",
    verifiedFeatures: [
      "Lexical analyzer identifying tokens, keywords, and numeric literals",
      "Recursive descent parser generating Abstract Syntax Trees (AST)",
      "Symbol table management with variable scoping and type validation",
      "Detailed compiler error reporting with line/column diagnostic output"
    ],
    technologies: ["Compiler Design", "C / C++", "Lexical Analysis", "Context-Free Grammars", "AST"],
    myContribution:
      "Constructed grammar specifications, token stream parser, symbol table datastructure, and runtime evaluator for the course project.",
    year: 2025,
    featured: false,
    githubUrl: "https://github.com/ahsanur-official/KhaliError-Lang"
  },
  {
    id: "my-weather-app-2",
    title: "My Weather App 2.0",
    category: "Mobile",
    filterCategory: "mobile",
    tagline: "Cross-Platform Weather Application with Real-Time Meteorological API",
    cvDescription: "Developed a Flutter weather application using real-time API data and location-based forecasts for the Mobile Application Development Sessional Course.",
    fullProblem:
      "Mobile weather monitoring requires managing asynchronous network fetching, device geolocation permissions, offline caching, and responsive cross-platform layout rendering.",
    fullSolution:
      "Developed a fluid Flutter mobile client that consumes real-time weather APIs to deliver hourly forecasts, humidity, wind velocity, and UV metrics with dynamic climate animations.",
    verifiedFeatures: [
      "Real-time GPS device location lookup and city search",
      "Dynamic weather graphics reacting to local atmospheric conditions",
      "Multi-day forecast breakdown with high/low temperature curves",
      "Robust offline fallback caching for recent searches"
    ],
    technologies: ["Flutter", "Dart", "REST API", "Geolocation", "State Management"],
    myContribution:
      "Built mobile state architecture, OpenWeatherMap API integration, and custom weather card UI widgets.",
    year: 2025,
    featured: false,
    githubUrl: "https://github.com/ahsanur-official/My-Weather-App-2.0"
  },
  {
    id: "aa-game-station",
    title: "AA Game Station",
    category: "Web & Full Stack",
    filterCategory: "web",
    tagline: "Browser-Based Gaming Platform Featuring 10 Interactive JavaScript Games",
    cvDescription: "Developed a browser-based gaming platform featuring 10 interactive JavaScript games.",
    fullProblem:
      "Building responsive, zero-dependency browser games requires mastering HTML5 Canvas, high-frequency requestAnimationFrame loops, collision physics, and event state management.",
    fullSolution:
      "Designed a unified browser hub hosting 10 custom interactive games, showcasing native JavaScript game loops, keyboard/touch input listeners, and local high-score systems.",
    verifiedFeatures: [
      "10 independent mini-games with unique mechanics (Arcade, Puzzle, Reflex)",
      "Custom 60 FPS HTML5 canvas rendering loops",
      "Collision detection algorithms and boundary physics",
      "Sound toggle and persistent local high-score storage"
    ],
    technologies: ["JavaScript (ES6+)", "HTML5 Canvas", "Game Loops", "Web Audio API", "CSS Grid"],
    myContribution:
      "Designed game architecture, collision mathematics, responsive canvas sizing, and hub UI.",
    year: 2026,
    featured: false,
    githubUrl: "https://github.com/ahsanur-official/AA-Game-Station"
  },
  {
    id: "ascii-lab",
    title: "ASCII Lab",
    category: "Developer Utilities",
    filterCategory: "utilities",
    tagline: "Multi-Format Binary, Hex, ASCII & Octal Encoding Utility",
    cvDescription: "A multi-format text, ASCII, binary, hexadecimal, and octal conversion tool.",
    fullProblem:
      "Developers, computer engineering students, and network analysts constantly need instant, bidirectional conversions across machine data encodings without online ad clutter.",
    fullSolution:
      "Built a high-performance encoding workbench with instant bi-directional conversion among Text, ASCII decimal, Binary bit streams, Hexadecimal bytes, and Octal notation.",
    verifiedFeatures: [
      "Bi-directional live reactive conversion across 5 numeral systems",
      "Byte-level spacing, endianness toggling, and input validation",
      "One-click copy, character code inspector, and raw bit representation",
      "Clean developer-centric dark theme"
    ],
    technologies: ["JavaScript", "Bitwise Operations", "Encoding Standards", "Tailwind CSS", "HTML5"],
    myContribution:
      "Sole developer. Built conversion engines, input sanitization routines, and rapid keyboard-friendly interface.",
    year: 2026,
    featured: false,
    githubUrl: "https://github.com/ahsanur-official/ASCII-Converter"
  },
  {
    id: "smart-atm-cash-access",
    title: "Smart ATM Cash Access System",
    category: "Systems & Compilers",
    filterCategory: "systems",
    tagline: "Cardless Authentication & Financial Transaction Logic",
    cvDescription: "Simulated secure ATM transaction flow incorporating PIN verification and session state.",
    fullProblem: "Demonstrating secure hardware transaction verification and state machine management for financial terminals.",
    fullSolution: "Built a transaction simulation model handling account state, withdrawal limits, and cardless OTP validation.",
    verifiedFeatures: ["State machine for ATM screens", "PIN hashing simulation", "Receipt generator"],
    technologies: ["C++ / OOP", "Data Structures", "Transaction State Machine"],
    myContribution: "Designed transaction state logic, error recovery routines, and account validation rules.",
    year: 2024,
    featured: false,
    githubUrl: "https://github.com/ahsanur-official"
  }
];
