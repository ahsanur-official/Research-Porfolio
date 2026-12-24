export interface SkillGroup {
  category: string;
  badge: string;
  description: string;
  skills: {
    name: string;
    focus: string;
  }[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Deep Learning & Neural Modeling",
    badge: "Core Research",
    description: "Architectures for biosignal decoding, medical imaging, temporal modeling, and generative reconstruction",
    skills: [
      { name: "CNN (Convolutional Neural Networks)", focus: "Spatial feature extraction from EEG arrays and medical CT/MRI scans" },
      { name: "LSTM / BiLSTM", focus: "Recurrent temporal dynamics & sequential phase modeling" },
      { name: "CycleGAN & Diffusion Models", focus: "Reference-conditioned domain mapping & healthy-like EEG reconstruction" },
      { name: "EfficientNet & Transformers", focus: "Hybrid visual/sequence representation learning for clinical diagnostics" },
      { name: "PyTorch", focus: "Model training, custom multi-objective loss functions & autograd" },
      { name: "TensorFlow / Keras", focus: "Production neural pipelines and layer prototyping" }
    ]
  },
  {
    category: "Data Science & Signal Processing",
    badge: "Biosignals & Analytics",
    description: "Statistical transformation, filtering, explainable ML, and mathematical analysis of multi-dimensional data",
    skills: [
      { name: "NumPy", focus: "High-dimensional array manipulation & vectorized mathematics" },
      { name: "Pandas", focus: "Data cleansing, structured indexing & tabular cohort analysis" },
      { name: "Scikit-learn", focus: "Supervised classification, leakage-free CV, explainable ML baselines" },
      { name: "Matplotlib & Seaborn", focus: "Publication-grade scientific figures & power spectral plots" },
      { name: "MNE-Python & OpenCV", focus: "EEG bandpass/ICA/CSP processing & CLAHE medical image enhancement" }
    ]
  },
  {
    category: "Programming Languages",
    badge: "Computational Foundations",
    description: "Core languages applied across algorithmic problem solving, research, and application systems",
    skills: [
      { name: "Python", focus: "Primary research language for AI/ML, scientific computing & analytics" },
      { name: "C / C++", focus: "Competitive programming, memory control, and compiler/systems modeling" },
      { name: "Java", focus: "Object-oriented software architecture and design patterns" },
      { name: "JavaScript (ES6+)", focus: "Modern asynchronous web engineering and interactive visualizers" },
      { name: "SQL", focus: "Relational database querying, normalization, and analytical aggregation" }
    ]
  },
  {
    category: "Web & Full Stack Engineering",
    badge: "Application Development",
    description: "Modern frameworks for accessible, interactive, and responsive digital platforms",
    skills: [
      { name: "React.js", focus: "Component architecture, hooks, context & state management" },
      { name: "Node.js & Express", focus: "RESTful API development, WebSockets, server backend logic" },
      { name: "HTML5 & CSS3", focus: "Semantic markup, modern layout models, responsive UI" },
      { name: "WordPress (Intern)", focus: "Theme customization, CMS workflows, and client web publishing" },
      { name: "Tailwind CSS", focus: "Utility-first design systems and polished design execution" }
    ]
  },
  {
    category: "Databases & Storage",
    badge: "Data Persistence",
    description: "Relational and document storage solutions for scalable software",
    skills: [
      { name: "MongoDB", focus: "Document-oriented schema design and NoSQL queries" },
      { name: "MySQL", focus: "Relational schemas, ACID transactions, and foreign key relations" },
      { name: "Firebase Firestore", focus: "Real-time cloud persistence for web productivity applications" }
    ]
  },
  {
    category: "Tools, BI & Office Suite",
    badge: "Tooling & Workflow",
    description: "Development environments, version control, business intelligence, scientific simulation, and documentation",
    skills: [
      { name: "Git & GitHub", focus: "Distributed version control, branch management, collaboration" },
      { name: "Power BI", focus: "Interactive business intelligence dashboards and KPI reporting" },
      { name: "MATLAB", focus: "Matrix calculations and biosignal visualization" },
      { name: "Figma", focus: "User experience wireframing, UI prototyping, visual specifications" },
      { name: "Microsoft Office Suite", focus: "Word, Excel, PowerPoint, and OneNote for academic & analytical reporting" }
    ]
  }
];

export const CURRENTLY_LEARNING = [
  { name: "Advanced Deep Learning", description: "Attention mechanisms, temporal transformers, and self-supervised neural representation learning" },
  { name: "Next.js & Server Components", description: "Modern React full-stack paradigms with edge rendering and optimized hydration" },
  { name: "Data Analytics", description: "Large-scale exploratory data analysis, Power BI storytelling, and time-series feature engineering" }
];

export const SOFT_SKILLS = [
  {
    title: "Leadership",
    description: "Serving as General Secretary (PUB CPC) and Convener (BASIS Students' Forum) driving university-wide tech programs."
  },
  {
    title: "Research, Analytical Thinking & Problem Solving",
    description: "Rigorous literature synthesis, leakage-aware experimental validation, and competitive algorithmic problem solving."
  },
  {
    title: "Teamwork & Collaboration",
    description: "Cross-functional coordination across multi-author research teams, hackathon squads, and faculty advisors."
  },
  {
    title: "Time Management",
    description: "Balancing high academic standing (CGPA 3.83), seven research tracks, and executive club responsibilities."
  },
  {
    title: "Communication Skills",
    description: "Clear scientific presentation at conferences (RICRF, IEEE CSDE), debate competitions, and student mentorship."
  },
  {
    title: "Creativity, Innovation & Decision-Making",
    description: "Designing award-winning hackathon solutions (PUB CampusMate, MARSWAY) and official departmental branding."
  },
  {
    title: "Adaptability & Quick Learning",
    description: "Rapid mastery of emerging AI architectures, medical imaging pipelines, BI analytics, and web frameworks."
  }
];
