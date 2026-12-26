import { useMemo, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  Cell,
  LabelList
} from "recharts";
import { BarChart3, Activity, Layers, ArrowUpRight } from "lucide-react";
import { PUBLICATIONS_DATA, Publication } from "../data/publications";

interface ResearchMetricsChartProps {
  onSelectPaper?: (paperId: string) => void;
  activePaperId?: string | null;
}

type ChartTab = "auroc" | "impact" | "protocol";
type AurocScope = "pd-eeg" | "all-models";

interface AurocEntry {
  id: string;
  model: string;
  shortLabel: string;
  auroc: number;
  family: "Transformer" | "Diffusion" | "MAE Baseline" | "EfficientNet–Transformer";
  color: string;
  task: string;
  venue: string;
  paperId: string;
  detail: string;
}

const PD_EEG_AUROC_DATA: AurocEntry[] = [
  {
    id: "tf-raw-recon",
    model: "Transformer (Raw + Recon)",
    shortLabel: "Transformer\n(Raw+Recon)",
    auroc: 0.751,
    family: "Transformer",
    color: "#22d3ee",
    task: "Parkinson's EEG · ds008768 (3-Fold Subject CV)",
    venue: "ICEEICT 2027",
    paperId: "iceeict-2027-diffusion-parkinsons",
    detail: "69.2% Accuracy · 0.729 F1 · Highest PD EEG discrimination"
  },
  {
    id: "mae-upper",
    model: "MAE (Best Classifier)",
    shortLabel: "MAE\n(Upper)",
    auroc: 0.725,
    family: "MAE Baseline",
    color: "#818cf8",
    task: "Parkinson's EEG · ds008768 (3-Fold Subject CV)",
    venue: "ICEEICT 2027",
    paperId: "iceeict-2027-diffusion-parkinsons",
    detail: "Self-supervised masked autoencoder upper range (0.695–0.725)"
  },
  {
    id: "tf-recon-only",
    model: "Transformer (Recon Only)",
    shortLabel: "Transformer\n(Recon)",
    auroc: 0.705,
    family: "Transformer",
    color: "#06b6d4",
    task: "Parkinson's EEG · ds008768 (3-Fold Subject CV)",
    venue: "ICEEICT 2027",
    paperId: "iceeict-2027-diffusion-parkinsons",
    detail: "Reconstructed features alone under identical pathway protocol"
  },
  {
    id: "diff-raw",
    model: "Diffusion (Raw Baseline)",
    shortLabel: "Diffusion\n(Raw Base)",
    auroc: 0.699,
    family: "Diffusion",
    color: "#fbbf24",
    task: "Parkinson's EEG · ds008768 (3-Fold Subject CV)",
    venue: "ICEEICT 2027",
    paperId: "iceeict-2027-diffusion-parkinsons",
    detail: "Raw EEG baseline before conditional diffusion reconstruction"
  },
  {
    id: "mae-lower",
    model: "MAE (Lower Classifier)",
    shortLabel: "MAE\n(Lower)",
    auroc: 0.695,
    family: "MAE Baseline",
    color: "#6366f1",
    task: "Parkinson's EEG · ds008768 (3-Fold Subject CV)",
    venue: "ICEEICT 2027",
    paperId: "iceeict-2027-diffusion-parkinsons",
    detail: "Self-supervised masked autoencoder lower range (0.695–0.725)"
  },
  {
    id: "diff-recon",
    model: "Diffusion (Reconstructed)",
    shortLabel: "Diffusion\n(Recon)",
    auroc: 0.633,
    family: "Diffusion",
    color: "#f59e0b",
    task: "Parkinson's EEG · ds008768 (3-Fold Subject CV)",
    venue: "ICEEICT 2027",
    paperId: "iceeict-2027-diffusion-parkinsons",
    detail: "Conditional diffusion alone lags raw baseline (-0.066 AUROC)"
  }
];

