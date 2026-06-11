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
                16 Open • 127 Drifts
              </span>
              <span className="bg-tw-onyx-black/6 text-tw-onyx-black/50 border border-tw-onyx-black/10 px-3 py-1.5 rounded-full text-xs font-semibold">
                199 Closed • 1977 Drifts Resolved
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
                    <span className="font-sans text-xs text-tw-onyx-black/50">PR #402 opened just now by <span className="font-semibold text-tw-onyx-black/70">Jeen</span> • Review required</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <i className="ri-arrow-right-s-line text-tw-onyx-black/25 text-lg group-hover:text-tw-sapphire-blue transition-colors" />
                </div>
              </div>

              {[
                { pr: 401, title: "Refactor checkout button to use semantic token", labelText: "design-system", labelCls: "bg-tw-flamingo-pink/10 text-tw-flamingo-pink border-tw-flamingo-pink/20", tagText: "mobile", tagCls: "bg-tw-sapphire-blue/10 text-tw-sapphire-blue border-tw-sapphire-blue/20", author: "Marco", time: "3 hours ago" },
                { pr: 399, title: "Update nav component spacing — mismatched padding", labelText: "design-system", labelCls: "bg-tw-flamingo-pink/10 text-tw-flamingo-pink border-tw-flamingo-pink/20", tagText: "web", tagCls: "bg-tw-sapphire-blue/10 text-tw-sapphire-blue border-tw-sapphire-blue/20", author: "Sara", time: "5 hours ago" },
                { pr: 397, title: "Replace custom card wrapper with DS Card component", labelText: "", labelCls: "", tagText: "web", tagCls: "bg-tw-sapphire-blue/10 text-tw-sapphire-blue border-tw-sapphire-blue/20", author: "Lena", time: "6 hours ago" },
                { pr: 395, title: "Fix typography scale drift in hero section", labelText: "design-system", labelCls: "bg-tw-flamingo-pink/10 text-tw-flamingo-pink border-tw-flamingo-pink/20", tagText: "web", tagCls: "bg-tw-sapphire-blue/10 text-tw-sapphire-blue border-tw-sapphire-blue/20", author: "Tom", time: "8 hours ago" },
                { pr: 393, title: "Icon variant mismatch in primary action button", labelText: "", labelCls: "", tagText: "mobile", tagCls: "bg-tw-sapphire-blue/10 text-tw-sapphire-blue border-tw-sapphire-blue/20", author: "Priya", time: "10 hours ago" },
                { pr: 391, title: "Primitive color value in alert banner background", labelText: "design-system", labelCls: "bg-tw-flamingo-pink/10 text-tw-flamingo-pink border-tw-flamingo-pink/20", tagText: "web", tagCls: "bg-tw-sapphire-blue/10 text-tw-sapphire-blue border-tw-sapphire-blue/20", author: "Alex", time: "12 hours ago" },
                { pr: 389, title: "Modal overlay opacity out of spec", labelText: "", labelCls: "", tagText: "web", tagCls: "bg-tw-sapphire-blue/10 text-tw-sapphire-blue border-tw-sapphire-blue/20", author: "Dana", time: "yesterday" },
                { pr: 387, title: "Form input border radius non-standard value", labelText: "design-system", labelCls: "bg-tw-flamingo-pink/10 text-tw-flamingo-pink border-tw-flamingo-pink/20", tagText: "web", tagCls: "bg-tw-sapphire-blue/10 text-tw-sapphire-blue border-tw-sapphire-blue/20", author: "Chris", time: "yesterday" },
                { pr: 385, title: "Dropdown menu shadow token bypass detected", labelText: "design-system", labelCls: "bg-tw-flamingo-pink/10 text-tw-flamingo-pink border-tw-flamingo-pink/20", tagText: "mobile", tagCls: "bg-tw-sapphire-blue/10 text-tw-sapphire-blue border-tw-sapphire-blue/20", author: "Jeen", time: "2 days ago" },
                { pr: 383, title: "Tab component uses hardcoded focus ring color", labelText: "", labelCls: "", tagText: "web", tagCls: "bg-tw-sapphire-blue/10 text-tw-sapphire-blue border-tw-sapphire-blue/20", author: "Sofia", time: "2 days ago" },
                { pr: 381, title: "Sidebar link active state deviates from spec", labelText: "design-system", labelCls: "bg-tw-flamingo-pink/10 text-tw-flamingo-pink border-tw-flamingo-pink/20", tagText: "web", tagCls: "bg-tw-sapphire-blue/10 text-tw-sapphire-blue border-tw-sapphire-blue/20", author: "Marco", time: "3 days ago" },
                { pr: 379, title: "Toast notification uses non-semantic error color", labelText: "design-system", labelCls: "bg-tw-flamingo-pink/10 text-tw-flamingo-pink border-tw-flamingo-pink/20", tagText: "web", tagCls: "bg-tw-sapphire-blue/10 text-tw-sapphire-blue border-tw-sapphire-blue/20", author: "Lena", time: "3 days ago" },
                { pr: 377, title: "Badge component structure diverges from DS spec", labelText: "", labelCls: "", tagText: "mobile", tagCls: "bg-tw-sapphire-blue/10 text-tw-sapphire-blue border-tw-sapphire-blue/20", author: "Tom", time: "4 days ago" },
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
                        {labelText && <span className={`${labelCls} border px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide`}>{labelText}</span>}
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
            className="space-y-5"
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

            {/* PR Title */}
            <div>
              <h1 className="font-serif font-bold text-2xl text-tw-onyx-black leading-tight mb-2">
                Update checkout card styling <span className="text-tw-onyx-black/40 font-normal">#402</span>
              </h1>
              <div className="flex items-center gap-2 flex-wrap">
                {remediated && remediatedComponent ? (
                  <span className="bg-tw-onyx-black/8 text-tw-onyx-black/50 border border-tw-onyx-black/12 px-2.5 py-1 rounded-full text-xs font-bold tracking-wide flex items-center gap-1.5">
                    <i className="ri-git-pull-request-line text-xs" />
                    Resolved
                  </span>
                ) : (
                  <span className="bg-tw-jade-green/15 text-tw-jade-green border border-tw-jade-green/30 px-2.5 py-1 rounded-full text-xs font-bold tracking-wide flex items-center gap-1.5">
                    <i className="ri-git-pull-request-line text-xs" />
                    Open
                  </span>
                )}
                <span className="font-sans text-sm text-tw-onyx-black/55">
                  <span className="font-semibold text-tw-onyx-black/80">Jeen</span> wants to merge 2 commits into{" "}
                  <code className="bg-tw-mist-gray px-1.5 py-0.5 rounded text-xs font-mono text-tw-onyx-black/75">main</code>{" "}
                  from{" "}
                  <code className="bg-tw-mist-gray px-1.5 py-0.5 rounded text-xs font-mono text-tw-onyx-black/75">feature/checkout-ui</code>
                </span>
                <i className="ri-file-copy-line text-tw-onyx-black/25 text-sm" />
              </div>
            </div>

            {/* Two-column layout */}
            <div className="grid grid-cols-[1fr_260px] gap-6 items-start">

              {/* Main content */}
              <div className="space-y-4">

                {/* Jeen comment */}
                <div className="bg-white rounded-xl border border-tw-onyx-black/8 overflow-hidden shadow-sm">
                  <div className="flex items-center justify-between px-4 py-3 bg-tw-mist-gray/30 border-b border-tw-onyx-black/6">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-tw-sapphire-blue/10 flex items-center justify-center shrink-0">
                        <i className="ri-user-line text-tw-sapphire-blue text-sm" />
                      </div>
                      <span className="font-sans font-semibold text-sm text-tw-onyx-black">Jeen</span>
                      <span className="font-sans text-xs text-tw-onyx-black/40">commented 3 minutes ago</span>
                    </div>
                    <i className="ri-more-2-line text-tw-onyx-black/30 text-sm" />
                  </div>
                  <div className="px-4 py-4">
                    <p className="font-sans text-sm text-tw-onyx-black/70 mb-2">This PR updates checkout experience to:</p>
                    <ul className="space-y-1 pl-1">
                      {["improve card layout", "update primary button styling", "improve mobile responsiveness"].map((item, i) => (
                        <li key={i} className="flex items-start gap-2 font-sans text-sm text-tw-onyx-black/60">
                          <span className="mt-2 w-1 h-1 rounded-full bg-tw-onyx-black/35 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Commits */}
                <div className="bg-white rounded-xl border border-tw-onyx-black/8 overflow-hidden shadow-sm">
                  <div className="flex items-center gap-2 px-4 py-3 border-b border-tw-onyx-black/6 bg-tw-mist-gray/20">
                    <div className="w-8 h-8 rounded-full bg-tw-sapphire-blue/10 flex items-center justify-center shrink-0">
                      <i className="ri-user-line text-tw-sapphire-blue text-sm" />
                    </div>
                    <span className="font-sans font-semibold text-sm text-tw-onyx-black">Jeen</span>
                    <span className="font-sans text-xs text-tw-onyx-black/40">added 2 commits 5 minutes ago</span>
                  </div>
                  <div className="divide-y divide-tw-onyx-black/5">
                    {[
                      { sha: "a1b2c3d", msg: "feat: update checkout card layout" },
                      { sha: "d4e5f6g", msg: "style: update primary button color" },
                    ].map((commit, i) => (
                      <div key={i} className="flex items-center justify-between px-4 py-2.5">
                        <div className="flex items-center gap-2">
                          <i className="ri-git-commit-line text-tw-onyx-black/30 text-sm" />
                          <span className="font-mono text-xs text-tw-sapphire-blue font-semibold">{commit.sha}</span>
                          <span className="font-sans text-sm text-tw-onyx-black/65">{commit.msg}</span>
                        </div>
                        <span className="flex items-center gap-1 text-tw-jade-green text-[10px] font-bold border border-tw-jade-green/30 bg-tw-jade-green/5 px-2 py-0.5 rounded-full">
                          <i className="ri-checkbox-circle-line text-xs" />
                          Verified
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Review/approval activity — shown when each suggestion is applied */}
                {remediated && (
                  <>
                    <div className="flex items-center gap-3 px-1">
                      <div className="w-8 h-8 rounded-full bg-tw-sapphire-blue/10 flex items-center justify-center shrink-0">
                        <i className="ri-robot-line text-tw-sapphire-blue text-sm" />
                      </div>
                      <span className="font-sans text-sm text-tw-onyx-black/60">
                        <span className="font-semibold text-tw-onyx-black/80">DriftSense</span> requested a review 3 hours ago
                      </span>
                    </div>
                    <div className="flex items-center justify-between px-1">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-tw-jade-green/10 flex items-center justify-center shrink-0">
                          <i className="ri-check-line text-tw-jade-green text-sm" />
                        </div>
                        <span className="font-sans text-sm text-tw-onyx-black/60">
                          <span className="font-semibold text-tw-onyx-black/80">Shunfa</span> approved these suggestions 1 hour ago
                        </span>
                      </div>
                      <button className="font-sans text-xs font-semibold text-tw-onyx-black/50 border border-tw-onyx-black/12 px-3 py-1.5 rounded-md hover:bg-tw-mist-gray transition-colors">
                        View reviewed changes
                      </button>
                    </div>
                  </>
                )}
                {remediatedComponent && (
                  <>
                    <div className="flex items-center gap-3 px-1">
                      <div className="w-8 h-8 rounded-full bg-tw-sapphire-blue/10 flex items-center justify-center shrink-0">
                        <i className="ri-robot-line text-tw-sapphire-blue text-sm" />
                      </div>
                      <span className="font-sans text-sm text-tw-onyx-black/60">
                        <span className="font-semibold text-tw-onyx-black/80">DriftSense</span> requested a review 3 hours ago
                      </span>
                    </div>
                    <div className="flex items-center justify-between px-1">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-tw-jade-green/10 flex items-center justify-center shrink-0">
                          <i className="ri-check-line text-tw-jade-green text-sm" />
                        </div>
                        <span className="font-sans text-sm text-tw-onyx-black/60">
                          <span className="font-semibold text-tw-onyx-black/80">Shunfa</span> approved these suggestions 1 hour ago
                        </span>
                      </div>
                      <button className="font-sans text-xs font-semibold text-tw-onyx-black/50 border border-tw-onyx-black/12 px-3 py-1.5 rounded-md hover:bg-tw-mist-gray transition-colors">
                        View reviewed changes
                      </button>
                    </div>
                  </>
                )}

                {/* DriftSense Validation */}
                <div className="bg-white rounded-xl border border-tw-onyx-black/8 overflow-hidden shadow-sm">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-tw-onyx-black/6">
                    <div className="flex items-center gap-2">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center ${remediated && remediatedComponent ? "bg-tw-jade-green/10" : "bg-tw-flamingo-pink/10"}`}>
                        <i className={`ri-robot-line text-xs ${remediated && remediatedComponent ? "text-tw-jade-green" : "text-tw-flamingo-pink"}`} />
                      </div>
                      <span className="font-sans font-semibold text-sm text-tw-onyx-black">DriftSense Validation</span>
                      {remediated && remediatedComponent ? (
                        <span className="bg-tw-jade-green text-white px-2 py-0.5 rounded text-[10px] font-bold tracking-wide">PASSED</span>
                      ) : (
                        <span className="bg-tw-flamingo-pink text-white px-2 py-0.5 rounded text-[10px] font-bold tracking-wide">FAILED</span>
                      )}
                    </div>
                    {remediated && remediatedComponent ? (
                      <span className="bg-tw-jade-green/10 text-tw-jade-green border border-tw-jade-green/25 px-3 py-1 rounded-md text-xs font-bold">
                        Merge ready
                      </span>
                    ) : (
                      <span className="bg-tw-flamingo-pink/10 text-tw-flamingo-pink border border-tw-flamingo-pink/20 px-3 py-1 rounded-md text-xs font-bold">
                        Merge blocked
                      </span>
                    )}
                  </div>
                  <div className="px-4 py-3 space-y-2">
                    <div className="flex items-center gap-2">
                      {remediated ? (
                        <i className="ri-check-line text-tw-jade-green text-base" />
                      ) : (
                        <i className="ri-close-circle-fill text-tw-flamingo-pink text-base" />
                      )}
                      <span className="font-sans text-sm text-tw-onyx-black/75">
                        {remediated ? "Token Drift Resolved" : "Token Drift"}
                      </span>
                      {!remediated && <span className="font-sans text-xs text-tw-onyx-black/35">(High)</span>}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {remediatedComponent ? (
                          <i className="ri-check-line text-tw-jade-green text-base" />
                        ) : (
                          <i className="ri-close-circle-fill text-tw-turmeric-yellow text-base" />
                        )}
                        <span className="font-sans text-sm text-tw-onyx-black/75">
                          {remediatedComponent ? "Component Drift Resolved" : "Component Drift"}
                        </span>
                        {!remediatedComponent && <span className="font-sans text-xs text-tw-onyx-black/35">(Medium)</span>}
                      </div>
                      <i className="ri-arrow-down-s-line text-tw-onyx-black/30 text-sm" />
                    </div>
                    <p className="font-sans text-xs text-tw-onyx-black/40 pt-1">
                      {remediated && remediatedComponent
                        ? "Pull request is ready to merge. Thread closed."
                        : "Required status checks not satisfied. Merge blocked until all critical violations are resolved."}
                    </p>
                  </div>
                  {/* Code viewer — hidden when both resolved; line 9 shows fix when token resolved */}
                  {!(remediated && remediatedComponent) && (
                    <div className="border-t border-tw-onyx-black/6">
                      <div className="flex items-center gap-2 px-4 py-2 bg-tw-mist-gray/20 border-b border-tw-onyx-black/6">
                        <i className="ri-arrow-down-s-line text-tw-onyx-black/35 text-xs" />
                        <span className="font-mono text-xs text-tw-sapphire-blue font-semibold">checkout-component.tsx</span>
                        <i className="ri-more-2-line text-tw-onyx-black/30 text-xs ml-auto" />
                      </div>
                      <div className="bg-[#1e1e2e] font-mono text-xs text-[#cdd6f4]">
                        {(remediated ? ([
                          { ln: 6, code: "return (", cls: "text-[#cdd6f4]", bg: "" },
                          { ln: 7, code: '  <div className="custom-wrapper p-4 rounded-md border">', cls: "text-tw-turmeric-yellow", bg: "bg-tw-turmeric-yellow/15" },
                          { ln: 8, code: '    <h3 className="text-lg font-semibold mb-2">{item.title}</h3>', cls: "text-[#cdd6f4]", bg: "" },
                          { ln: 9, code: "    <button className=\"btn-primary\" style={{ color: 'var(--color-semantic-primary-default)' }}>Pay Now</button>", cls: "text-tw-jade-green", bg: "bg-tw-jade-green/15" },
                          { ln: 10, code: "  </div>", cls: "text-[#cdd6f4]", bg: "" },
                          { ln: 11, code: ")", cls: "text-[#cdd6f4]", bg: "" },
                        ]) : ([
                          { ln: 6, code: "return (", cls: "text-[#cdd6f4]", bg: "" },
                          { ln: 7, code: '  <div className="custom-wrapper p-4 rounded-md border">', cls: "text-tw-turmeric-yellow", bg: "bg-tw-turmeric-yellow/15" },
                          { ln: 8, code: '    <h3 className="text-lg font-semibold mb-2">{item.title}</h3>', cls: "text-[#cdd6f4]", bg: "" },
                          { ln: 9, code: "    <button className=\"btn-primary\" style={{ color: '#4285F4' }}>Pay Now</button>", cls: "text-tw-flamingo-pink", bg: "bg-tw-flamingo-pink/15" },
                          { ln: 10, code: "  </div>", cls: "text-[#cdd6f4]", bg: "" },
                          { ln: 11, code: ")", cls: "text-[#cdd6f4]", bg: "" },
                        ])).map((line, i) => (
                          <div key={i} className={`flex gap-3 px-3 py-0.5 ${line.bg}`}>
                            <span className="text-white/20 select-none w-4 shrink-0 text-right">{line.ln}</span>
                            <span className={line.cls}>{line.code}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Token Drift AI comment — hidden once suggestion is applied */}
                {!remediated && (
                <div className="bg-white rounded-xl border border-tw-onyx-black/8 overflow-hidden shadow-sm">
                  <div className="flex items-center justify-between px-4 py-3 bg-tw-mist-gray/30 border-b border-tw-onyx-black/6">
                    <div className="flex items-center gap-2 flex-wrap">
                      <div className="w-8 h-8 rounded-full bg-tw-sapphire-blue/10 flex items-center justify-center shrink-0">
                        <i className="ri-robot-line text-tw-sapphire-blue text-sm" />
                      </div>
                      <span className="font-sans font-bold text-sm text-tw-onyx-black">DriftSense</span>
                      <span className="text-tw-onyx-black/25 text-xs">|</span>
                      <span className="font-sans text-xs text-tw-sapphire-blue font-semibold">AI Agent</span>
                      <span className="font-sans text-xs text-tw-onyx-black/40">commented just now</span>
                      <span className="text-tw-onyx-black/20">•</span>
                      <span className="bg-tw-flamingo-pink/10 text-tw-flamingo-pink border border-tw-flamingo-pink/20 px-2 py-0.5 rounded-full text-[10px] font-bold">Token Drift</span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="bg-tw-flamingo-pink text-white px-2 py-0.5 rounded text-[10px] font-bold tracking-wide">High</span>
                      <i className="ri-more-2-line text-tw-onyx-black/30 text-sm" />
                    </div>
                  </div>
                  <div className="px-4 py-4 space-y-4">
                    <p className="font-sans text-sm text-tw-onyx-black/70">Primitive color value bypasses the approved semantic token layer.</p>
                    {/* Expected / Found */}
                    <div className="grid grid-cols-2 border border-tw-onyx-black/8 rounded-lg overflow-hidden">
                      <div className="px-4 py-3 border-r border-tw-onyx-black/8">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-bold uppercase tracking-widest text-tw-onyx-black/40">Expected</span>
                          <div className="flex items-center gap-1">
                            <span className="font-sans text-[11px] text-tw-onyx-black/50 font-semibold">Master Design System</span>
                            <i className="ri-external-link-line text-tw-onyx-black/25 text-xs" />
                          </div>
                        </div>
                        <code className="font-mono text-sm text-tw-onyx-black/75">semantic.primary.default</code>
                      </div>
                      <div className="px-4 py-3">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-bold uppercase tracking-widest text-tw-onyx-black/40">Found</span>
                          <div className="flex items-center gap-1">
                            <span className="font-mono text-[11px] text-tw-onyx-black/50">checkout-component.tsx line 9</span>
                            <i className="ri-external-link-line text-tw-onyx-black/25 text-xs" />
                          </div>
                        </div>
                        <code className="font-mono text-sm text-tw-flamingo-pink font-bold">#4285F4</code>
                      </div>
                    </div>
                    {/* Suggested change */}
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-sans text-xs font-semibold text-tw-onyx-black/55">Suggested change</span>
                        <div className="flex items-center gap-2">
                          <span className="font-sans text-xs text-tw-onyx-black/40">Confidence</span>
                          <div className="w-20 h-1.5 bg-tw-mist-gray rounded-full overflow-hidden">
                            <div className="h-full bg-tw-jade-green rounded-full" style={{ width: "96%" }} />
                          </div>
                          <span className="font-sans font-bold text-xs text-tw-jade-green">96%</span>
                        </div>
                      </div>
                      <p className="font-sans text-xs text-tw-onyx-black/45 mb-3">Reason: Ensures consistent theming and dark-mode support.</p>
                      <div className="rounded-lg overflow-hidden border border-tw-onyx-black/8">
                        <div className="flex items-center gap-2 px-3 py-2 bg-tw-mist-gray/30 border-b border-tw-onyx-black/6">
                          <i className="ri-arrow-down-s-line text-tw-onyx-black/35 text-xs" />
                          <span className="font-mono text-xs text-tw-sapphire-blue font-semibold">checkout-component.tsx</span>
                          <i className="ri-more-2-line text-tw-onyx-black/30 text-xs ml-auto" />
                        </div>
                        <div className="bg-[#1e1e2e] font-mono text-xs">
                          {([
                            { ln: 6, code: "return (", type: "normal" },
                            { ln: 7, code: '  <div className="custom-wrapper p-4 rounded-md border">', type: "normal" },
                            { ln: 8, code: '    <h3 className="text-lg font-semibold mb-2">{item.title}</h3>', type: "normal" },
                            { ln: 9, code: "    <button className=\"btn-primary\" style={{ color: '#4285F4' }}>Pay Now</button>", type: "removed" },
                            { ln: 9, code: "    <button className=\"btn-primary\" style={{ color: 'var(--color-semantic-primary-default)' }}>Pay Now</button>", type: "added" },
                            { ln: 10, code: "  </div>", type: "normal" },
                            { ln: 11, code: ")", type: "normal" },
                          ] as { ln: number; code: string; type: string }[]).map((line, i) => (
                            <div key={i} className={`flex gap-2 px-3 py-0.5 ${line.type === "removed" ? "bg-tw-flamingo-pink/15" : line.type === "added" ? "bg-tw-jade-green/15" : ""}`}>
                              <span className="text-white/20 select-none w-4 shrink-0 text-right">{line.ln}</span>
                              <span className={`select-none shrink-0 w-2 ${line.type === "removed" ? "text-tw-flamingo-pink/70" : line.type === "added" ? "text-tw-jade-green/70" : "text-transparent"}`}>
                                {line.type === "removed" ? "-" : line.type === "added" ? "+" : " "}
                              </span>
                              <span className={line.type === "removed" ? "text-tw-flamingo-pink" : line.type === "added" ? "text-tw-jade-green" : "text-[#cdd6f4]"}>{line.code}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mt-3">
                        <button
                          onClick={() => setRemediated(true)}
                          disabled={remediated}
                          className={`font-sans font-semibold py-1.5 px-4 rounded-md transition-all text-sm
                            ${remediated ? "bg-tw-mist-gray text-tw-onyx-black/35 cursor-not-allowed" : "bg-tw-sapphire-blue hover:bg-tw-sapphire-blue/85 text-white shadow-sm"}`}
                        >
                          {remediated ? "Applied" : "Apply suggestion"}
                        </button>
                        <button className="font-sans font-semibold py-1.5 px-4 rounded-md border border-tw-onyx-black/15 text-tw-onyx-black/55 hover:bg-tw-mist-gray transition-all text-sm">
                          Reply
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                )}

                {/* Component Drift AI comment — hidden once suggestion is applied */}
                {!remediatedComponent && (
                <div className="bg-white rounded-xl border border-tw-onyx-black/8 overflow-hidden shadow-sm">
                  <div className="flex items-center justify-between px-4 py-3 bg-tw-mist-gray/30 border-b border-tw-onyx-black/6">
                    <div className="flex items-center gap-2 flex-wrap">
                      <div className="w-8 h-8 rounded-full bg-tw-sapphire-blue/10 flex items-center justify-center shrink-0">
                        <i className="ri-robot-line text-tw-sapphire-blue text-sm" />
                      </div>
                      <span className="font-sans font-bold text-sm text-tw-onyx-black">DriftSense</span>
                      <span className="text-tw-onyx-black/25 text-xs">|</span>
                      <span className="font-sans text-xs text-tw-sapphire-blue font-semibold">AI Agent</span>
                      <span className="font-sans text-xs text-tw-onyx-black/40">commented just now</span>
                      <span className="text-tw-onyx-black/20">•</span>
                      <span className="bg-tw-turmeric-yellow/10 text-tw-turmeric-yellow border border-tw-turmeric-yellow/20 px-2 py-0.5 rounded-full text-[10px] font-bold">Component Drift</span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="bg-tw-turmeric-yellow text-white px-2 py-0.5 rounded text-[10px] font-bold tracking-wide">Medium</span>
                      <i className="ri-more-2-line text-tw-onyx-black/30 text-sm" />
                    </div>
                  </div>
                  <div className="px-4 py-4 space-y-4">
                    <p className="font-sans text-sm text-tw-onyx-black/70">Custom wrapper detected instead of the correct Card component.</p>
                    {/* Expected / Found */}
                    <div className="grid grid-cols-2 border border-tw-onyx-black/8 rounded-lg overflow-hidden">
                      <div className="px-4 py-3 border-r border-tw-onyx-black/8">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-bold uppercase tracking-widest text-tw-onyx-black/40">Expected</span>
                          <div className="flex items-center gap-1">
                            <span className="font-sans text-[11px] text-tw-onyx-black/50 font-semibold">Master Design System</span>
                            <i className="ri-external-link-line text-tw-onyx-black/25 text-xs" />
                          </div>
                        </div>
                        <code className="font-mono text-sm text-tw-onyx-black/75">{"<card>"}</code>
                      </div>
                      <div className="px-4 py-3">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-bold uppercase tracking-widest text-tw-onyx-black/40">Found</span>
                          <div className="flex items-center gap-1">
                            <span className="font-mono text-[11px] text-tw-onyx-black/50">checkout-component.tsx line 7</span>
                            <i className="ri-external-link-line text-tw-onyx-black/25 text-xs" />
                          </div>
                        </div>
                        <code className="font-mono text-sm text-tw-turmeric-yellow font-bold">{'<div className="custom-wrapper">'}</code>
                      </div>
                    </div>
                    {/* Suggested change */}
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-sans text-xs font-semibold text-tw-onyx-black/55">Suggested change</span>
                        <div className="flex items-center gap-2">
                          <span className="font-sans text-xs text-tw-onyx-black/40">Confidence</span>
                          <div className="w-20 h-1.5 bg-tw-mist-gray rounded-full overflow-hidden">
                            <div className="h-full bg-tw-jade-green rounded-full" style={{ width: "92%" }} />
                          </div>
                          <span className="font-sans font-bold text-xs text-tw-jade-green">92%</span>
                        </div>
                      </div>
                      <p className="font-sans text-xs text-tw-onyx-black/45 mb-3">Reason: Uses correct card component, maintains approved card behavior and accessibility requirements.</p>
                      <div className="rounded-lg overflow-hidden border border-tw-onyx-black/8">
                        <div className="flex items-center gap-2 px-3 py-2 bg-tw-mist-gray/30 border-b border-tw-onyx-black/6">
                          <i className="ri-arrow-down-s-line text-tw-onyx-black/35 text-xs" />
                          <span className="font-mono text-xs text-tw-sapphire-blue font-semibold">checkout-component.tsx</span>
                          <i className="ri-more-2-line text-tw-onyx-black/30 text-xs ml-auto" />
                        </div>
                        <div className="bg-[#1e1e2e] font-mono text-xs">
                          {([
                            { ln: 6, code: "return (", type: "normal" },
                            { ln: 7, code: '  <div className="custom-wrapper p-4 rounded-md border">', type: "removed" },
                            { ln: 7, code: '  <card className="p-4">', type: "added" },
                            { ln: 8, code: '    <h3 className="text-lg font-semibold mb-2">{item.title}</h3>', type: "normal" },
                            { ln: 9, code: "    <button className=\"btn-primary\" style={{ color: '#4285F4' }}>Pay Now</button>", type: "normal" },
                            { ln: 10, code: "  </div>", type: "removed" },
                            { ln: 10, code: "  </card>", type: "added" },
                            { ln: 11, code: ")", type: "normal" },
                          ] as { ln: number; code: string; type: string }[]).map((line, i) => (
                            <div key={i} className={`flex gap-2 px-3 py-0.5 ${line.type === "removed" ? "bg-tw-flamingo-pink/15" : line.type === "added" ? "bg-tw-jade-green/15" : ""}`}>
                              <span className="text-white/20 select-none w-4 shrink-0 text-right">{line.ln}</span>
                              <span className={`select-none shrink-0 w-2 ${line.type === "removed" ? "text-tw-flamingo-pink/70" : line.type === "added" ? "text-tw-jade-green/70" : "text-transparent"}`}>
                                {line.type === "removed" ? "-" : line.type === "added" ? "+" : " "}
                              </span>
                              <span className={line.type === "removed" ? "text-tw-flamingo-pink" : line.type === "added" ? "text-tw-jade-green" : "text-[#cdd6f4]"}>{line.code}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mt-3">
                        <button
                          onClick={() => setRemediatedComponent(true)}
                          disabled={remediatedComponent}
                          className={`font-sans font-semibold py-1.5 px-4 rounded-md transition-all text-sm
                            ${remediatedComponent ? "bg-tw-mist-gray text-tw-onyx-black/35 cursor-not-allowed" : "bg-tw-sapphire-blue hover:bg-tw-sapphire-blue/85 text-white shadow-sm"}`}
                        >
                          {remediatedComponent ? "Applied" : "Apply suggestion"}
                        </button>
                        <button className="font-sans font-semibold py-1.5 px-4 rounded-md border border-tw-onyx-black/15 text-tw-onyx-black/55 hover:bg-tw-mist-gray transition-all text-sm">
                          Reply
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                )}

              </div>

              {/* Sidebar */}
              <div className="bg-white rounded-xl border border-tw-onyx-black/8 overflow-hidden shadow-sm">
                {/* Reviewers */}
                <div className="px-4 py-4 border-b border-tw-onyx-black/6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-sans font-semibold text-sm text-tw-onyx-black">Reviewers</span>
                    <i className="ri-settings-3-line text-tw-onyx-black/25 text-sm" />
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-tw-amethyst-purple/15 flex items-center justify-center">
                      <i className="ri-user-line text-tw-amethyst-purple text-xs" />
                    </div>
                    <span className="font-sans text-sm text-tw-onyx-black/65">Shunfa</span>
                  </div>
                </div>
                {/* Assignees */}
                <div className="px-4 py-4 border-b border-tw-onyx-black/6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-sans font-semibold text-sm text-tw-onyx-black">Assignees</span>
                    <i className="ri-settings-3-line text-tw-onyx-black/25 text-sm" />
                  </div>
                  <span className="font-sans text-sm text-tw-onyx-black/40">No one—assign yourself</span>
                </div>
                {/* Labels */}
                <div className="px-4 py-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-sans font-semibold text-sm text-tw-onyx-black">Labels</span>
                    <i className="ri-settings-3-line text-tw-onyx-black/25 text-sm" />
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="bg-tw-flamingo-pink/10 text-tw-flamingo-pink border border-tw-flamingo-pink/20 px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide">design-system</span>
                    <span className="bg-tw-sapphire-blue/10 text-tw-sapphire-blue border border-tw-sapphire-blue/20 px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide">web</span>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
