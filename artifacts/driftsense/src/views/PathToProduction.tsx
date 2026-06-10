import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function PathToProduction() {
  const [view, setView] = useState<"list" | "detail">("list");
  const [analysisState, setAnalysisState] = useState<"idle" | "processing" | "complete">("idle");
  const [logs, setLogs] = useState<string[]>([]);
  const [remediated, setRemediated] = useState(false);
  const [remediatedComponent, setRemediatedComponent] = useState(false);

  const handleBack = () => {
    setView("list");
    setAnalysisState("idle");
    setLogs([]);
    setRemediated(false);
    setRemediatedComponent(false);
  };

  const processingLogs = [
    "[KNOWLEDGE FABRIC] Ingesting design system choices and token specs...",
    "[SCANNING] Running multi-agent validation engine for Token, Component, and Doc Drift...",
    "[EVALUATING] Cross-referencing implementation against master design references...",
    "[SUCCESS] Scan complete. 3 violations found. Confidence threshold: 94.2%.",
  ];

  const handleTriggerAnalysis = () => {
    setAnalysisState("processing");
    setLogs([]);
    processingLogs.forEach((log, index) => {
      setTimeout(() => {
        setLogs(prev => [...prev, log]);
      }, 750 * (index + 1));
    });
    setTimeout(() => {
      setAnalysisState("complete");
    }, 750 * processingLogs.length + 500);
  };

  const handleOpenPR = () => {
    setView("detail");
    setAnalysisState("complete");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="max-w-6xl mx-auto space-y-6 pb-12"
    >
      <AnimatePresence mode="wait">
        {view === "list" ? (
          <motion.div
            key="list"
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            {/* List header */}
            <div>
              <h1 className="font-serif font-bold text-2xl text-tw-wave-blue leading-tight">Spec-to-Code Pipeline Gate</h1>
              <p className="font-sans text-sm text-tw-onyx-black/45 mt-0.5">PR Guardrail — AI/works™ Control Plane</p>
            </div>

            {/* Filters row */}
            <div className="flex items-center gap-2">
              <span className="bg-tw-onyx-black text-white px-3 py-1.5 rounded-full text-xs font-semibold">
                16 Open
              </span>
              <span className="bg-tw-onyx-black/6 text-tw-onyx-black/50 border border-tw-onyx-black/10 px-3 py-1.5 rounded-full text-xs font-semibold">
                199 Resolved
              </span>
            </div>

            {/* PR list items */}
            <div className="space-y-3">
              {/* PR #402 — clickable, goes to detail */}
              <div
                onClick={handleOpenPR}
                className="bg-white rounded-xl p-5 shadow-sm border border-tw-onyx-black/5 flex items-center justify-between cursor-pointer hover:shadow-md hover:border-tw-sapphire-blue/30 transition-all group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-tw-sapphire-blue/10 flex items-center justify-center shrink-0">
                    <i className="ri-git-pull-request-line text-tw-sapphire-blue text-xl" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <h2 className="font-sans font-bold text-base text-tw-onyx-black leading-tight">Update checkout card styling</h2>
                      <i className="ri-close-circle-fill text-tw-flamingo-pink text-base" />
                      <span className="bg-tw-flamingo-pink/10 text-tw-flamingo-pink border border-tw-flamingo-pink/20 px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide">design-system</span>
                      <span className="bg-tw-sapphire-blue/10 text-tw-sapphire-blue border border-tw-sapphire-blue/20 px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide">web</span>
                    </div>
                    <span className="font-sans text-xs text-tw-onyx-black/50">PR #402 opened 2 hours ago by <span className="font-semibold text-tw-onyx-black/70">Jeen</span> • Review required</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <i className="ri-arrow-right-s-line text-tw-onyx-black/25 text-lg group-hover:text-tw-sapphire-blue transition-colors" />
                </div>
              </div>

              {[
                { pr: 401, title: "Refactor checkout button to use semantic token", labelText: "design-system", labelCls: "bg-tw-flamingo-pink/10 text-tw-flamingo-pink border-tw-flamingo-pink/20", tagText: "mobile", tagCls: "bg-tw-sapphire-blue/10 text-tw-sapphire-blue border-tw-sapphire-blue/20", author: "Marco", time: "3 hours ago" },
                { pr: 399, title: "Update nav component spacing — mismatched padding", labelText: "design-system", labelCls: "bg-tw-flamingo-pink/10 text-tw-flamingo-pink border-tw-flamingo-pink/20", tagText: "web", tagCls: "bg-tw-sapphire-blue/10 text-tw-sapphire-blue border-tw-sapphire-blue/20", author: "Sara", time: "5 hours ago" },
                { pr: 397, title: "Replace custom card wrapper with DS Card component", labelText: "component", labelCls: "bg-tw-turmeric-yellow/10 text-tw-turmeric-yellow border-tw-turmeric-yellow/20", tagText: "web", tagCls: "bg-tw-sapphire-blue/10 text-tw-sapphire-blue border-tw-sapphire-blue/20", author: "Lena", time: "6 hours ago" },
                { pr: 395, title: "Fix typography scale drift in hero section", labelText: "design-system", labelCls: "bg-tw-flamingo-pink/10 text-tw-flamingo-pink border-tw-flamingo-pink/20", tagText: "web", tagCls: "bg-tw-sapphire-blue/10 text-tw-sapphire-blue border-tw-sapphire-blue/20", author: "Tom", time: "8 hours ago" },
                { pr: 393, title: "Icon variant mismatch in primary action button", labelText: "component", labelCls: "bg-tw-turmeric-yellow/10 text-tw-turmeric-yellow border-tw-turmeric-yellow/20", tagText: "mobile", tagCls: "bg-tw-sapphire-blue/10 text-tw-sapphire-blue border-tw-sapphire-blue/20", author: "Priya", time: "10 hours ago" },
                { pr: 391, title: "Primitive color value in alert banner background", labelText: "design-system", labelCls: "bg-tw-flamingo-pink/10 text-tw-flamingo-pink border-tw-flamingo-pink/20", tagText: "web", tagCls: "bg-tw-sapphire-blue/10 text-tw-sapphire-blue border-tw-sapphire-blue/20", author: "Alex", time: "12 hours ago" },
                { pr: 389, title: "Modal overlay opacity out of spec", labelText: "component", labelCls: "bg-tw-turmeric-yellow/10 text-tw-turmeric-yellow border-tw-turmeric-yellow/20", tagText: "web", tagCls: "bg-tw-sapphire-blue/10 text-tw-sapphire-blue border-tw-sapphire-blue/20", author: "Dana", time: "yesterday" },
                { pr: 387, title: "Form input border radius non-standard value", labelText: "design-system", labelCls: "bg-tw-flamingo-pink/10 text-tw-flamingo-pink border-tw-flamingo-pink/20", tagText: "web", tagCls: "bg-tw-sapphire-blue/10 text-tw-sapphire-blue border-tw-sapphire-blue/20", author: "Chris", time: "yesterday" },
                { pr: 385, title: "Dropdown menu shadow token bypass detected", labelText: "design-system", labelCls: "bg-tw-flamingo-pink/10 text-tw-flamingo-pink border-tw-flamingo-pink/20", tagText: "mobile", tagCls: "bg-tw-sapphire-blue/10 text-tw-sapphire-blue border-tw-sapphire-blue/20", author: "Jeen", time: "2 days ago" },
                { pr: 383, title: "Tab component uses hardcoded focus ring color", labelText: "component", labelCls: "bg-tw-turmeric-yellow/10 text-tw-turmeric-yellow border-tw-turmeric-yellow/20", tagText: "web", tagCls: "bg-tw-sapphire-blue/10 text-tw-sapphire-blue border-tw-sapphire-blue/20", author: "Sofia", time: "2 days ago" },
                { pr: 381, title: "Sidebar link active state deviates from spec", labelText: "design-system", labelCls: "bg-tw-flamingo-pink/10 text-tw-flamingo-pink border-tw-flamingo-pink/20", tagText: "web", tagCls: "bg-tw-sapphire-blue/10 text-tw-sapphire-blue border-tw-sapphire-blue/20", author: "Marco", time: "3 days ago" },
                { pr: 379, title: "Toast notification uses non-semantic error color", labelText: "design-system", labelCls: "bg-tw-flamingo-pink/10 text-tw-flamingo-pink border-tw-flamingo-pink/20", tagText: "web", tagCls: "bg-tw-sapphire-blue/10 text-tw-sapphire-blue border-tw-sapphire-blue/20", author: "Lena", time: "3 days ago" },
                { pr: 377, title: "Badge component structure diverges from DS spec", labelText: "component", labelCls: "bg-tw-turmeric-yellow/10 text-tw-turmeric-yellow border-tw-turmeric-yellow/20", tagText: "mobile", tagCls: "bg-tw-sapphire-blue/10 text-tw-sapphire-blue border-tw-sapphire-blue/20", author: "Tom", time: "4 days ago" },
                { pr: 375, title: "Avatar fallback background uses hex instead of token", labelText: "design-system", labelCls: "bg-tw-flamingo-pink/10 text-tw-flamingo-pink border-tw-flamingo-pink/20", tagText: "web", tagCls: "bg-tw-sapphire-blue/10 text-tw-sapphire-blue border-tw-sapphire-blue/20", author: "Priya", time: "4 days ago" },
                { pr: 373, title: "Progress bar fill color bypasses semantic layer", labelText: "design-system", labelCls: "bg-tw-flamingo-pink/10 text-tw-flamingo-pink border-tw-flamingo-pink/20", tagText: "web", tagCls: "bg-tw-sapphire-blue/10 text-tw-sapphire-blue border-tw-sapphire-blue/20", author: "Alex", time: "5 days ago" },
              ].map(({ pr, title, labelText, labelCls, tagText, tagCls, author, time }) => (
                <div
                  key={pr}
                  className="bg-white rounded-xl p-5 shadow-sm border border-tw-onyx-black/5 flex items-center justify-between cursor-pointer hover:shadow-md hover:border-tw-sapphire-blue/30 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-tw-sapphire-blue/10 flex items-center justify-center shrink-0">
                      <i className="ri-git-pull-request-line text-tw-sapphire-blue text-xl" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <h2 className="font-sans font-bold text-base text-tw-onyx-black leading-tight">{title}</h2>
                        <i className="ri-close-circle-fill text-tw-flamingo-pink text-base" />
                        <span className={`${labelCls} border px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide`}>{labelText}</span>
                        <span className={`${tagCls} border px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide`}>{tagText}</span>
                      </div>
                      <span className="font-sans text-xs text-tw-onyx-black/50">PR #{pr} opened {time} by <span className="font-semibold text-tw-onyx-black/70">{author}</span> • Review required</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <i className="ri-arrow-right-s-line text-tw-onyx-black/25 text-lg group-hover:text-tw-sapphire-blue transition-colors" />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="detail"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 16 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            {/* Back button */}
            <div className="flex items-center">
              <button
                onClick={handleBack}
                className="flex items-center gap-1.5 text-tw-onyx-black/50 hover:text-tw-wave-blue transition-colors font-sans text-sm font-semibold"
              >
                <i className="ri-arrow-left-line text-base" />
                Back
              </button>
            </div>

      {/* CONTEXT HEADER */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-tw-onyx-black/5 flex items-center justify-between transition-all">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-tw-sapphire-blue/10 flex items-center justify-center shrink-0">
            <i className="ri-git-pull-request-line text-tw-sapphire-blue text-xl" />
          </div>
          <div>
            <h2 className="font-sans font-bold text-xl text-tw-onyx-black leading-tight mb-1.5">
              System Drifts Founded <span className="text-tw-onyx-black/40 font-normal">/ PR #402</span>
            </h2>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="bg-tw-jade-green/15 text-tw-jade-green border border-tw-jade-green/30 px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide">OPEN</span>
              <p className="font-sans text-sm text-tw-onyx-black/50">PR created by <span className="font-semibold text-tw-onyx-black/70">Jeen</span> <span className="text-tw-onyx-black/30 mx-1">|</span> Triggered by Automated Delivery Agent</p>
            </div>
            <div className="flex items-center gap-1.5 mt-2 flex-wrap">
              <span className="text-xs font-sans text-tw-onyx-black/40">Sources:</span>
              <i className="ri-palette-line text-tw-amethyst-purple text-xs" />
              <span className="text-xs font-sans font-semibold text-tw-onyx-black/70">Master Design System</span>
              <span className="bg-tw-amethyst-purple/10 text-tw-amethyst-purple border border-tw-amethyst-purple/20 px-1.5 py-0.5 rounded text-[10px] font-bold tracking-wide">v.1.2</span>
              <button className="w-5 h-5 flex items-center justify-center rounded hover:bg-tw-mist-gray transition-colors" title="Open design system">
                <i className="ri-external-link-line text-tw-onyx-black/35 text-xs" />
              </button>
              <span className="text-xs font-sans text-tw-onyx-black/35 mx-0.5">↔</span>
              <i className="ri-global-line text-tw-sapphire-blue text-xs" />
              <span className="text-xs font-sans font-semibold text-tw-onyx-black/70">TW Website</span>
              <span className="bg-tw-jade-green/10 text-tw-jade-green border border-tw-jade-green/25 px-1.5 py-0.5 rounded text-[10px] font-bold tracking-wide">PROD</span>
              <button className="w-5 h-5 flex items-center justify-center rounded hover:bg-tw-mist-gray transition-colors" title="Open website">
                <i className="ri-external-link-line text-tw-onyx-black/35 text-xs" />
              </button>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
          <span className="bg-tw-flamingo-pink/10 text-tw-flamingo-pink border border-tw-flamingo-pink/20 px-3 py-1 rounded-full text-xs font-bold tracking-wide flex items-center gap-1.5">
            <i className="ri-error-warning-line" />
            2 violations detected
          </span>
        </div>
      </div>

      {/* REMEDIATION REPORT */}
      <AnimatePresence>
        {analysisState === "complete" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-md border-l-4 border-l-tw-sapphire-blue border border-tw-onyx-black/6 overflow-hidden"
          >
            {/* Report header */}
            <div className="p-4 bg-tw-mist-gray/40 border-b border-tw-onyx-black/5 flex items-center gap-3">
              <div className="w-8 h-8 bg-tw-sapphire-blue/10 rounded-full flex items-center justify-center">
                <i className="ri-robot-line text-tw-sapphire-blue" />
              </div>
              <div>
                <h3 className="font-sans font-bold text-tw-onyx-black">DriftSense Analysis Report</h3>
                <p className="text-xs text-tw-onyx-black/45 font-sans">
                  Automated by AI/works Multi-Agent Engine • PR #402 • Just now • 3 violations found
                </p>
              </div>
              <span className="ml-auto bg-tw-flamingo-pink/10 text-tw-flamingo-pink border border-tw-flamingo-pink/20 px-3 py-1 rounded-full text-xs font-bold">
                Merge Blocked
              </span>
            </div>

            <div className="p-5 space-y-5">
              {/* FINDING 1 — Token Drift */}
              <div className="rounded-lg border border-tw-onyx-black/8 bg-tw-mist-gray/15 overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-tw-onyx-black/6">
                  <div className="flex items-center gap-2">
                    <i className="ri-coin-line text-tw-flamingo-pink text-lg" />
                    <h4 className="font-sans font-semibold text-tw-onyx-black">Token Drift: Primitive Color Value Detected</h4>
                  </div>
                  <span className="bg-tw-flamingo-pink text-white px-2 py-0.5 rounded text-[10px] font-bold tracking-wide shrink-0 ml-3">HIGH</span>
                </div>

                {/* Expected vs Actual */}
                <div className="grid grid-cols-2 divide-x divide-tw-onyx-black/8 border-b border-tw-onyx-black/6">
                  <div className="px-5 py-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-[10px] font-sans font-bold uppercase tracking-widest text-tw-onyx-black/40">Expected</div>
                      <div className="flex items-center gap-1.5">
                        <i className="ri-palette-line text-tw-amethyst-purple text-xs" />
                        <span className="text-[11px] font-sans font-semibold text-tw-onyx-black/70">Master Design System</span>
                        <span className="bg-tw-amethyst-purple/10 text-tw-amethyst-purple border border-tw-amethyst-purple/20 px-1.5 py-0.5 rounded text-[10px] font-bold">v1.2</span>
                        <button className="w-5 h-5 flex items-center justify-center rounded hover:bg-tw-mist-gray transition-colors" title="Open source">
                          <i className="ri-external-link-line text-tw-onyx-black/35 text-xs" />
                        </button>
                      </div>
                    </div>
                    <div className="text-[11px] font-sans text-tw-onyx-black/45 mb-1">Token name</div>
                    <div className="font-mono text-sm text-tw-onyx-black">semantic.primary.default</div>
                  </div>
                  <div className="px-5 py-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-[10px] font-sans font-bold uppercase tracking-widest text-tw-onyx-black/40">Actual</div>
                      <div className="flex items-center gap-1">
                        <span className="bg-tw-turmeric-yellow/10 text-tw-turmeric-yellow border border-tw-turmeric-yellow/20 px-1.5 py-0.5 rounded text-[10px] font-bold">PR #402</span>
                        <span className="text-[11px] font-mono text-tw-onyx-black/50">checkout-component.tsx line 9</span>
                        <button className="w-5 h-5 flex items-center justify-center rounded hover:bg-tw-mist-gray transition-colors" title="Open source">
                          <i className="ri-external-link-line text-tw-onyx-black/35 text-xs" />
                        </button>
                      </div>
                    </div>
                    <div className="text-[11px] font-sans text-tw-onyx-black/45 mb-1">Value found</div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 rounded shrink-0 border border-white/20 shadow-sm" style={{ backgroundColor: '#4285F4' }} />
                      <span className="font-mono text-sm text-tw-flamingo-pink font-bold">#4285F4</span>
                    </div>
                  </div>
                </div>

                {/* Impact */}
                <div className="px-5 py-4 border-b border-tw-onyx-black/6">
                  <div className="text-[10px] font-sans font-bold uppercase tracking-widest text-tw-onyx-black/40 mb-2">Impact</div>
                  <p className="font-sans text-sm text-tw-onyx-black/65 leading-relaxed">
                    This implementation bypasses the approved semantic token layer and violates AI/works Token Standards.
                  </p>
                </div>

                {/* Recommended Remediation */}
                <div className="px-5 py-4 border-b border-tw-onyx-black/6">
                  <div className="text-[10px] font-sans font-bold uppercase tracking-widest text-tw-onyx-black/40 mb-3">Recommended Remediation</div>
                  <div className="bg-[#1e1e2e] rounded-md p-3 font-mono text-sm text-[#cdd6f4]">
                    <div><span className="text-tw-flamingo-pink/70 select-none">- </span><span className="text-tw-flamingo-pink">{"color: '#4285F4';"}</span></div>
                    <div className="mt-1"><span className="text-tw-jade-green/70 select-none">+ </span><span className="text-tw-jade-green">{"color: var(--color-semantic-primary-default);"}</span></div>
                  </div>
                </div>

                {/* Confidence & Detection Metadata */}
                <div className="px-5 py-4 border-b border-tw-onyx-black/6">
                  <div className="text-[10px] font-sans font-bold uppercase tracking-widest text-tw-onyx-black/40 mb-3">Confidence & Detection Metadata</div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <div className="text-[11px] font-sans text-tw-onyx-black/45 mb-1">Detection Confidence</div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-tw-mist-gray rounded-full overflow-hidden">
                          <div className="h-full bg-tw-jade-green rounded-full" style={{ width: '96%' }} />
                        </div>
                        <span className="font-sans font-bold text-sm text-tw-jade-green shrink-0">96%</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] font-sans text-tw-onyx-black/45 mb-1">Detected By</div>
                      <div className="flex items-center gap-1.5">
                        <i className="ri-robot-line text-tw-sapphire-blue text-sm" />
                        <span className="font-sans font-semibold text-sm text-tw-onyx-black/75">Automated Delivery Agent</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] font-sans text-tw-onyx-black/45 mb-1">Drift Type</div>
                      <div className="flex items-center gap-1 flex-wrap">
                        <span className="bg-tw-flamingo-pink/10 text-tw-flamingo-pink border border-tw-flamingo-pink/20 px-1.5 py-0.5 rounded text-[10px] font-bold">Token Drift</span>
                        <span className="text-tw-onyx-black/30 text-xs">›</span>
                        <span className="bg-tw-onyx-black/5 text-tw-onyx-black/55 px-1.5 py-0.5 rounded text-[10px] font-semibold">Color</span>
                        <span className="text-tw-onyx-black/30 text-xs">›</span>
                        <span className="bg-tw-onyx-black/5 text-tw-onyx-black/55 px-1.5 py-0.5 rounded text-[10px] font-semibold">Token Bypass</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="px-5 py-4 flex items-center gap-3">
                  <button
                    onClick={() => setRemediated(true)}
                    disabled={remediated}
                    data-testid="btn-remediate-token"
                    className={`font-sans font-bold py-2 px-4 rounded-md transition-all flex items-center gap-2 text-sm
                      ${remediated ? "bg-tw-mist-gray text-tw-onyx-black/35 cursor-not-allowed" : "bg-tw-jade-green hover:bg-[#52825e] text-white shadow-sm"}`}
                  >
                    <i className={remediated ? "ri-check-double-line" : "ri-check-line"} />
                    {remediated ? "Remediated" : "Accept Fix"}
                  </button>
                  <button className="font-sans font-semibold py-2 px-4 rounded-md border border-tw-onyx-black/15 text-tw-onyx-black/60 hover:bg-tw-mist-gray transition-all flex items-center gap-2 text-sm">
                    <i className="ri-chat-1-line" />
                    Add a Comment
                  </button>
                  {remediated && (
                    <span className="text-tw-jade-green text-sm font-sans font-medium ml-1">
                      Token drift resolved. 1 fix applied.
                    </span>
                  )}
                </div>
              </div>

              {/* FINDING 2 — Component Drift */}
              <div className="rounded-lg border border-tw-onyx-black/8 bg-tw-mist-gray/15 overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-tw-onyx-black/6">
                  <div className="flex items-center gap-2">
                    <i className="ri-layout-line text-tw-turmeric-yellow text-lg" />
                    <h4 className="font-sans font-semibold text-tw-onyx-black">Component Drift: Structural Mismatch Detected</h4>
                  </div>
                  <span className="bg-tw-turmeric-yellow text-white px-2 py-0.5 rounded text-[10px] font-bold tracking-wide shrink-0 ml-3">MEDIUM</span>
                </div>

                {/* Expected vs Actual */}
                <div className="grid grid-cols-2 divide-x divide-tw-onyx-black/8 border-b border-tw-onyx-black/6">
                  <div className="px-5 py-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-[10px] font-sans font-bold uppercase tracking-widest text-tw-onyx-black/40">Expected</div>
                      <div className="flex items-center gap-1.5">
                        <i className="ri-palette-line text-tw-amethyst-purple text-xs" />
                        <span className="text-[11px] font-sans font-semibold text-tw-onyx-black/70">Master Design System</span>
                        <span className="bg-tw-amethyst-purple/10 text-tw-amethyst-purple border border-tw-amethyst-purple/20 px-1.5 py-0.5 rounded text-[10px] font-bold">v1.2</span>
                        <button className="w-5 h-5 flex items-center justify-center rounded hover:bg-tw-mist-gray transition-colors" title="Open source">
                          <i className="ri-external-link-line text-tw-onyx-black/35 text-xs" />
                        </button>
                      </div>
                    </div>
                    <div className="text-[11px] font-sans text-tw-onyx-black/45 mb-1">Component name</div>
                    <div className="font-mono text-sm text-tw-onyx-black">{"<Card>"}</div>
                  </div>
                  <div className="px-5 py-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="text-[10px] font-sans font-bold uppercase tracking-widest text-tw-onyx-black/40">Actual</div>
                      <div className="flex items-center gap-1">
                        <span className="bg-tw-turmeric-yellow/10 text-tw-turmeric-yellow border border-tw-turmeric-yellow/20 px-1.5 py-0.5 rounded text-[10px] font-bold">PR #402</span>
                        <span className="text-[11px] font-mono text-tw-onyx-black/50">checkout-component.tsx line 11</span>
                        <button className="w-5 h-5 flex items-center justify-center rounded hover:bg-tw-mist-gray transition-colors" title="Open source">
                          <i className="ri-external-link-line text-tw-onyx-black/35 text-xs" />
                        </button>
                      </div>
                    </div>
                    <div className="text-[11px] font-sans text-tw-onyx-black/45 mb-1">Element found</div>
                    <div className="font-mono text-sm text-tw-turmeric-yellow font-bold">{"<div className=\"custom-wrapper\">"}</div>
                  </div>
                </div>

                {/* Impact */}
                <div className="px-5 py-4 border-b border-tw-onyx-black/6">
                  <div className="text-[10px] font-sans font-bold uppercase tracking-widest text-tw-onyx-black/40 mb-2">Impact</div>
                  <p className="font-sans text-sm text-tw-onyx-black/65 leading-relaxed">
                    This custom wrapper bypasses the standard <code className="bg-tw-mist-gray px-1 rounded font-mono text-xs">{"<Card>"}</code> layout block and omits the required icon variant constraint from the AI/works Design System Component Library.
                  </p>
                </div>

                {/* Recommended Remediation */}
                <div className="px-5 py-4 border-b border-tw-onyx-black/6">
                  <div className="text-[10px] font-sans font-bold uppercase tracking-widest text-tw-onyx-black/40 mb-3">Recommended Remediation</div>
                  <div className="bg-[#1e1e2e] rounded-md p-3 font-mono text-sm text-[#cdd6f4]">
                    <div><span className="text-tw-turmeric-yellow/70 select-none">- </span><span className="text-tw-turmeric-yellow">{'<div key={item.id} className="custom-wrapper">'}</span></div>
                    <div className="mt-1"><span className="text-tw-jade-green/70 select-none">+ </span><span className="text-tw-jade-green">{'<Card key={item.id}>'}</span></div>
                    <div className="text-white/30 mt-1 text-xs pl-3">{'// from @aiworks/design-system'}</div>
                  </div>
                </div>

                {/* Confidence & Detection Metadata */}
                <div className="px-5 py-4 border-b border-tw-onyx-black/6">
                  <div className="text-[10px] font-sans font-bold uppercase tracking-widest text-tw-onyx-black/40 mb-3">Confidence & Detection Metadata</div>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <div className="text-[11px] font-sans text-tw-onyx-black/45 mb-1">Detection Confidence</div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-tw-mist-gray rounded-full overflow-hidden">
                          <div className="h-full bg-tw-jade-green rounded-full" style={{ width: '89%' }} />
                        </div>
                        <span className="font-sans font-bold text-sm text-tw-jade-green shrink-0">89%</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] font-sans text-tw-onyx-black/45 mb-1">Detected By</div>
                      <div className="flex items-center gap-1.5">
                        <i className="ri-robot-line text-tw-sapphire-blue text-sm" />
                        <span className="font-sans font-semibold text-sm text-tw-onyx-black/75">Automated Delivery Agent</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] font-sans text-tw-onyx-black/45 mb-1">Drift Type</div>
                      <div className="flex items-center gap-1 flex-wrap">
                        <span className="bg-tw-turmeric-yellow/10 text-tw-turmeric-yellow border border-tw-turmeric-yellow/20 px-1.5 py-0.5 rounded text-[10px] font-bold">Component Drift</span>
                        <span className="text-tw-onyx-black/30 text-xs">›</span>
                        <span className="bg-tw-onyx-black/5 text-tw-onyx-black/55 px-1.5 py-0.5 rounded text-[10px] font-semibold">Structure</span>
                        <span className="text-tw-onyx-black/30 text-xs">›</span>
                        <span className="bg-tw-onyx-black/5 text-tw-onyx-black/55 px-1.5 py-0.5 rounded text-[10px] font-semibold">Wrapper Bypass</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="px-5 py-4 flex items-center gap-3">
                  <button
                    onClick={() => setRemediatedComponent(true)}
                    disabled={remediatedComponent}
                    data-testid="btn-remediate-component"
                    className={`font-sans font-bold py-2 px-4 rounded-md transition-all flex items-center gap-2 text-sm
                      ${remediatedComponent ? "bg-tw-mist-gray text-tw-onyx-black/35 cursor-not-allowed" : "bg-tw-jade-green hover:bg-[#52825e] text-white shadow-sm"}`}
                  >
                    <i className={remediatedComponent ? "ri-check-double-line" : "ri-check-line"} />
                    {remediatedComponent ? "Remediated" : "Accept Fix"}
                  </button>
                  <button className="font-sans font-semibold py-2 px-4 rounded-md border border-tw-onyx-black/15 text-tw-onyx-black/60 hover:bg-tw-mist-gray transition-all flex items-center gap-2 text-sm">
                    <i className="ri-chat-1-line" />
                    Add a Comment
                  </button>
                  {remediatedComponent && (
                    <span className="text-tw-jade-green text-sm font-sans font-medium ml-1">
                      Component drift resolved. custom-wrapper replaced with Card.
                    </span>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
