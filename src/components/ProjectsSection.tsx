import { useState } from "react";
import { Github, ArrowRight, ExternalLink } from "lucide-react";
import { PROJECTS_DATA, ProjectItem, ProjectCategory } from "../data/projects";
import { ProjectModal } from "./ProjectModal";
import { ReadingTimeBadge } from "./ReadingTimeBadge";

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [liveOnly, setLiveOnly] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [showAllRepositories, setShowAllRepositories] = useState(false);

  const categories: ProjectCategory[] = [
    "All",
    "AI & Scientific",
    "Web & Full Stack",
    "Mobile",
    "Systems & Compilers",
    "Developer Utilities"
  ];

  const featuredProjects = PROJECTS_DATA.filter(p => p.featured);
  const additionalProjects = PROJECTS_DATA.filter(p => !p.featured);

  const filterProject = (p: ProjectItem) => {
    const matchesCategory = activeCategory === "All" || p.category === activeCategory;
    const matchesLive = !liveOnly || Boolean(p.liveDemoUrl);
    return matchesCategory && matchesLive;
  };

  const getCategoryCount = (cat: ProjectCategory) =>
    PROJECTS_DATA.filter(
      (p) => (cat === "All" || p.category === cat) && (!liveOnly || Boolean(p.liveDemoUrl))
    ).length;

  const liveDemoCount = PROJECTS_DATA.filter((p) => Boolean(p.liveDemoUrl)).length;
  const currentDisplayFeatured = featuredProjects.filter(filterProject);
  const currentDisplayAdditional = additionalProjects.filter(filterProject);
  const showMarswaySpotlight = currentDisplayFeatured.some(
    (p) => p.id === "marsway-martian-map"
  );

  return (
    <section id="projects" className="py-10 sm:py-12 md:py-16 border-t border-slate-800/80 bg-[#07090e]/72">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        {/* Section Header */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between mb-6 sm:mb-8 gap-4">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-2">
              <div className="text-xs font-mono text-cyan-400 tracking-wide">
                05. Software & Systems Engineering
              </div>
              <ReadingTimeBadge time="3 min" wordCount={580} />
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
              Featured Projects
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed text-justify">
              Selected production applications, scientific mission tools, compilers, and real-time systems built with modern engineering standards.
            </p>
          </div>

          {/* Interactive Category & Live Preview Filter Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 max-w-full">
            <div className="flex items-center gap-1 p-1 bg-slate-900 border border-slate-800 rounded-xl overflow-x-auto no-scrollbar max-w-full">
              {categories.map((cat) => {
                const count = getCategoryCount(cat);
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3 py-2 min-h-[40px] text-xs font-medium rounded-lg whitespace-nowrap transition-colors shrink-0 cursor-pointer ${
                      activeCategory === cat
                        ? "bg-cyan-500/20 text-cyan-200 border border-cyan-500/50 font-semibold"
                        : "text-slate-400 hover:text-slate-200 border border-transparent"
                    }`}
                  >
                    <span>{cat}</span>
                    <span className="ml-1 font-mono text-[11px] opacity-75 tabular-nums">({count})</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setLiveOnly((prev) => !prev)}
              aria-pressed={liveOnly}
              className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[42px] rounded-xl text-xs font-mono font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                liveOnly
                  ? "bg-emerald-500/20 border-emerald-400 text-emerald-200"
                  : "bg-slate-900 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700"
              }`}
            >
              <ExternalLink className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Live Demos ({liveDemoCount})</span>
            </button>
          </div>
        </div>

        {/* Featured Project Spotlight: MARSWAY — Martian Map */}
        {showMarswaySpotlight && (
          <div className="mb-6 rounded-2xl border border-rose-500/45 bg-gradient-to-br from-slate-900/95 via-slate-900/70 to-rose-950/20 p-4 sm:p-6 lg:p-7 shadow-[0_0_28px_rgba(244,63,94,0.14)] hover:border-rose-400/80 transition-colors relative overflow-hidden group interactive-card">
            <div className="absolute top-0 right-0 w-96 h-96 bg-red-950/25 blur-3xl rounded-full pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-center">
              <div className="lg:col-span-7 space-y-2.5 sm:space-y-3">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 font-mono text-[11px] sm:text-xs">
                  <span className="text-rose-300 font-bold px-2 py-0.5 rounded bg-rose-950/80 border border-rose-500/50 shadow-[0_0_10px_rgba(244,63,94,0.25)]">
                    NASA Space Apps 2025
                  </span>
                  <span className="text-slate-600">·</span>
                  <span className="text-cyan-300 font-semibold">Galactic Problem Solver</span>
                </div>

                <h3 className="font-display text-lg xs:text-xl sm:text-2xl lg:text-3xl font-extrabold text-white tracking-tight">
                  MARSWAY — Martian Map
                </h3>

                <p className="text-xs sm:text-sm font-mono text-cyan-300 font-medium">
                  Science-Aware Marswalk Mission Planner with NASA Topography Data
                </p>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed text-justify max-w-[64ch]">
                  Developed an interactive planetary exploration tool calculating terrain slopes, elevation contours, and hazard proximities from authentic NASA planetary datasets to synthesize optimal Marswalk routes for EVA astronauts.
                </p>

                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-slate-400 pt-0.5">
                  <span className="text-cyan-300">NASA Open Datasets</span>
                  <span aria-hidden="true" className="text-slate-600">·</span>
                  <span className="text-indigo-300">Spatial Path Optimization</span>
                  <span aria-hidden="true" className="text-slate-600">·</span>
                  <span className="text-emerald-300">React + Three.js</span>
                </div>

                <div className="pt-2 grid grid-cols-1 sm:flex sm:items-center gap-2.5">
                  <button
                    onClick={() => {
                      const marsway = PROJECTS_DATA.find(p => p.id === "marsway-martian-map");
                      if (marsway) setSelectedProject(marsway);
                    }}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl text-xs sm:text-sm font-semibold bg-white text-slate-950 hover:bg-slate-200 transition-colors shadow-sm w-full sm:w-auto whitespace-nowrap"
                  >
                    <span>Inspect Mission Architecture</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <a
                    href="https://marsway-cyan.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 min-h-[44px] rounded-xl text-xs sm:text-sm font-semibold border border-emerald-500/45 bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25 hover:text-white transition-colors w-full sm:w-auto whitespace-nowrap"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Live Preview</span>
                  </a>

                  <a
                    href="https://github.com/ahsanur-official/Interplanetary-Survival-Guide-Martian-Map"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 min-h-[44px] rounded-xl text-xs sm:text-sm font-medium border border-slate-700 bg-slate-900/80 text-slate-200 hover:text-white hover:border-slate-500 transition-colors w-full sm:w-auto whitespace-nowrap"
                  >
                    <Github className="w-4 h-4" />
                    <span>Source Code</span>
                  </a>
                </div>
              </div>

              {/* Martian Visual Asset */}
              <div className="lg:col-span-5 relative rounded-xl overflow-hidden border border-rose-500/40 shadow-[0_0_25px_rgba(244,63,94,0.2)] bg-slate-950 aspect-[16/10]">
                <img
                  src="/assets/images/marsway_mission_map_1791200571783.jpg"
                  alt="MARSWAY Planetary EVA Route Planner"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between text-[10px] sm:text-[11px] font-mono text-slate-300 bg-slate-950/80 backdrop-blur-sm px-2.5 py-1 rounded-md border border-slate-800">
                  <span className="text-rose-400 font-semibold truncate">NASA MOLA DEM</span>
                  <span>Client Solvers</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Featured Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">
          {currentDisplayFeatured
            .filter(p => p.id !== "marsway-martian-map")
            .map((project, pIdx) => {
              const borderTheme =
                pIdx % 3 === 0
                  ? "border-cyan-500/40 bg-gradient-to-br from-slate-900/95 via-slate-900/70 to-cyan-950/20 shadow-[0_0_20px_rgba(6,182,212,0.12)] hover:border-cyan-400"
                  : pIdx % 3 === 1
                  ? "border-indigo-500/40 bg-gradient-to-br from-slate-900/95 via-slate-900/70 to-indigo-950/20 shadow-[0_0_20px_rgba(99,102,241,0.12)] hover:border-indigo-400"
                  : "border-purple-500/40 bg-gradient-to-br from-slate-900/95 via-slate-900/70 to-purple-950/20 shadow-[0_0_20px_rgba(168,85,247,0.12)] hover:border-purple-400";

              return (
                <div
                  key={project.id}
                  className={`rounded-2xl border p-3.5 sm:p-5 flex flex-col justify-between transition-all duration-300 group interactive-card ${borderTheme}`}
                >
                  <div>
                    {/* Metadata */}
                    <div className="flex items-center justify-between gap-2 text-xs font-mono text-slate-400 mb-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-cyan-300 font-semibold truncate">{project.category}</span>
                        <span aria-hidden="true" className="text-slate-600">·</span>
                        <span>{project.year}</span>
                      </div>
                      {project.liveDemoUrl && (
                        <span className="text-[11px] font-mono text-emerald-400 shrink-0">
                          Live Deployed
                        </span>
                      )}
                    </div>

                    <h3 className="text-base sm:text-lg font-bold text-white tracking-tight group-hover:text-cyan-300 transition-colors">
                      {project.title}
                    </h3>

                    <p className="mt-1 text-xs font-semibold text-slate-300 leading-snug text-left">
                      {project.tagline}
                    </p>

                    <p className="mt-2 text-xs text-slate-400 leading-relaxed text-justify line-clamp-3">
                      {project.cvDescription}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-800/80">
                    {/* Tech stack */}
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mb-3 text-[11px] font-mono text-slate-400">
                      {project.technologies.slice(0, 3).map((tech, tIdx) => (
                        <span key={tech} className="inline-flex items-center gap-2 text-slate-300">
                          <span>{tech}</span>
                          {tIdx < Math.min(project.technologies.length, 3) - 1 && (
                            <span aria-hidden="true" className="text-slate-700">·</span>
                          )}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="text-slate-500">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center justify-between gap-2 pt-0.5">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 py-2 min-h-[40px] text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors cursor-pointer"
                      >
                        <span>Technical Details</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      <div className="flex items-center gap-1.5">
                        {project.liveDemoUrl && (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-3 py-2 min-h-[40px] rounded-lg text-xs font-mono font-semibold text-emerald-300 bg-emerald-950/60 border border-emerald-500/40 hover:border-emerald-400 hover:text-white transition-colors whitespace-nowrap"
                            aria-label={`${project.title} Live Preview`}
                          >
                            <span>Live</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors"
                          aria-label={`${project.title} on GitHub`}
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
        </div>

        {/* Additional Verified Repositories Accordion */}
        <div className="mt-5 sm:mt-6 pt-4 sm:pt-5 border-t border-slate-800/80">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3 mb-3.5 sm:mb-4">
            <div>
              <h3 className="text-sm sm:text-base md:text-lg font-bold text-white">
                More Verified Projects & Repositories
              </h3>
              <p className="text-xs text-slate-400">
                Additional software utilities, algorithms, and academic coursework systems from GitHub.
              </p>
            </div>

            <button
              onClick={() => setShowAllRepositories(!showAllRepositories)}
              className="px-4 py-2 min-h-[42px] rounded-xl text-xs font-mono font-medium border border-slate-800 bg-slate-900 text-slate-300 hover:text-white hover:border-slate-700 transition-colors self-start sm:self-auto whitespace-nowrap"
            >
              {showAllRepositories ? "Collapse Additional" : `Explore All (${currentDisplayAdditional.length} More)`}
            </button>
          </div>

          {showAllRepositories && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 animate-fadeIn">
              {currentDisplayAdditional.map((project) => (
                <div
                  key={project.id}
                  className="p-4 sm:p-5 rounded-xl border border-slate-800/80 bg-slate-950/70 hover:border-cyan-500/50 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 mb-1.5">
                      <span className="text-cyan-300">{project.category}</span>
                      <div className="flex items-center gap-2">
                        {project.liveDemoUrl && (
                          <span className="text-emerald-400">Live</span>
                        )}
                        <span>{project.year}</span>
                      </div>
                    </div>

                    <h4 className="text-sm sm:text-base font-bold text-white">
                      {project.title}
                    </h4>

                    <p className="mt-1.5 text-xs text-slate-400 leading-relaxed text-justify">
                      {project.cvDescription}
                    </p>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between gap-2">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-medium text-cyan-400 hover:text-cyan-300 py-1.5 min-h-[36px] cursor-pointer"
                    >
                      View Specs
                    </button>

                    <div className="flex items-center gap-2">
                      {project.liveDemoUrl && (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-mono text-emerald-300 bg-emerald-950/50 border border-emerald-500/35 hover:border-emerald-400 hover:text-white transition-colors"
                          aria-label={`${project.title} live preview`}
                        >
                          <span>Preview</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors"
                        aria-label={`${project.title} repository`}
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