const CT_TRANSFORMER_AUROC_DATA: AurocEntry[] = [
  {
    id: "eff-tf-ct-w2",
    model: "EfficientNet–Transformer (CT w=2.0)",
    shortLabel: "EffNet–TF\n(CT w=2.0)",
    auroc: 0.854,
    family: "EfficientNet–Transformer",
    color: "#34d399",
    task: "Patient-Level CT Hemorrhage (45 Folders, 5-Fold Group CV)",
    venue: "ICFAR 2026",
    paperId: "icfar-2026-ct-mri",
    detail: "66.7% Sensitivity (12/18) · 96.3% Specificity · Positive weighting 2.0"
  },
  {
    id: "eff-tf-ct-base",
    model: "EfficientNet–Transformer (CT Base)",
    shortLabel: "EffNet–TF\n(CT Base)",
    auroc: 0.84,
    family: "EfficientNet–Transformer",
    color: "#10b981",
    task: "Patient-Level CT Hemorrhage (45 Folders, 5-Fold Group CV)",
    venue: "ICFAR 2026",
    paperId: "icfar-2026-ct-mri",
    detail: "44.4% Sensitivity (8/18) · 100% Specificity · Seed-42 baseline"
  }
];

interface ImpactEntry {
  id: string;
  label: string;
  venue: string;
  primaryScore: number;
  primaryMetricName: string;
  secondaryScore: number;
  secondaryMetricName: string;
  status: Publication["status"];
  cohort: string;
  paperId: string;
  color: string;
}

const IMPACT_BENCHMARK_DATA: ImpactEntry[] = [
  {
    id: "icfar-mri",
    label: "ICFAR '26 · MRI",
    venue: "ICFAR 2026 (Accepted)",
    primaryScore: 91.3,
    primaryMetricName: "MRI Image-Group Accuracy (%)",
    secondaryScore: 85.4,
    secondaryMetricName: "CT Hemorrhage AUC (×100)",
    status: "Accepted",
    cohort: "1,443 MRI Groups · 45 CT Patient Folders",
    paperId: "icfar-2026-ct-mri",
    color: "#34d399"
  },
  {
    id: "csde-cyclegan",
    label: "IEEE CSDE '26",
    venue: "IEEE CSDE 2026 (Accepted & Presented)",
    primaryScore: 89.01,
    primaryMetricName: "Healthy-Domain Similarity SH (%)",
    secondaryScore: 70.95,
    secondaryMetricName: "Composite Validation Score V (%)",
    status: "Accepted & Presented",
    cohort: "180 Held-Out Stroke/ICH Trial Pairs · 5-Fold CV",
    paperId: "ieee-csde-2026-cyclegan",
    color: "#22d3ee"
  },
  {
    id: "iceeict-pd",
    label: "ICEEICT '27 · PD",
    venue: "ICEEICT 2027 (Submitted)",
    primaryScore: 75.1,
    primaryMetricName: "Transformer AUROC (×100)",
    secondaryScore: 69.2,
    secondaryMetricName: "Classification Accuracy (%)",
    status: "Submitted",
    cohort: "282 Recordings (175 PD, 107 Ctrl) · ds008768",
    paperId: "iceeict-2027-diffusion-parkinsons",
    color: "#818cf8"
  },
  {
    id: "iceeict-mi",
    label: "ICEEICT '27 · MI",
    venue: "ICEEICT 2027 (Submitted)",
    primaryScore: 67.7,
    primaryMetricName: "CSP+LDA Random Split Acc (%)",
    secondaryScore: 45.1,
    secondaryMetricName: "EEGNet Cross-Subject LOSO (%)",
    status: "Submitted",
    cohort: "BCI Competition IV 2a · 9 Subjects, 4 Classes",
    paperId: "iceeict-2027-leakage-aware-mi",
    color: "#f59e0b"
  }
];

interface ProtocolEntry {
  protocol: string;
  cspLda: number;
  eegNet: number;
  note: string;
}

const MI_PROTOCOL_DATA: ProtocolEntry[] = [
  {
    protocol: "Random Split",
    cspLda: 67.7,
    eegNet: 66.9,
    note: "Within-subject random trial partition (Holm p ≥ 0.293 between models)"
  },
  {
    protocol: "Session-Held-Out",
    cspLda: 61.0,
    eegNet: 58.2,
    note: "Cross-session split; all spatial filters fitted on training data only"
  },
  {
    protocol: "LOSO (Cross-Subject)",
    cspLda: 38.5,
    eegNet: 45.1,
    note: "9/9 subjects lower vs within-subject (Holm p = 0.047); EEGNet margin +7.4 pp vs random (p = 0.023)"
  }
];

