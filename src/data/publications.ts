export interface Publication {
  id: string;
  year: number;
  type: string;
  venue: string;
  venueFull: string;
  length: string;
  status: "Accepted & Presented" | "Accepted" | "Submitted" | "Ongoing";
  title: string;
  isExtended?: boolean;
  authors: string[];
  summary: string;
  abstract: string;
  keywords: string[];
  keyContributions: string[];
  bibtex: string;
  tags: string[];
  metrics?: { label: string; value: string; color: string }[];
  note?: string;
}

export const PUBLICATIONS_DATA: Publication[] = [
  {
    id: "ieee-csde-2026-cyclegan",
    year: 2026,
    type: "Conference Paper (Extended · Peer-Reviewed)",
    venue: "IEEE CSDE 2026",
    venueFull: "IEEE Asia-Pacific Conference on Computer Science and Data Engineering (IEEE CSDE 2026)",
    length: "6 Pages",
    status: "Accepted & Presented",
    isExtended: true,
    title: "Reference-Conditioned Healthy-Like EEG Reconstruction Using Movement-Aware CycleGAN for Motor Imagery BCI",
    authors: ["Md. Masjidul Islam", "Md. Ahsanur Rahaman", "Mrittika Mahbub"],
    note: "Extended 6-page paper accepted & presented at IEEE CSDE 2026 (Scopus-Indexed). Builds upon the initial 5-page work presented at RICRF 2026.",
    summary:
      "Presents a movement-aware CycleGAN reconstructing healthy-like EEG from stroke and intracerebral-hemorrhage motor-imagery trials for stroke rehabilitation BCI. Evaluated across 180 held-out trial pairs under a strict subject-level holdout protocol, reaching 89.01% ± 3.14% healthy-domain similarity (SH) and 70.95% ± 6.71% composite validation score (V). Demonstrates that removing movement consistency causes validation score collapse, verifying genuine movement preservation.",
    abstract:
      "This paper presents a movement-aware CycleGAN that reconstructs healthy-like EEG from stroke and intracerebral-hemorrhage motor-imagery trials for stroke-rehabilitation BCI. Given a stroke epoch, the model retrieves a same-label healthy reference via nearest-neighbor matching over channel statistics, derivative energy, and mu/beta band power, then a conditional generator maps the stroke signal toward the healthy domain under eight objectives (adversarial, cycle-consistency, identity, spectral, band-power, transient, anti-copy, and movement-consistency). Under an identical subject-level holdout protocol, three configurations are compared (32-channel HEFMI-ICH-only Run A, 23-channel Run B, and 23-channel cross-dataset-augmented Run C, the primary configuration), together with five single-term loss ablations, two alternative-conditioning baselines, subject-level 5-fold cross-validation, trial-level bootstrap and Wilcoxon significance testing, a downstream motor-imagery classification benchmark, and a corrected, fully-measured 20-channel out-of-distribution check on an independent lower-limb dataset. Run A reached 89.01% ± 3.14% healthy-domain similarity (SH) and a 70.95% ± 6.71% composite validation objective (V) over 180 held-out trial pairs, versus 78.81% ± 2.71% V for a trivial identity-mapping baseline. Removing the movement-consistency loss collapses V from 70.95% to 0.34% despite SH increasing to 91.84%, directly confirming that healthy-similarity alone is an unreliable indicator of genuine reconstruction. These results support the feasibility of subject-level held-out healthy-like reconstruction, though the output should be read as a computational estimate rather than a medically verified recovery signal.",
    keywords: ["EEG", "Motor Imagery", "Stroke Rehabilitation", "Brain-Computer Interface", "CycleGAN", "Domain Adaptation", "Ablation Study", "Cross-Validation"],
    keyContributions: [
      "Rigorous 8-objective loss formulation: adversarial, cycle-consistency, identity, spectral, band-power, transient, anti-copy, and movement-consistency.",
      "Strict patient-level holdout protocol: 180 trial pairs withheld across independent subjects to prevent data leakage.",
      "5 single-term loss ablations, 2 alternative-conditioning baselines, subject-level 5-fold CV, and Wilcoxon significance testing.",
      "Downstream motor-imagery classification benchmark + corrected 20-channel out-of-distribution lower-limb evaluation."
    ],
    bibtex: `@inproceedings{islam2026ieeecsde,
  title={Reference-Conditioned Healthy-Like EEG Reconstruction Using Movement-Aware CycleGAN for Motor Imagery BCI},
  author={Islam, Md. Masjidul and Rahaman, Md. Ahsanur and Mahbub, Mrittika},
  booktitle={IEEE Asia-Pacific Conference on Computer Science and Data Engineering (CSDE)},
  year={2026},
  pages={1--6},
  publisher={IEEE},
  status={Accepted and Presented}
}`,
    tags: ["EEG", "Motor Imagery", "BCI", "CycleGAN", "Domain Adaptation"],
    metrics: [
      { label: "Healthy-Domain Similarity (SH)", value: "89.01% ± 3.14%", color: "text-emerald-400" },
      { label: "Composite Score (V)", value: "70.95% ± 6.71%", color: "text-cyan-400" },
      { label: "Movement Loss Ablation V", value: "Collapses to 0.34%", color: "text-rose-400" },
      { label: "Validation Protocol", value: "5-Fold CV + Wilcoxon", color: "text-indigo-400" }
    ]
  },
  {
    id: "ricrf-2026-cyclegan",
    year: 2026,
    type: "Conference Paper (Peer-Reviewed)",
    venue: "RICRF 2026",
    venueFull: "Research Innovation & Computing Research Forum (RICRF 2026)",
    length: "5 Pages",
    status: "Accepted & Presented",
    title: "Reference-Conditioned Healthy-Like EEG Reconstruction Using Movement-Aware CycleGAN for Motor Imagery BCI",
    authors: ["Md. Masjidul Islam", "Md. Ahsanur Rahaman", "Mrittika Mahbub"],
    note: "Initial 5-page conference paper accepted & presented at RICRF 2026.",
    summary:
      "Introduces the foundational reference-conditioned CycleGAN architecture for translating impaired stroke motor-imagery EEG signals toward healthy-like oscillatory dynamics while preserving movement-specific intent cues for non-invasive Brain-Computer Interface rehabilitation.",
    abstract:
      "Non-invasive motor-imagery Brain-Computer Interfaces (BCIs) often suffer degraded decoding accuracy when applied to stroke patients due to disrupted sensorimotor rhythms and pathological signal drift. This conference paper introduces a reference-conditioned, movement-aware CycleGAN that pairs impaired stroke EEG trials with matched healthy reference epochs and maps them toward healthy-like spectral and temporal distributions. Evaluated under a clean holdout design, the model demonstrates effective domain alignment across mu/beta frequency bands while maintaining motor-intent discriminability.",
    keywords: ["EEG", "Motor Imagery", "CycleGAN", "Brain-Computer Interface", "Stroke Rehabilitation"],
    keyContributions: [
      "Proposed reference-conditioned unpaired EEG translation pairing stroke motor-imagery trials with matched healthy references.",
      "Formulated movement-consistency regularization to prevent loss of motor-intent discriminative features.",
      "Demonstrated spectral and oscillatory alignment in sensorimotor mu and beta bands."
    ],
    bibtex: `@inproceedings{islam2026ricrf,
  title={Reference-Conditioned Healthy-Like EEG Reconstruction Using Movement-Aware CycleGAN for Motor Imagery BCI},
  author={Islam, Md. Masjidul and Rahaman, Md. Ahsanur and Mahbub, Mrittika},
  booktitle={Research Innovation and Computing Research Forum (RICRF)},
  year={2026},
  pages={1--5},
  status={Accepted and Presented}
}`,
    tags: ["EEG", "Motor Imagery", "BCI", "CycleGAN"],
    metrics: [
      { label: "Paper Length", value: "5 Pages", color: "text-cyan-400" },
      { label: "Presentation Status", value: "Accepted & Presented", color: "text-emerald-400" },
      { label: "Target Modality", value: "Motor Imagery EEG", color: "text-indigo-400" },
      { label: "Architecture", value: "Movement-Aware CycleGAN", color: "text-purple-400" }
    ]
  },
  {
    id: "icfar-2026-ct-mri",
    year: 2026,
    type: "Conference Paper (Peer-Reviewed)",
    venue: "ICFAR 2026",
    venueFull: "International Conference on Frontier AI & Research (ICFAR 2026)",
    length: "6 Pages",
    status: "Accepted",
    title: "Patient-Level CT Hemorrhage and Image-Group MRI Tumor Classification with a Shared EfficientNet–Transformer Network",
    authors: ["Md. Masjidul Islam", "Md. Ahsanur Rahaman", "Suraiya Jahan", "Md. Bipul Islam", "Md. Firoz Ahmed"],
    note: "Accepted 6-page paper at ICFAR 2026. Multi-modal medical imaging architecture for CT hemorrhage and MRI brain tumor diagnostics.",
    summary:
      "Evaluates one shared EfficientNet-B0 and Transformer-encoder network on two separate public tasks: 4-class brain MRI tumor classification (1,443 duplicate-aware image groups, averaging 91.3% accuracy, SD 2.1 points) and binary patient-level CT hemorrhage classification (45 patient folders, 5-fold stratified group CV). Positive-class weighting (2.0) raises seed-42 CT hemorrhage sensitivity from 44.4% (AUC 0.840) to 66.7% (specificity 96.3%, AUC 0.854), while reporting multi-seed variance and a post hoc duplicate-folder audit.",
    abstract:
      "Brain imaging classifiers are often evaluated per image rather than per patient which can overstate performance and hide missed pathology. This study evaluates one shared EfficientNet-B0 and Transformer-encoder network on two separate public tasks: four-class brain MRI tumor classification and binary CT hemorrhage classification. MRI evaluation used 1,443 duplicate-aware image groups because no patient identifiers exist. CT evaluation used 45 patient folders (27 normal, 18 hemorrhage) with five-fold stratified group cross-validation and patient-level averaging of slice probabilities. A baseline was compared with hemorrhage positive-class weighting of 2.0 and with validation-selected thresholds under a 95% specificity floor. At a threshold of 0.50, the seed-42 baseline detected 8 of 18 hemorrhage patients (sensitivity 44.4%, specificity 100%, AUC 0.840), whereas positive weighting detected 12 of 18 (66.7%) with one false positive (specificity 96.3%, AUC 0.854). Validation-selected thresholds did not improve held-out sensitivity and added three false positives for each model. Across three baseline seeds, CT sensitivity ranged from 38.9% to 55.6%, a spread of 16.7 points that is comparable in size to the 22.2-point weighting gain. Separate MRI image-group accuracy averaged 91.3% (SD 2.1 points). A post hoc audit found two CT folders with identical images, so the cohort may hold 26 distinct normal patients. The cohort is small and single-source, so the findings are exploratory and need independent patient-level validation.",
    keywords: ["CT hemorrhage", "patient-level evaluation", "EfficientNet–Transformer", "positive-class weighting", "brain MRI"],
    keyContributions: [
      "Evaluates one shared EfficientNet-B0 and Transformer-encoder network on 4-class brain MRI tumor (1,443 duplicate-aware image groups, 91.3% ± 2.1 pp accuracy) and binary CT hemorrhage (45 patient folders, 5-fold stratified group CV).",
      "Shows hemorrhage positive-class weighting (2.0) boosts seed-42 CT detection from 8/18 (44.4% sensitivity, 100% specificity, AUC 0.840) to 12/18 (66.7% sensitivity, 96.3% specificity, AUC 0.854), whereas validation-selected thresholds add false positives without held-out sensitivity gain.",
      "Reports multi-seed baseline variance (38.9%–55.6% sensitivity across 3 seeds) and a post hoc duplicate-folder audit identifying two identical normal CT folders, keeping clinical findings transparent and exploratory."
    ],
    bibtex: `@inproceedings{islam2026icfar,
  title={Patient-Level CT Hemorrhage and Image-Group MRI Tumor Classification with a Shared EfficientNet--Transformer Network},
  author={Islam, Md. Masjidul and Rahaman, Md. Ahsanur and Jahan, Suraiya and Islam, Md. Bipul and Ahmed, Md. Firoz},
  booktitle={International Conference on Frontier AI and Research (ICFAR)},
  year={2026},
  pages={1--6},
  status={Accepted}
}`,
    tags: ["Medical Imaging", "Transformer", "EfficientNet", "Healthcare AI"],
    metrics: [
      { label: "MRI Group Accuracy", value: "91.3% (SD 2.1 pp)", color: "text-emerald-400" },
      { label: "CT Weighted (w=2.0)", value: "AUC 0.854 · 66.7% Sens", color: "text-cyan-400" },
      { label: "CT Baseline (Seed 42)", value: "AUC 0.840 · 44.4% Sens", color: "text-indigo-400" },
      { label: "Evaluation Scale", value: "1,443 MRI · 45 CT Folders", color: "text-purple-400" }
    ]
  },
  {
    id: "iceeict-2027-diffusion-parkinsons",
    year: 2026,
    type: "Conference Paper (Submitted)",
    venue: "ICEEICT 2027",
    venueFull: "International Conference on Electrical, Computer and Communication Engineering (ICEEICT 2027)",
    length: "6 Pages",
    status: "Submitted",
    title: "Reference-Conditioned Diffusion-Based EEG Reconstruction for Parkinson's Disease Detection: A Comparative Evaluation with Transformer and Self-Supervised Baselines",
    authors: ["Md. Masjidul Islam", "Md. Ahsanur Rahaman", "Mrittika Mahbub", "Suraiya Jahan"],
    note: "Submitted to ICEEICT 2027. Clinical EEG benchmark evaluation on OpenNeuro ds008768.",
    summary:
      "Investigates a reference-conditioned EEG framework transforming Parkinson's disease (PD) patient signals toward a healthy representation across 282 recordings (175 PD, 107 controls, ds008768) with 3-fold subject-level CV. Following discovery and correction of a group-asymmetric artifact, the Transformer achieved the highest mean AUROC of 0.751 (69.2% accuracy, 0.729 F1-score) using combined raw/reconstructed features, while conditional diffusion achieved 0.633 AUROC and MAE achieved 0.695–0.725.",
    abstract:
      "We present a reference-conditioned EEG framework for Parkinson’s disease (PD) that transforms patient EEG toward a healthy-reference representation to assess disease discrimination. A conditional diffusion model is compared with a Transformer and masked autoencoder (MAE) under a unified protocol. We used 3-fold subject-level CV on 282 recordings (175 PD, 107 controls) from ds008768 resting EEG. References were selected from fold-training data using task, sex, age, and band-power matching. The framework combines reference reconstruction, spectral and band-power constraints, anti-copy regularization, and disease-consistency objectives, followed by subject classification. Development identified a group-asymmetric artifact: healthy controls bypassed reconstruction while PD samples were transformed, causing spuriously near-perfect separability. We corrected this by applying an identical pathway to both groups. Under the corrected protocol, the Transformer achieved the highest mean AUROC of 0.751 using combined raw/reconstructed features, with 69.2% accuracy and 0.729 F1-score. Its reconstructed features alone achieved 0.705 AUROC. Diffusion reconstruction achieved 0.633 AUROC versus 0.699 for its raw baseline, while MAE achieved 0.695–0.725 depending on the classifier. These results indicate that diffusion reconstruction alone does not yet provide a consistent disease-discriminative advantage. Confusion matrices, ablations, computational cost, and reconstruction diagnostics provide a reproducible baseline for clinical EEG evaluation. Fold variation and limited reconstruction benefit support cautious interpretation and broader subject-level validation with severity labels, independent cohorts, prospective testing, larger clinical populations, diverse patients, and external validation.",
    keywords: ["EEG", "Parkinson’s disease", "diffusion models", "reference-conditioned reconstruction", "Transformer", "masked autoencoder", "brain-computer interface", "subject-level cross-validation"],
    keyContributions: [
      "Unified 3-fold subject-level CV benchmark on 282 ds008768 resting EEG recordings (175 PD, 107 controls) with fold-training reference matching by task, sex, age, and band power.",
      "Identified and corrected a group-asymmetric artifact where healthy controls bypassed reconstruction, restoring an identical unbiased pathway for both groups.",
      "Transformer achieved the highest mean AUROC of 0.751 (69.2% accuracy, 0.729 F1; 0.705 reconstructed-only), compared with conditional diffusion (0.633 vs. 0.699 raw) and MAE (0.695–0.725)."
    ],
    bibtex: `@inproceedings{islam2027iceeict_pd,
  title={Reference-Conditioned Diffusion-Based EEG Reconstruction for Parkinson's Disease Detection: A Comparative Evaluation with Transformer and Self-Supervised Baselines},
  author={Islam, Md. Masjidul and Rahaman, Md. Ahsanur and Mahbub, Mrittika and Jahan, Suraiya},
  booktitle={International Conference on Electrical, Computer and Communication Engineering (ICEEICT)},
  year={2027},
  pages={1--6},
  status={Submitted}
}`,
    tags: ["EEG", "Diffusion Models", "Transformer", "Parkinson's Disease", "BCI"],
    metrics: [
      { label: "Transformer Raw+Recon", value: "0.751 AUROC (0.729 F1)", color: "text-cyan-400" },
      { label: "Diffusion vs. MAE AUROC", value: "0.633 vs. 0.695–0.725", color: "text-purple-400" },
      { label: "Clinical Cohort (ds008768)", value: "282 Recs (175 PD, 107 Ctrl)", color: "text-indigo-400" },
      { label: "Validation Protocol", value: "3-Fold Subject-Level CV", color: "text-emerald-400" }
    ]
  },
  {
    id: "iceeict-2027-leakage-aware-mi",
    year: 2026,
    type: "Conference Paper (Submitted)",
    venue: "ICEEICT 2027",
    venueFull: "International Conference on Electrical, Computer and Communication Engineering (ICEEICT 2027)",
    length: "6 Pages",
    status: "Submitted",
    title: "Evaluation Protocol Shapes Motor-Imagery EEG Decoding Accuracy: A Leakage-Aware Benchmark of CSP+LDA and EEGNet",
    authors: ["Md. Masjidul Islam", "Md. Ahsanur Rahaman", "Suraiya Jahan", "Mrittika Mahbub"],
    note: "Submitted to ICEEICT 2027. Methodological study quantifying data-leakage impact in motor-imagery BCI benchmarks.",
    summary:
      "Measures how random within-subject, session-held-out, and leave-one-subject-out (LOSO) splits plus a leaky CSP diagnostic alter decoding accuracy for CSP+LDA and EEGNet on BCI Competition IV 2a (9 subjects, 4 classes). Mean accuracy dropped from 67.7% to 61.0% and 38.5% for CSP+LDA and from 66.9% to 58.2% and 45.1% for EEGNet, with every subject (9/9, Holm p = 0.047) scoring lower under LOSO.",
    abstract:
      "Reported motor-imagery (MI) EEG accuracies depend on how trials are split into training and test sets, yet evaluation protocols and statistics are often under-reported. This study measures how the evaluation protocol changes the accuracy and relative ranking of two canonical decoders, common spatial patterns with linear discriminant analysis (CSP+LDA) and EEGNet, on BCI Competition IV dataset 2a (9 subjects, 4 classes). We compare random within-subject, session-held-out, and leave-one-subject-out (LOSO) evaluation, plus a deliberately leaky CSP diagnostic; all learned steps are fitted on training partitions only. Inference is paired at the subject level (exact Wilcoxon tests, Holm correction over 12 contrasts, rank-biserial effect sizes with bootstrap confidence intervals). Mean accuracy fell from 0.677 (random) to 0.610 (session) and 0.385 (LOSO) for CSP+LDA, and from 0.669 to 0.582 and 0.451 for EEGNet. Every subject scored lower under LOSO than under each within-subject protocol, for both models (9/9; Holm p = 0.047, the smallest value attainable with n = 9 and 12 tests). Neither model was significantly better under any protocol (Holm p ≥ 0.293). In an exploratory post hoc analysis, EEGNet’s margin over CSP+LDA was 7.4 percentage points (pp) larger under LOSO than under random evaluation (8/9 subjects; Holm p = 0.023 over three contrasts). Fitting CSP on all trials raised accuracy by 2.1 pp (8/9 subjects; Holm p = 0.070). Training-only artifact exclusion and nested tuning produced no significant change. Conclusions are limited to one dataset and nine subjects.",
    keywords: ["motor imagery", "EEG", "brain–computer interface", "evaluation protocol", "data leakage", "CSP", "EEGNet", "paired statistics"],
    keyContributions: [
      "Leakage-free benchmark of CSP+LDA and EEGNet on BCI Competition IV 2a (9 subjects, 4 classes) across random within-subject, session-held-out, and LOSO splits with paired exact Wilcoxon tests and Holm correction (12 contrasts).",
      "Quantifies steep LOSO accuracy drops (CSP+LDA: 67.7% → 61.0% → 38.5%; EEGNet: 66.9% → 58.2% → 45.1%; 9/9 subjects lower, Holm p = 0.047), while neither decoder significantly outperforms the other within any protocol (Holm p ≥ 0.293).",
      "Post hoc analysis shows EEGNet’s margin over CSP+LDA widens by +7.4 pp under LOSO vs. random splits (8/9 subjects, Holm p = 0.023), while fitting CSP on all trials inflates accuracy by +2.1 pp (8/9 subjects, Holm p = 0.070)."
    ],
    bibtex: `@inproceedings{islam2027iceeict_mi,
  title={Evaluation Protocol Shapes Motor-Imagery EEG Decoding Accuracy: A Leakage-Aware Benchmark of CSP+LDA and EEGNet},
  author={Islam, Md. Masjidul and Rahaman, Md. Ahsanur and Jahan, Suraiya and Mahbub, Mrittika},
  booktitle={International Conference on Electrical, Computer and Communication Engineering (ICEEICT)},
  year={2027},
  pages={1--6},
  status={Submitted}
}`,
    tags: ["EEG", "Motor Imagery", "BCI", "Benchmarking"],
    metrics: [
      { label: "CSP+LDA (Rand→Sess→LOSO)", value: "67.7% → 61.0% → 38.5%", color: "text-cyan-400" },
      { label: "EEGNet (Rand→Sess→LOSO)", value: "66.9% → 58.2% → 45.1%", color: "text-indigo-400" },
      { label: "LOSO Drop (9/9 Subjects)", value: "Holm p = 0.047", color: "text-rose-400" },
      { label: "Leaky CSP Inflation", value: "+2.1 pp (8/9, p = 0.070)", color: "text-amber-400" }
    ]
  },
  {
    id: "ongoing-2026-diabetes-xai",
    year: 2026,
    type: "Ongoing Research (First Author)",
    venue: "Ongoing Research",
    venueFull: "Population Health & Explainable Machine Learning Research Track",
    length: "Manuscript in Preparation",
    status: "Ongoing",
    title: "Explainable Machine Learning for Population-Level Diabetes Risk Prediction: A Comparative Analysis of Logistic Regression and Random Forest Models Using BRFSS Data from 2015, 2021, and 2025",
    authors: ["Md. Ahsanur Rahaman", "Md. Masjidul Islam", "Suraiya Jahan", "Mrittika Mahbub"],
    note: "First-author research study analyzing longitudinal BRFSS public health cohorts across 2015, 2021, and 2025.",
    summary:
      "First-author study evaluating explainable machine learning models (Logistic Regression and Random Forest) for population-level diabetes risk screening across a decade of CDC BRFSS survey data (2015, 2021, and 2025), examining feature stability and temporal generalization.",
    abstract:
      "Early identification of population-level diabetes risk requires predictive models that remain accurate, interpretable, and stable across shifting demographic cohorts. In this ongoing study, we perform a multi-year comparative analysis of Logistic Regression and Random Forest classifiers trained and temporally validated on Behavioral Risk Factor Surveillance System (BRFSS) survey datasets from 2015, 2021, and 2025. Incorporating explainable AI (XAI) feature-attribution methods, we track how key clinical and lifestyle risk predictors evolve over time and assess cross-year model calibration for actionable public-health decision support.",
    keywords: ["Explainable AI (XAI)", "Diabetes Risk Prediction", "BRFSS", "Logistic Regression", "Random Forest", "Public Health", "Temporal Validation"],
    keyContributions: [
      "First-author investigation spanning three temporal BRFSS population health cohorts (2015, 2021, and 2025).",
      "Head-to-head comparison of interpretable linear (Logistic Regression) and ensemble (Random Forest) models.",
      "Explainable risk-factor stability analysis across a 10-year public health window."
    ],
    bibtex: `@unpublished{rahaman2026diabetes,
  title={Explainable Machine Learning for Population-Level Diabetes Risk Prediction: A Comparative Analysis of Logistic Regression and Random Forest Models Using BRFSS Data from 2015, 2021, and 2025},
  author={Rahaman, Md. Ahsanur and Islam, Md. Masjidul and Jahan, Suraiya and Mahbub, Mrittika},
  year={2026},
  note={Ongoing Research}
}`,
    tags: ["Explainable AI", "Healthcare AI", "Data Science", "First Author"],
    metrics: [
      { label: "Authorship Role", value: "First Author", color: "text-cyan-400" },
      { label: "Dataset Span", value: "BRFSS 2015, 2021, 2025", color: "text-indigo-400" },
      { label: "Models", value: "LogReg vs. Random Forest", color: "text-purple-400" },
      { label: "Status", value: "Ongoing Research", color: "text-sky-400" }
    ]
  },
  {
    id: "ongoing-2026-climate-bogura",
    year: 2026,
    type: "Ongoing Research",
    venue: "Ongoing Research",
    venueFull: "Climate Informatics & Explainable ML Research Track",
    length: "Manuscript in Preparation",
    status: "Ongoing",
    title: "An Explainable Machine Learning Framework for Multi-Hazard Climate Early Warning in Bogura, Bangladesh: Temporal Validation of Heat, Cold-Wave, and Heavy-Rain Forecasts",
    authors: ["Md. Masjidul Islam", "Md. Ahsanur Rahaman", "Suraiya Jahan", "Mrittika Mahbub"],
    note: "Ongoing regional climate-AI framework targeting multi-hazard early warning for Bogura, Bangladesh.",
    summary:
      "Develops an explainable machine learning early-warning framework predicting extreme heat, cold-wave, and heavy-rainfall hazards in Bogura, Bangladesh using strict forward-in-time temporal validation.",
    abstract:
      "Northern Bangladesh experiences intensifying multi-hazard weather extremes—including severe heatwaves, winter cold waves, and extreme monsoon rainfall—that threaten agriculture and community livelihoods. This ongoing research designs an explainable machine learning early-warning pipeline tailored to Bogura, Bangladesh. Using chronological temporal validation rather than random splitting, the framework forecasts heat, cold-wave, and heavy-rain events while providing transparent meteorological feature attributions to support local disaster-preparedness decisions.",
    keywords: ["Explainable AI", "Climate Informatics", "Multi-Hazard Early Warning", "Temporal Validation", "Bangladesh", "Time-Series Forecasting"],
    keyContributions: [
      "Multi-hazard forecasting pipeline covering heatwaves, cold waves, and heavy-rain extremes for Bogura, Bangladesh.",
      "Strict chronological temporal validation ensuring realistic out-of-time meteorological forecasting performance.",
      "Explainable feature attribution linking atmospheric indicators to localized hazard alerts."
    ],
    bibtex: `@unpublished{islam2026climate,
  title={An Explainable Machine Learning Framework for Multi-Hazard Climate Early Warning in Bogura, Bangladesh: Temporal Validation of Heat, Cold-Wave, and Heavy-Rain Forecasts},
  author={Islam, Md. Masjidul and Rahaman, Md. Ahsanur and Jahan, Suraiya and Mahbub, Mrittika},
  year={2026},
  note={Ongoing Research}
}`,
    tags: ["Explainable AI", "Climate AI", "Data Science", "Temporal Validation"],
    metrics: [
      { label: "Target Region", value: "Bogura, Bangladesh", color: "text-emerald-400" },
      { label: "Hazards Modeled", value: "Heat · Cold-Wave · Rain", color: "text-cyan-400" },
      { label: "Validation", value: "Chronological Temporal", color: "text-indigo-400" },
      { label: "Status", value: "Ongoing Research", color: "text-sky-400" }
    ]
  }
];
