import { useState, useMemo } from "react";
import {
  BookOpen,
  CheckCircle,
  Clock,
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  Award,
  Sparkles,
  FileCode,
  Tag,
  Filter,
  ShieldCheck,
  FlaskConical,
  Download
} from "lucide-react";
import { PUBLICATIONS_DATA, Publication } from "../data/publications";
import { ReadingTimeBadge } from "./ReadingTimeBadge";
import { ResearchMetricsChart } from "./ResearchMetricsChart";

interface ResearchSectionProps {
  researchMode?: boolean;
}

export function ResearchSection({ researchMode = false }: ResearchSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>("ieee-csde-2026-cyclegan");
  const [copiedBibtexId, setCopiedBibtexId] = useState<string | null>(null);
  const [copiedCitationId, setCopiedCitationId] = useState<string | null>(null);
  const [copiedAllBibtex, setCopiedAllBibtex] = useState(false);
  const [downloadedBibtex, setDownloadedBibtex] = useState(false);
  const [activeFilter, setActiveFilter] = useState<
    "all" | "accepted" | "submitted" | "ongoing" | "bci" | "medical-xai"
  >("all");

  const isPaperAccepted = (status: Publication["status"]) =>
    status === "Accepted" || status === "Accepted & Presented";

  const filteredPubs = useMemo(() => {
    return PUBLICATIONS_DATA.filter((pub) => {
      if (activeFilter === "accepted") return isPaperAccepted(pub.status);
      if (activeFilter === "submitted") return pub.status === "Submitted";
      if (activeFilter === "ongoing") return pub.status === "Ongoing";
      if (activeFilter === "bci")
        return pub.tags.includes("BCI") || pub.tags.includes("EEG") || pub.tags.includes("CycleGAN");
      if (activeFilter === "medical-xai")
        return (
          pub.tags.includes("Medical Imaging") ||
          pub.tags.includes("Explainable AI") ||
          pub.tags.includes("Healthcare AI")
        );
      return true;
    });
  }, [activeFilter]);

  const acceptedCount = useMemo(
    () => PUBLICATIONS_DATA.filter((p) => isPaperAccepted(p.status)).length,
    []
  );
  const submittedCount = useMemo(
    () => PUBLICATIONS_DATA.filter((p) => p.status === "Submitted").length,
    []
  );
  const ongoingCount = useMemo(
    () => PUBLICATIONS_DATA.filter((p) => p.status === "Ongoing").length,
    []
  );

  const handleCopyCitation = (pub: Publication) => {
    const citation = `${pub.authors.join(", ")}. "${pub.title}." ${pub.venueFull}, ${pub.year} [${pub.status} - ${pub.length}].`;
    navigator.clipboard.writeText(citation);
    setCopiedCitationId(pub.id);
    setTimeout(() => setCopiedCitationId(null), 2500);
  };

  const handleCopyBibtex = (pub: Publication) => {
    navigator.clipboard.writeText(pub.bibtex);
    setCopiedBibtexId(pub.id);
    setTimeout(() => setCopiedBibtexId(null), 2500);
  };

  const buildCombinedBibtex = (pubs: Publication[]) => {
    const header = `% BibTeX Bibliography — Md. Ahsanur Rahaman\n% Pundra University of Science & Technology (CSE)\n% Entries: ${pubs.length}\n\n`;
    return header + pubs.map((p) => p.bibtex.trim()).join("\n\n") + "\n";
  };

  const handleDownloadAllBibtex = () => {
    const targets = filteredPubs.length > 0 ? filteredPubs : PUBLICATIONS_DATA;
    const content = buildCombinedBibtex(targets);
    const blob = new Blob([content], { type: "application/x-bibtex;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download =
      activeFilter === "all"
        ? "ahsanur_rahaman_publications.bib"
        : `ahsanur_rahaman_${activeFilter}_publications.bib`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setDownloadedBibtex(true);
    setTimeout(() => setDownloadedBibtex(false), 2500);
  };

  const handleCopyAllBibtex = () => {
    const targets = filteredPubs.length > 0 ? filteredPubs : PUBLICATIONS_DATA;
    navigator.clipboard.writeText(buildCombinedBibtex(targets));
    setCopiedAllBibtex(true);
    setTimeout(() => setCopiedAllBibtex(false), 2500);
  };

  const handleInspectPaper = (paperId: string) => {
    setActiveFilter("all");
    setExpandedId(paperId);
    requestAnimationFrame(() => {
      const targetEl = document.getElementById(`pub-${paperId}`);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  };

  const getFooterAccreditation = (pub: Publication) => {
    if (pub.venue === "IEEE CSDE 2026") return "IEEE Xplore · Scopus Indexed";
    if (isPaperAccepted(pub.status)) return "Peer-Reviewed Conference";
    if (pub.status === "Submitted") return "Under Peer Review";
    return "Ongoing Research Track";
  };

  return (
    <section id="publications" className="py-10 sm:py-12 md:py-16 border-t border-slate-800/80 bg-[#06080d]/78">
      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10 xl:px-12">
        {/* Section Header */}
        <div className="mb-6 sm:mb-8">
          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 mb-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 tracking-wide">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>
                  {researchMode ? "01. Primary Scholarly Works · Peer-Reviewed Focus" : "02. Peer-Reviewed Scholarly Contributions"}
                </span>
              </div>
              <ReadingTimeBadge time="4.5 min" wordCount={920} />
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Research & Publications
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed text-justify max-w-[72ch]">
              Spanning EEG-based Brain-Computer Interfaces (CycleGAN & Diffusion reconstruction, leakage-aware motor imagery benchmarks), multi-modal CT/MRI medical imaging (EfficientNet–Transformer), and explainable machine learning for healthcare and climate early warning.
            </p>

            {/* Academic Peer-Review Summary Strip */}
            <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs font-mono">
              <div className="p-3 rounded-xl bg-slate-900/90 border border-emerald-500/35 text-emerald-300 flex items-center gap-2.5">
                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <div className="min-w-0">
                  <div className="font-bold text-xs tabular-nums truncate">{acceptedCount} Accepted Papers</div>
                  <div className="text-[11px] text-slate-400 truncate">IEEE CSDE · RICRF · ICFAR</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/90 border border-amber-500/35 text-amber-300 flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <div className="min-w-0">
                  <div className="font-bold text-xs tabular-nums truncate">{submittedCount} Submitted</div>
                  <div className="text-[11px] text-slate-400 truncate">ICEEICT 2027 (EEG & PD)</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/90 border border-sky-500/35 text-sky-300 flex items-center gap-2.5">
                <FlaskConical className="w-4 h-4 text-sky-400 shrink-0" />
                <div className="min-w-0">
                  <div className="font-bold text-xs tabular-nums truncate">{ongoingCount} Ongoing XAI</div>
                  <div className="text-[11px] text-slate-400 truncate">Diabetes & Climate ML</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/90 border border-indigo-500/35 text-indigo-300 flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-indigo-400 shrink-0" />
                <div className="min-w-0">
                  <div className="font-bold text-xs truncate">Leakage-Free Splits</div>
                  <div className="text-[11px] text-slate-400 truncate">Patient & Temporal CV</div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Filters + Bulk BibTeX Export Toolbar */}
          <div className="mt-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 lg:pb-0 text-xs font-mono">
              <span className="text-slate-400 text-[11px] flex items-center gap-1 mr-1 shrink-0">
                <Filter className="w-3.5 h-3.5 text-cyan-400" />
                <span>Filter:</span>
              </span>
              <button
                onClick={() => setActiveFilter("all")}
                className={`px-3 py-2 min-h-[40px] rounded-lg border transition-colors text-xs cursor-pointer whitespace-nowrap shrink-0 ${
                  activeFilter === "all"
                    ? "bg-cyan-500/20 border-cyan-400 text-cyan-200 font-bold"
                    : "bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
                }`}
              >
                All Works ({PUBLICATIONS_DATA.length})
              </button>
              <button
                onClick={() => setActiveFilter("accepted")}
                className={`px-3 py-2 min-h-[40px] rounded-lg border transition-colors text-xs cursor-pointer whitespace-nowrap shrink-0 ${
                  activeFilter === "accepted"
                    ? "bg-emerald-500/20 border-emerald-400 text-emerald-200 font-bold"
                    : "bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
                }`}
              >
                Accepted ({acceptedCount})
              </button>
              <button
                onClick={() => setActiveFilter("submitted")}
                className={`px-3 py-2 min-h-[40px] rounded-lg border transition-colors text-xs cursor-pointer whitespace-nowrap shrink-0 ${
                  activeFilter === "submitted"
                    ? "bg-amber-500/20 border-amber-400 text-amber-200 font-bold"
                    : "bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
                }`}
              >
                Submitted ({submittedCount})
              </button>
              <button
                onClick={() => setActiveFilter("ongoing")}
                className={`px-3 py-2 min-h-[40px] rounded-lg border transition-colors text-xs cursor-pointer whitespace-nowrap shrink-0 ${
                  activeFilter === "ongoing"
                    ? "bg-sky-500/20 border-sky-400 text-sky-200 font-bold"
                    : "bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
                }`}
              >
                Ongoing ({ongoingCount})
              </button>
              <button
                onClick={() => setActiveFilter("bci")}
                className={`px-3 py-2 min-h-[40px] rounded-lg border transition-colors text-xs cursor-pointer whitespace-nowrap shrink-0 ${
                  activeFilter === "bci"
                    ? "bg-indigo-500/20 border-indigo-400 text-indigo-200 font-bold"
                    : "bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
                }`}
              >
                BCI & EEG
              </button>
              <button
                onClick={() => setActiveFilter("medical-xai")}
                className={`px-3 py-2 min-h-[40px] rounded-lg border transition-colors text-xs cursor-pointer whitespace-nowrap shrink-0 ${
                  activeFilter === "medical-xai"
                    ? "bg-purple-500/20 border-purple-400 text-purple-200 font-bold"
                    : "bg-slate-900/80 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700"
                }`}
              >
                Medical & XAI
              </button>
            </div>

            {/* Bulk BibTeX Export Controls for Academic Reviewers */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleDownloadAllBibtex}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-mono font-semibold bg-cyan-500/15 border border-cyan-500/45 text-cyan-200 hover:bg-cyan-500/25 hover:text-white transition-colors cursor-pointer whitespace-nowrap flex-1 sm:flex-none"
                title={`Download ${filteredPubs.length} publication entries as a .bib file`}
              >
                {downloadedBibtex ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="text-emerald-300">Downloaded .bib</span>
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span>Export BibTeX ({filteredPubs.length})</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleCopyAllBibtex}
                className="inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg text-xs font-mono font-medium bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition-colors cursor-pointer whitespace-nowrap flex-1 sm:flex-none"
                title={`Copy all ${filteredPubs.length} BibTeX entries to clipboard`}
              >
                {copiedAllBibtex ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span className="text-emerald-300">All Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>Copy All</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Recharts Empirical Analytics & AUROC Comparison */}
        <ResearchMetricsChart
          onSelectPaper={handleInspectPaper}
          activePaperId={expandedId}
        />

        {/* Publications List with Colorful Illuminated Cards */}
        <div className="space-y-3.5 sm:space-y-5">
          {filteredPubs.map((pub, index) => {
            const isExpanded = expandedId === pub.id;
            const isAccepted = isPaperAccepted(pub.status);
            const isOngoing = pub.status === "Ongoing";

            const cardThemes = [
              {
                card: "border-cyan-500/40 bg-gradient-to-br from-slate-900/95 via-cyan-950/20 to-slate-900/90 shadow-[0_0_24px_rgba(6,182,212,0.1)]",
                hoverRing: "border-cyan-400/80 shadow-[0_16px_40px_-10px_rgba(6,182,212,0.32),0_0_22px_rgba(34,211,238,0.16)]",
                glow: "bg-[radial-gradient(700px_circle_at_50%_0%,rgba(34,211,238,0.11),transparent_65%)]"
              },
              {
                card: "border-emerald-500/40 bg-gradient-to-br from-slate-900/95 via-emerald-950/20 to-slate-900/90 shadow-[0_0_22px_rgba(16,185,129,0.1)]",
                hoverRing: "border-emerald-400/80 shadow-[0_16px_40px_-10px_rgba(16,185,129,0.3),0_0_22px_rgba(52,211,153,0.15)]",
                glow: "bg-[radial-gradient(700px_circle_at_50%_0%,rgba(52,211,153,0.11),transparent_65%)]"
              },
              {
                card: "border-indigo-500/40 bg-gradient-to-br from-slate-900/95 via-indigo-950/20 to-slate-900/90 shadow-[0_0_22px_rgba(99,102,241,0.1)]",
                hoverRing: "border-indigo-400/80 shadow-[0_16px_40px_-10px_rgba(99,102,241,0.3),0_0_22px_rgba(129,140,248,0.16)]",
                glow: "bg-[radial-gradient(700px_circle_at_50%_0%,rgba(129,140,248,0.11),transparent_65%)]"
              },
              {
                card: "border-purple-500/40 bg-gradient-to-br from-slate-900/95 via-purple-950/20 to-slate-900/90 shadow-[0_0_22px_rgba(168,85,247,0.1)]",
                hoverRing: "border-purple-400/80 shadow-[0_16px_40px_-10px_rgba(168,85,247,0.3),0_0_22px_rgba(192,132,252,0.16)]",
                glow: "bg-[radial-gradient(700px_circle_at_50%_0%,rgba(192,132,252,0.11),transparent_65%)]"
              }
            ];
            const cardTheme = cardThemes[index % cardThemes.length];

            return (
              <article
                id={`pub-${pub.id}`}
                key={pub.id}
                className={`group relative rounded-2xl border interactive-card scroll-mt-24 transform-gpu transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.006] hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:hover:scale-100 motion-reduce:hover:translate-y-0 ${cardTheme.card}`}
              >
                {/* Zero-Repaint GPU-Composited Outer Glow & Highlight Border */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute -inset-[1px] rounded-2xl border opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${cardTheme.hoverRing}`}
                />

                {/* Inner Clipped Surface */}
                <div className="relative overflow-hidden rounded-2xl">
                  {/* GPU-Composited Ambient Top Sheen */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${cardTheme.glow}`}
                  />

                  {/* Main Card Content */}
                  <div className="relative z-10 p-3.5 sm:p-6 lg:p-7 space-y-3 sm:space-y-3.5">
                  {/* Top Metadata Strip */}
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 font-mono">
                      {/* Status Badge */}
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[11px] sm:text-xs font-bold uppercase tracking-wider ${
                          isAccepted
                            ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/60 shadow-[0_0_12px_rgba(16,185,129,0.3)]"
                            : isOngoing
                            ? "bg-sky-500/20 text-sky-300 border border-sky-500/60 shadow-[0_0_12px_rgba(14,165,233,0.25)]"
                            : "bg-amber-500/20 text-amber-300 border border-amber-500/60 shadow-[0_0_12px_rgba(245,158,11,0.3)]"
                        }`}
                      >
                        {isAccepted ? (
                          <CheckCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        ) : isOngoing ? (
                          <FlaskConical className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        ) : (
                          <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        )}
                        <span>{pub.status}</span>
                      </span>

                      <span className="font-bold text-white px-2 py-0.5 rounded-md bg-slate-800/90 border border-slate-700 text-[11px] sm:text-xs">
                        {pub.venue}
                      </span>

                      {pub.isExtended && (
                        <span className="font-bold text-cyan-300 px-2 py-0.5 rounded-md bg-cyan-950/80 border border-cyan-500/70 text-[11px] sm:text-xs">
                          [Extended]
                        </span>
                      )}

                      {pub.authors[0]?.toLowerCase().includes("ahsanur") && (
                        <span className="font-bold text-emerald-300 px-2 py-0.5 rounded-md bg-emerald-950/80 border border-emerald-500/60 text-[11px] sm:text-xs">
                          First Author
                        </span>
                      )}

                      <span className="text-slate-400 text-[11px] sm:text-xs">{pub.year}</span>
                      <span className="text-slate-500 text-[11px] sm:text-xs">({pub.length})</span>
                    </div>

                    <div className="text-slate-500 font-mono text-[11px] sm:text-xs">
                      Paper 0{index + 1}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-base sm:text-xl lg:text-2xl font-extrabold text-white tracking-tight leading-snug">
                    "{pub.title}."
                  </h3>

                  {/* Venue Full Name + Note */}
                  <div className="space-y-1">
                    <div className="text-xs sm:text-sm font-mono text-cyan-300/90 font-medium">
                      {pub.venueFull}
                    </div>
                    {pub.note && (
                      <div className="text-[11px] font-mono text-emerald-300/90 bg-emerald-950/50 border border-emerald-500/40 px-2.5 py-1 rounded-md inline-block">
                        {pub.note}
                      </div>
                    )}
                  </div>

                  {/* Authors row */}
                  <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs sm:text-sm text-slate-300">
                    <span className="text-slate-400 font-mono text-xs font-semibold">Authors:</span>
                    {pub.authors.map((author, aIdx) => {
                      const isMe = author.toLowerCase().includes("ahsanur");
                      return (
                        <span key={author} className="inline-flex items-center">
                          <span
                            className={
                              isMe
                                ? "font-bold text-cyan-300 underline decoration-cyan-400 decoration-2 underline-offset-2"
                                : "text-slate-200"
                            }
                          >
                            {author}
                          </span>
                          {aIdx < pub.authors.length - 1 && <span className="text-slate-500 ml-1">·</span>}
                        </span>
                      );
                    })}
                  </div>

                  {/* One-Liner Research Summary */}
                  <p className="text-xs sm:text-sm text-slate-200 leading-relaxed text-justify bg-slate-950/70 p-3.5 sm:p-4 rounded-xl border border-slate-800">
                    {pub.summary}
                  </p>

                  {/* Key Empirical Metrics Strip */}
                  {pub.metrics && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-0.5">
                      {pub.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="p-2.5 sm:p-3 rounded-xl bg-slate-950/90 border border-slate-800/90 hover:border-slate-700 transition-colors space-y-0.5 shadow-sm"
                        >
                          <div className="text-[10px] sm:text-[11px] font-mono text-slate-400 truncate">
                            {metric.label}
                          </div>
                          <div className={`text-xs sm:text-sm font-mono font-extrabold tabular-nums ${metric.color}`}>
                            {metric.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Keywords & Tags */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 pt-1 text-xs font-mono text-slate-400">
                    <span className="text-slate-500 flex items-center gap-1 text-[11px]">
                      <Tag className="w-3 h-3 text-slate-400" />
                      <span>Index Terms:</span>
                    </span>
                    {pub.keywords.map((kw, kIdx) => (
                      <span key={kw} className="inline-flex items-center gap-2 text-[11px] text-cyan-300/90">
                        <span>{kw}</span>
                        {kIdx < pub.keywords.length - 1 && (
                          <span aria-hidden="true" className="text-slate-700">·</span>
                        )}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons Row - responsive on mobile with 44px touch targets */}
                  <div className="pt-3 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <div className="grid grid-cols-1 sm:flex items-center gap-2">
                      <button
                        onClick={() => setExpandedId(isExpanded ? null : pub.id)}
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 min-h-[42px] rounded-xl text-xs font-semibold text-slate-100 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-cyan-500/60 transition-colors shadow-sm w-full sm:w-auto cursor-pointer whitespace-nowrap"
                        aria-expanded={isExpanded}
                      >
                        <BookOpen className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span className="truncate">{isExpanded ? "Hide Details" : "Read Full Abstract & Contributions"}</span>
                        {isExpanded ? <ChevronUp className="w-3.5 h-3.5 shrink-0" /> : <ChevronDown className="w-3.5 h-3.5 shrink-0" />}
                      </button>

                      <button
                        onClick={() => handleCopyCitation(pub)}
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 min-h-[42px] rounded-xl text-xs font-medium text-slate-300 hover:text-white bg-slate-900 border border-slate-800 hover:border-slate-700 transition-colors w-full sm:w-auto cursor-pointer whitespace-nowrap"
                      >
                        {copiedCitationId === pub.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span className="text-emerald-300">Citation Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-slate-400" />
                            <span>Copy Citation</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="text-[11px] sm:text-xs font-mono text-slate-400 text-left sm:text-right">
                      {getFooterAccreditation(pub)}
                    </div>
                  </div>
                </div>

                {/* Smooth CSS-Grid Collapsible Abstract & Deep Dive */}
                <div
                  className={`relative z-10 grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                    isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 pointer-events-none"
                  }`}
                  aria-hidden={!isExpanded}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-slate-800 bg-[#070b16] p-3.5 sm:p-6 lg:p-7 space-y-3.5 sm:space-y-4">
                      {/* Official Abstract */}
                      <div>
                        <h4 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-widest mb-1.5 flex items-center gap-2">
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>Research Abstract</span>
                        </h4>
                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed text-justify bg-slate-950/80 p-3.5 sm:p-4 rounded-xl border border-slate-800">
                          {pub.abstract}
                        </p>
                      </div>

                      {/* Key Contributions & Highlights */}
                      <div className="space-y-2">
                        <h4 className="text-xs font-mono font-bold text-sky-400 uppercase tracking-widest flex items-center gap-2">
                          <Award className="w-3.5 h-3.5" />
                          <span>Key Contributions</span>
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                          {pub.keyContributions.map((contrib, cIdx) => (
                            <div
                              key={cIdx}
                              className="p-2.5 sm:p-3 rounded-xl bg-slate-950/90 border border-slate-800/90 space-y-1"
                            >
                              <div className="text-[11px] sm:text-xs font-mono font-bold text-cyan-400">
                                Contribution 0{cIdx + 1}
                              </div>
                              <p className="text-xs text-slate-300 leading-relaxed text-justify">
                                {contrib}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* BibTeX Reference */}
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="text-xs font-mono font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-1.5">
                            <FileCode className="w-3.5 h-3.5" />
                            <span>BibTeX Reference</span>
                          </h4>
                          <button
                            onClick={() => handleCopyBibtex(pub)}
                            tabIndex={isExpanded ? 0 : -1}
                            className="text-xs font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1 cursor-pointer"
                          >
                            <Copy className="w-3 h-3" />
                            <span>{copiedBibtexId === pub.id ? "Copied" : "Copy"}</span>
                          </button>
                        </div>

                        <pre className="p-2.5 sm:p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-[11px] sm:text-xs font-mono text-slate-300 overflow-x-auto leading-relaxed">
                          {pub.bibtex}
                        </pre>
                      </div>
                    </div>
                  </div>
                </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