interface CustomTooltipPayloadItem<T> {
  name?: string;
  value?: number;
  color?: string;
  payload: T;
}

function AurocTooltip({
  active,
  payload
}: {
  active?: boolean;
  payload?: CustomTooltipPayloadItem<AurocEntry>[];
}) {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;
  return (
    <div className="max-w-xs rounded-lg border border-slate-700 bg-slate-950/95 px-3.5 py-2.5 shadow-xl">
      <div className="text-xs font-semibold text-white">{item.model}</div>
      <div className="mt-0.5 text-[11px] text-slate-400">
        {item.venue} · {item.family}
      </div>
      <div className="mt-2 flex items-baseline gap-2 border-t border-slate-800 pt-2">
        <span className="font-mono text-lg font-bold tabular-nums text-cyan-300">
          {item.auroc.toFixed(3)}
        </span>
        <span className="font-mono text-[11px] text-slate-400">Mean AUROC</span>
      </div>
      <div className="mt-1 text-[11px] leading-snug text-slate-300">{item.detail}</div>
      <div className="mt-1 text-[10px] font-mono text-slate-500">{item.task}</div>
    </div>
  );
}

function ImpactTooltip({
  active,
  payload
}: {
  active?: boolean;
  payload?: CustomTooltipPayloadItem<ImpactEntry>[];
}) {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;
  return (
    <div className="max-w-xs rounded-lg border border-slate-700 bg-slate-950/95 px-3.5 py-2.5 shadow-xl">
      <div className="text-xs font-semibold text-white">{item.venue}</div>
      <div className="mt-0.5 text-[11px] text-slate-400">{item.cohort}</div>
      <div className="mt-2 space-y-1 border-t border-slate-800 pt-2 font-mono text-xs tabular-nums">
        <div className="flex items-center justify-between gap-4">
          <span className="text-slate-300">{item.primaryMetricName}</span>
          <span className="font-bold text-cyan-300">{item.primaryScore.toFixed(2).replace(/\.00$/, ".0")}</span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-slate-400">{item.secondaryMetricName}</span>
          <span className="font-semibold text-indigo-300">
            {item.secondaryScore.toFixed(2).replace(/\.00$/, ".0")}
          </span>
        </div>
      </div>
      <div className="mt-1.5 text-[10px] text-cyan-400">Click bar to inspect paper details below</div>
    </div>
  );
}

function ProtocolTooltip({
  active,
  payload
}: {
  active?: boolean;
  payload?: CustomTooltipPayloadItem<ProtocolEntry>[];
}) {
  if (!active || !payload?.length) return null;
  const item = payload[0].payload;
  const diff = +(item.eegNet - item.cspLda).toFixed(1);
  return (
    <div className="max-w-xs rounded-lg border border-slate-700 bg-slate-950/95 px-3.5 py-2.5 shadow-xl">
      <div className="text-xs font-semibold text-white">{item.protocol}</div>
      <div className="mt-2 space-y-1 border-t border-slate-800 pt-2 font-mono text-xs tabular-nums">
        <div className="flex items-center justify-between gap-4">
          <span className="text-cyan-300">CSP+LDA Mean Acc</span>
          <span className="font-bold text-white">{item.cspLda.toFixed(1)}%</span>
        </div>
        <div className="flex items-center justify-between gap-4">
          <span className="text-indigo-300">EEGNet Mean Acc</span>
          <span className="font-bold text-white">{item.eegNet.toFixed(1)}%</span>
        </div>
        <div className="flex items-center justify-between gap-4 border-t border-slate-800/80 pt-1 text-[11px]">
          <span className="text-slate-400">EEGNet − CSP+LDA</span>
          <span className={diff >= 0 ? "text-emerald-400 font-semibold" : "text-amber-300 font-semibold"}>
            {diff >= 0 ? `+${diff.toFixed(1)} pp` : `${diff.toFixed(1)} pp`}
          </span>
        </div>
      </div>
      <div className="mt-1.5 text-[11px] leading-snug text-slate-300">{item.note}</div>
    </div>
  );
}

export function ResearchMetricsChart({ onSelectPaper, activePaperId }: ResearchMetricsChartProps) {
  const [activeTab, setActiveTab] = useState<ChartTab>("auroc");
  const [aurocScope, setAurocScope] = useState<AurocScope>("pd-eeg");

  const aurocChartData = useMemo(() => {
    if (aurocScope === "all-models") {
      return [...CT_TRANSFORMER_AUROC_DATA, ...PD_EEG_AUROC_DATA];
    }
    return PD_EEG_AUROC_DATA;
  }, [aurocScope]);

  const portfolioStats = useMemo(() => {
    const accepted = PUBLICATIONS_DATA.filter(
      (p) => p.status === "Accepted" || p.status === "Accepted & Presented"
    ).length;
    const submitted = PUBLICATIONS_DATA.filter((p) => p.status === "Submitted").length;
    const ongoing = PUBLICATIONS_DATA.filter((p) => p.status === "Ongoing").length;
    const firstAuthor = PUBLICATIONS_DATA.filter((p) =>
      p.authors[0]?.toLowerCase().includes("ahsanur")
    ).length;
    return {
      total: PUBLICATIONS_DATA.length,
      accepted,
      submitted,
      ongoing,
      firstAuthor
    };
  }, []);

  const handleInspectPaper = (paperId: string) => {
    if (onSelectPaper) {
      onSelectPaper(paperId);
    }
  };

  return (
    <div className="mb-6 rounded-2xl border border-slate-800/90 bg-[#090d18] p-4 sm:p-5 lg:p-6">
      {/* Header & View Switcher */}
      <div className="flex flex-col gap-3.5 lg:flex-row lg:items-end lg:justify-between border-b border-slate-800/80 pb-4">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-mono text-slate-400">
            <span className="text-cyan-400 font-medium">Empirical Research Analytics</span>
            <span aria-hidden="true">·</span>
            <span>{portfolioStats.total} Works</span>
            <span aria-hidden="true">·</span>
            <span>Leakage-Aware Protocols</span>
          </div>
          <h3 className="text-base sm:text-lg font-bold tracking-tight text-white">
            {activeTab === "auroc" && "AUROC Comparison: Transformer vs. Diffusion & Self-Supervised Baselines"}
            {activeTab === "impact" && "Publication Impact & Cross-Benchmark Performance"}
            {activeTab === "protocol" && "Evaluation Protocol Sensitivity in Motor-Imagery EEG (BCI IV 2a)"}
          </h3>
        </div>

        {/* Segmented Control Tabs */}
        <div
          role="tablist"
          aria-label="Research analytics chart view"
          className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 rounded-xl border border-slate-800 bg-slate-950/90 p-1 self-start lg:self-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "auroc"}
            onClick={() => setActiveTab("auroc")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeTab === "auroc"
                ? "bg-cyan-500/20 text-cyan-200 border border-cyan-500/40"
                : "text-slate-400 hover:text-slate-200 border border-transparent"
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>AUROC Comparison</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "impact"}
            onClick={() => setActiveTab("impact")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeTab === "impact"
                ? "bg-cyan-500/20 text-cyan-200 border border-cyan-500/40"
                : "text-slate-400 hover:text-slate-200 border border-transparent"
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Publication Impact</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "protocol"}
            onClick={() => setActiveTab("protocol")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeTab === "protocol"
                ? "bg-cyan-500/20 text-cyan-200 border border-cyan-500/40"
                : "text-slate-400 hover:text-slate-200 border border-transparent"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>MI Protocol Drop</span>
          </button>
        </div>
      </div>

      {/* Tab 1: AUROC Comparison */}
      {activeTab === "auroc" && (
        <div key="tab-auroc" className="mt-4 space-y-4 animate-fadeIn">
          {/* Quantitative Readout Strip + Cohort Scope Toggle */}
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-5 gap-y-2.5 flex-1">
              <div>
                <div className="text-[11px] text-slate-400">PD EEG Peak (Transformer)</div>
                <div className="mt-0.5 flex items-baseline gap-1.5">
                  <span className="font-mono text-lg sm:text-xl font-bold tabular-nums text-cyan-300">
                    0.751
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">AUROC</span>
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-400">Diffusion Recon vs. Raw</div>
                <div className="mt-0.5 flex items-baseline gap-1.5">
                  <span className="font-mono text-lg sm:text-xl font-bold tabular-nums text-amber-300">
                    0.633
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">vs 0.699</span>
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-400">Transformer Gain vs. Diff.</div>
                <div className="mt-0.5 flex items-baseline gap-1.5">
                  <span className="font-mono text-lg sm:text-xl font-bold tabular-nums text-emerald-400">
                    +0.118
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">AUROC</span>
                </div>
              </div>
              <div>
                <div className="text-[11px] text-slate-400">CT Hemorrhage (EffNet–TF)</div>
                <div className="mt-0.5 flex items-baseline gap-1.5">
                  <span className="font-mono text-lg sm:text-xl font-bold tabular-nums text-emerald-300">
                    0.854
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">w=2.0 AUC</span>
                </div>
              </div>
            </div>

            <div className="inline-flex items-center gap-1 rounded-lg border border-slate-800 bg-slate-950 p-1 self-start md:self-auto shrink-0">
              <button
                type="button"
                onClick={() => setAurocScope("pd-eeg")}
                className={`rounded-md px-2.5 py-1 text-[11px] font-mono whitespace-nowrap transition-colors cursor-pointer ${
                  aurocScope === "pd-eeg"
                    ? "bg-slate-800 text-white font-semibold"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                PD EEG Only (ds008768)
              </button>
              <button
                type="button"
                onClick={() => setAurocScope("all-models")}
                className={`rounded-md px-2.5 py-1 text-[11px] font-mono whitespace-nowrap transition-colors cursor-pointer ${
                  aurocScope === "all-models"
                    ? "bg-slate-800 text-white font-semibold"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                + CT EffNet–TF
              </button>
            </div>
          </div>

          {/* Chart Stage */}
          <div className="h-[290px] sm:h-[310px] w-full min-w-0 pt-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={aurocChartData}
                margin={{ top: 22, right: 16, left: -8, bottom: 14 }}
                barCategoryGap="22%"
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis
                  dataKey="model"
                  tick={{ fill: "#94a3b8", fontSize: 11, fontFamily: "ui-monospace, SFMono-Regular, monospace" }}
                  tickLine={false}
                  axisLine={{ stroke: "#334155" }}
                  interval={0}
                  angle={-12}
                  textAnchor="end"
                  height={56}
                  tickFormatter={(val: string) =>
                    val
                      .replace("EfficientNet–Transformer", "EffNet–TF")
                      .replace(" (Best Classifier)", " (Upper)")
                      .replace(" (Lower Classifier)", " (Lower)")
                      .replace(" (Reconstructed)", " (Recon)")
                      .replace(" (Raw Baseline)", " (Raw)")
                  }
                />
                <YAxis
                  domain={[0.45, aurocScope === "all-models" ? 0.95 : 0.82]}
                  ticks={
                    aurocScope === "all-models"
                      ? [0.5, 0.6, 0.7, 0.8, 0.9]
                      : [0.5, 0.58, 0.66, 0.74, 0.82]
                  }
                  tick={{ fill: "#94a3b8", fontSize: 11, fontFamily: "ui-monospace, SFMono-Regular, monospace" }}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v: number) => v.toFixed(2)}
                />
                <Tooltip
                  content={<AurocTooltip />}
                  cursor={{ fill: "rgba(30, 41, 59, 0.45)" }}
                />
                <ReferenceLine
                  y={0.5}
                  stroke="#64748b"
                  strokeDasharray="4 4"
                  label={{
                    value: "Chance 0.50",
                    position: "insideTopRight",
                    fill: "#94a3b8",
                    fontSize: 10,
                    fontFamily: "ui-monospace, SFMono-Regular, monospace"
                  }}
                />
                <ReferenceLine
                  y={0.751}
                  stroke="#22d3ee"
                  strokeOpacity={0.45}
                  strokeDasharray="3 3"
                />
                <Bar
                  dataKey="auroc"
                  radius={[5, 5, 0, 0]}
                  maxBarSize={48}
                  isAnimationActive={true}
                  animationDuration={550}
                  animationEasing="ease-out"
                  onClick={(barData) => {
                    const entry = barData?.payload as AurocEntry | undefined;
                    if (entry?.paperId) handleInspectPaper(entry.paperId);
                  }}
                  className="cursor-pointer"
                >
                  {aurocChartData.map((entry) => (
                    <Cell
                      key={entry.id}
                      fill={entry.color}
                      fillOpacity={activePaperId && activePaperId !== entry.paperId ? 0.7 : 0.92}
                    />
                  ))}
                  <LabelList
                    dataKey="auroc"
                    position="top"
                    formatter={(value: unknown) =>
                      typeof value === "number" ? value.toFixed(3) : String(value ?? "")
                    }
                    style={{
                      fill: "#e2e8f0",
                      fontSize: 11,
                      fontWeight: 600,
                      fontFamily: "ui-monospace, SFMono-Regular, monospace"
                    }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Clean Unboxed Legend & Scientific Footnote */}
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-t border-slate-800/70 pt-3 text-[11px] text-slate-400">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-cyan-400 inline-block" />
                <span>Transformer (PD EEG)</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-amber-400 inline-block" />
                <span>Conditional Diffusion</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-indigo-400 inline-block" />
                <span>MAE Self-Supervised</span>
              </span>
              {aurocScope === "all-models" && (
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-emerald-400 inline-block" />
                  <span>EfficientNet–Transformer (CT)</span>
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => handleInspectPaper("iceeict-2027-diffusion-parkinsons")}
              className="inline-flex items-center gap-1 text-cyan-400 hover:text-cyan-300 font-mono whitespace-nowrap self-start sm:self-auto cursor-pointer"
            >
              <span>Inspect PD EEG Paper</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Tab 2: Publication Impact & Portfolio Metrics */}
      {activeTab === "impact" && (
        <div key="tab-impact" className="mt-4 space-y-4 animate-fadeIn">
          {/* Portfolio Output Summary Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-5 gap-y-2.5">
            <div>
              <div className="text-[11px] text-slate-400">Accepted Peer-Reviewed</div>
              <div className="mt-0.5 flex items-baseline gap-1.5">
                <span className="font-mono text-lg sm:text-xl font-bold tabular-nums text-emerald-400">
                  {portfolioStats.accepted}
                </span>
                <span className="font-mono text-[11px] text-slate-400">IEEE · RICRF · ICFAR</span>
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">Under Review</div>
              <div className="mt-0.5 flex items-baseline gap-1.5">
                <span className="font-mono text-lg sm:text-xl font-bold tabular-nums text-amber-300">
                  {portfolioStats.submitted}
                </span>
                <span className="font-mono text-[11px] text-slate-400">ICEEICT 2027</span>
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">Ongoing XAI Manuscripts</div>
              <div className="mt-0.5 flex items-baseline gap-1.5">
                <span className="font-mono text-lg sm:text-xl font-bold tabular-nums text-sky-300">
                  {portfolioStats.ongoing}
                </span>
                <span className="font-mono text-[11px] text-slate-400">{portfolioStats.firstAuthor} First Author</span>
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">Highest Empirical Score</div>
              <div className="mt-0.5 flex items-baseline gap-1.5">
                <span className="font-mono text-lg sm:text-xl font-bold tabular-nums text-cyan-300">
                  91.3%
                </span>
                <span className="font-mono text-[11px] text-slate-400">MRI Group Acc</span>
              </div>
            </div>
          </div>

          {/* Grouped Empirical Impact Chart */}
          <div className="h-[290px] sm:h-[310px] w-full min-w-0 pt-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={IMPACT_BENCHMARK_DATA}
                margin={{ top: 22, right: 16, left: -8, bottom: 8 }}
                barGap={6}
                barCategoryGap="24%"
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis
                  dataKey="label"
                  tick={{ fill: "#94a3b8", fontSize: 11, fontFamily: "ui-monospace, SFMono-Regular, monospace" }}
                  tickLine={false}
                  axisLine={{ stroke: "#334155" }}
                />
                <YAxis
                  domain={[0, 100]}
                  ticks={[0, 25, 50, 75, 100]}
                  tick={{ fill: "#94a3b8", fontSize: 11, fontFamily: "ui-monospace, SFMono-Regular, monospace" }}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v: number) => `${v}%`}
                />
                <Tooltip
                  content={<ImpactTooltip />}
                  cursor={{ fill: "rgba(30, 41, 59, 0.45)" }}
                />
                <Bar
                  dataKey="primaryScore"
                  name="Primary Benchmark"
                  fill="#22d3ee"
                  radius={[5, 5, 0, 0]}
                  maxBarSize={38}
                  animationDuration={550}
                  animationEasing="ease-out"
                  onClick={(barData) => {
                    const entry = barData?.payload as ImpactEntry | undefined;
                    if (entry?.paperId) handleInspectPaper(entry.paperId);
                  }}
                  className="cursor-pointer"
                >
                  {IMPACT_BENCHMARK_DATA.map((entry) => (
                    <Cell key={entry.id} fill={entry.color} fillOpacity={0.92} />
                  ))}
                  <LabelList
                    dataKey="primaryScore"
                    position="top"
                    formatter={(value: unknown) =>
                      typeof value === "number" ? `${value.toFixed(1)}` : String(value ?? "")
                    }
                    style={{
                      fill: "#e2e8f0",
                      fontSize: 11,
                      fontWeight: 600,
                      fontFamily: "ui-monospace, SFMono-Regular, monospace"
                    }}
                  />
                </Bar>
                <Bar
                  dataKey="secondaryScore"
                  name="Secondary Validation Metric"
                  fill="#475569"
                  radius={[5, 5, 0, 0]}
                  maxBarSize={38}
                  animationDuration={550}
                  animationEasing="ease-out"
                  onClick={(barData) => {
                    const entry = barData?.payload as ImpactEntry | undefined;
                    if (entry?.paperId) handleInspectPaper(entry.paperId);
                  }}
                  className="cursor-pointer"
                >
                  <LabelList
                    dataKey="secondaryScore"
                    position="top"
                    formatter={(value: unknown) =>
                      typeof value === "number" ? `${value.toFixed(1)}` : String(value ?? "")
                    }
                    style={{
                      fill: "#94a3b8",
                      fontSize: 10,
                      fontFamily: "ui-monospace, SFMono-Regular, monospace"
                    }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-t border-slate-800/70 pt-3 text-[11px] text-slate-400">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-cyan-400 inline-block" />
                <span>Primary Metric (Acc / SH / AUROC×100)</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-slate-600 inline-block" />
                <span>Secondary Metric (CT AUC / Composite V / LOSO)</span>
              </span>
            </div>
            <span className="font-mono text-slate-500">Click any bar to expand the paper card below</span>
          </div>
        </div>
      )}

      {/* Tab 3: Evaluation Protocol Sensitivity (MI-EEG) */}
      {activeTab === "protocol" && (
        <div key="tab-protocol" className="mt-4 space-y-4 animate-fadeIn">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-5 gap-y-2.5">
            <div>
              <div className="text-[11px] text-slate-400">CSP+LDA LOSO Drop</div>
              <div className="mt-0.5 flex items-baseline gap-1.5">
                <span className="font-mono text-lg sm:text-xl font-bold tabular-nums text-rose-400">
                  −29.2
                </span>
                <span className="font-mono text-[11px] text-slate-400">pp vs Random</span>
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">EEGNet LOSO Margin</div>
              <div className="mt-0.5 flex items-baseline gap-1.5">
                <span className="font-mono text-lg sm:text-xl font-bold tabular-nums text-indigo-300">
                  +7.4
                </span>
                <span className="font-mono text-[11px] text-slate-400">pp shift (p=0.023)</span>
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">Subjects Lower in LOSO</div>
              <div className="mt-0.5 flex items-baseline gap-1.5">
                <span className="font-mono text-lg sm:text-xl font-bold tabular-nums text-cyan-300">
                  9 / 9
                </span>
                <span className="font-mono text-[11px] text-slate-400">Holm p=0.047</span>
              </div>
            </div>
            <div>
              <div className="text-[11px] text-slate-400">Leaky CSP Inflation</div>
              <div className="mt-0.5 flex items-baseline gap-1.5">
                <span className="font-mono text-lg sm:text-xl font-bold tabular-nums text-amber-300">
                  +2.1
                </span>
                <span className="font-mono text-[11px] text-slate-400">pp (8/9, p=0.070)</span>
              </div>
            </div>
          </div>

          <div className="h-[290px] sm:h-[310px] w-full min-w-0 pt-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={MI_PROTOCOL_DATA}
                margin={{ top: 22, right: 16, left: -8, bottom: 8 }}
                barGap={8}
                barCategoryGap="26%"
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis
                  dataKey="protocol"
                  tick={{ fill: "#94a3b8", fontSize: 11, fontFamily: "ui-monospace, SFMono-Regular, monospace" }}
                  tickLine={false}
                  axisLine={{ stroke: "#334155" }}
                />
                <YAxis
                  domain={[0, 80]}
                  ticks={[0, 25, 50, 75]}
                  tick={{ fill: "#94a3b8", fontSize: 11, fontFamily: "ui-monospace, SFMono-Regular, monospace" }}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v: number) => `${v}%`}
                />
                <Tooltip
                  content={<ProtocolTooltip />}
                  cursor={{ fill: "rgba(30, 41, 59, 0.45)" }}
                />
                <ReferenceLine
                  y={25}
                  stroke="#64748b"
                  strokeDasharray="4 4"
                  label={{
                    value: "4-Class Chance 25%",
                    position: "insideTopRight",
                    fill: "#94a3b8",
                    fontSize: 10,
                    fontFamily: "ui-monospace, SFMono-Regular, monospace"
                  }}
                />
                <Bar
                  dataKey="cspLda"
                  name="CSP+LDA"
                  fill="#22d3ee"
                  radius={[5, 5, 0, 0]}
                  maxBarSize={44}
                  animationDuration={550}
                  animationEasing="ease-out"
                >
                  <LabelList
                    dataKey="cspLda"
                    position="top"
                    formatter={(value: unknown) =>
                      typeof value === "number" ? `${value.toFixed(1)}%` : String(value ?? "")
                    }
                    style={{
                      fill: "#67e8f9",
                      fontSize: 11,
                      fontWeight: 600,
                      fontFamily: "ui-monospace, SFMono-Regular, monospace"
                    }}
                  />
                </Bar>
                <Bar
                  dataKey="eegNet"
                  name="EEGNet"
                  fill="#818cf8"
                  radius={[5, 5, 0, 0]}
                  maxBarSize={44}
                  animationDuration={550}
                  animationEasing="ease-out"
                >
                  <LabelList
                    dataKey="eegNet"
                    position="top"
                    formatter={(value: unknown) =>
                      typeof value === "number" ? `${value.toFixed(1)}%` : String(value ?? "")
                    }
                    style={{
                      fill: "#a5b4fc",
                      fontSize: 11,
                      fontWeight: 600,
                      fontFamily: "ui-monospace, SFMono-Regular, monospace"
                    }}
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-t border-slate-800/70 pt-3 text-[11px] text-slate-400">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-cyan-400 inline-block" />
                <span>CSP+LDA</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-xs bg-indigo-400 inline-block" />
                <span>EEGNet</span>
              </span>
              <span className="text-slate-500">Exact Wilcoxon · Holm-corrected (n = 9)</span>
            </div>
            <button
              type="button"
              onClick={() => handleInspectPaper("iceeict-2027-leakage-aware-mi")}
              className="inline-flex items-center gap-1 text-cyan-400 hover:text-cyan-300 font-mono whitespace-nowrap self-start sm:self-auto cursor-pointer"
            >
              <span>Inspect MI Benchmark Paper</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
