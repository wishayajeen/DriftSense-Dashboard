import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function PathToProduction() {
  const [analysisState, setAnalysisState] = useState<"idle" | "processing" | "complete">("idle");
  const [logs, setLogs] = useState<string[]>([]);
  const [remediated, setRemediated] = useState(false);
  const [remediatedComponent, setRemediatedComponent] = useState(false);
  const [remediatedDocs, setRemediatedDocs] = useState(false);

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

  const diffLines = [
    { no: "1",  code: "import React from 'react';" },
    { no: "2",  code: "" },
    { no: "3",  code: "const CheckoutSummary = ({ items, total }) => {" },
    { no: "4",  code: "  return (" },
    { no: "5",  code: "    <div style={{" },
    { no: "6",  code: "      padding: '23px',", highlight: "warning" as const },
    { no: "7",  code: "      backgroundColor: '#f9fafb'," },
    { no: "8",  code: "    }}>" },
    {
      no: "9",
      code: remediated
        ? "      <div style={{ color: var(--color-semantic-primary-default) }}>"
        : "      <div style={{ color: '#4285F4'; // Error: Primitive value used directly",
      highlight: (remediated ? "success" : "danger") as "success" | "danger",
    },
    { no: "10", code: "        {items.map(item => (" },
    {
      no: "11",
      code: remediatedComponent
        ? "          <Card key={item.id}>"
        : "          <div key={item.id} className=\"custom-wrapper\">",
      highlight: (remediatedComponent ? "success" : "warning") as "success" | "warning",
    },
    { no: "12", code: "            <span>{item.name}</span>" },
    { no: "13", code: "            <span>{item.price}</span>" },
    { no: "14", code: "          </div>" },
    { no: "15", code: "        ))}" },
    { no: "16", code: "      </div>" },
    { no: "17", code: "      <div className=\"checkout-total\">" },
    { no: "18", code: "        Total: {total}" },
    { no: "19", code: "      </div>" },
    { no: "20", code: "    </div>" },
    { no: "21", code: "  );" },
    { no: "22", code: "};" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="max-w-6xl mx-auto space-y-6 pb-12"
    >
      {/* CONTEXT HEADER */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-tw-onyx-black/5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-tw-sapphire-blue/10 flex items-center justify-center shrink-0">
            <i className="ri-git-pull-request-line text-tw-sapphire-blue text-xl" />
          </div>
          <div>
            <h2 className="font-sans font-bold text-xl text-tw-onyx-black leading-tight">
              AI/works™ Spec-to-Code Guardrail Check <span className="text-tw-onyx-black/40 font-normal">/ PR #402</span>
            </h2>
            <p className="font-sans text-sm text-tw-onyx-black/50 mt-0.5">
              Triggered by <span className="font-mono text-tw-onyx-black/70 bg-tw-mist-gray px-1.5 py-0.5 rounded text-xs">Automated Delivery Agent</span>
            </p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
          <span className="bg-tw-turmeric-yellow/10 text-tw-turmeric-yellow border border-tw-turmeric-yellow/20 px-3 py-1 rounded-full text-xs font-bold tracking-wide">
            2 Files Changed
          </span>
          <span className="text-xs font-sans text-tw-onyx-black/40">checkout-component.tsx</span>
        </div>
      </div>

      {/* CODE DIFF PANEL */}
      <div className="bg-[#1e1e2e] rounded-xl shadow-lg border border-tw-onyx-black/10 overflow-hidden relative">
        {analysisState === "idle" && (
          <div className="absolute top-4 right-4 z-10">
            <button
              onClick={handleTriggerAnalysis}
              data-testid="btn-trigger-analysis"
              className="bg-tw-sapphire-blue hover:bg-[#3d8c97] text-white font-sans font-bold py-2.5 px-5 rounded-lg shadow-md transition-all flex items-center gap-2 hover:scale-[1.02] active:scale-95"
            >
              <i className="ri-scan-line text-lg" />
              Trigger AI Drift Validation
            </button>
          </div>
        )}

        <div className="bg-[#181825] px-4 py-3 flex items-center gap-3 border-b border-white/10">
          <i className="ri-file-copy-line text-white/40 text-sm" />
          <span className="font-mono text-sm text-white/75">checkout-component.tsx</span>
          {analysisState === "complete" && (
            <span className="ml-auto flex items-center gap-1.5 bg-tw-flamingo-pink/15 text-tw-flamingo-pink text-[11px] font-bold px-2 py-0.5 rounded-full border border-tw-flamingo-pink/25">
              <i className="ri-error-warning-line" />
              3 violations detected
            </span>
          )}
        </div>

        <div className="p-4 font-mono text-sm text-[#cdd6f4] leading-relaxed overflow-x-auto whitespace-pre">
          <div className="table w-full">
            {diffLines.map((line, i) => (
              <div key={i} className={`table-row ${
                line.highlight === "danger"  ? "bg-[#311c22] border-l-2 border-tw-flamingo-pink" :
                line.highlight === "warning" ? "bg-[#2a241b] border-l-2 border-tw-turmeric-yellow" :
                line.highlight === "success" ? "bg-[#1b2b22] border-l-2 border-tw-jade-green" :
                "border-l-2 border-transparent"
              }`}>
                <div className="table-cell px-4 py-0.5 text-white/25 text-right w-10 select-none border-r border-white/8">
                  {line.no}
                </div>
                <div className="table-cell px-4 py-0.5 pl-5">
                  {line.highlight === "danger"  && <span className="text-tw-flamingo-pink select-none">- </span>}
                  {line.highlight === "success" && <span className="text-tw-jade-green select-none">+ </span>}
                  <span className={
                    line.highlight === "danger"  ? "text-tw-flamingo-pink" :
                    line.highlight === "success" ? "text-tw-jade-green" :
                    line.highlight === "warning" ? "text-tw-turmeric-yellow" : ""
                  }>{line.code}</span>
                  {line.highlight === "danger" && !remediated && <span className="text-tw-flamingo-pink/50 ml-6 text-xs italic" />}
                  {line.highlight === "warning" && line.no === "6" && <span className="text-tw-turmeric-yellow/50 ml-6 text-xs italic">← non-standard spacing value</span>}
                  {line.highlight === "warning" && line.no === "11" && !remediatedComponent && <span className="text-tw-turmeric-yellow/50 ml-6 text-xs italic">← unapproved layout wrapper</span>}
                  {line.highlight === "success" && line.no === "11" && remediatedComponent && <span className="text-tw-jade-green/50 ml-6 text-xs italic">← replaced with approved Card</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* PROCESSING TERMINAL */}
      <AnimatePresence>
        {analysisState === "processing" && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-[#0d1117] rounded-xl p-5 border border-tw-amethyst-purple/30 shadow-lg overflow-hidden"
          >
            <div className="flex items-center gap-3 mb-4 text-tw-amethyst-purple font-mono font-bold">
              <i className="ri-loader-4-line animate-spin text-xl" />
              <span className="animate-pulse">Multi-Agent Drift Validation Engine — Running</span>
            </div>
            <div className="font-mono text-sm space-y-2 text-tw-amethyst-purple/80">
              {logs.map((log, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }}>
                  {log}
                </motion.div>
              ))}
              <div className="animate-pulse inline-block w-2 h-4 bg-tw-amethyst-purple/70 mt-1" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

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
              <div className="rounded-lg p-5 border border-tw-onyx-black/6 bg-tw-mist-gray/15">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <i className="ri-coin-line text-tw-flamingo-pink text-lg" />
                    <h4 className="font-sans font-semibold text-tw-onyx-black">Token Drift: Primitive Color Value Detected</h4>
                  </div>
                  <span className="bg-tw-flamingo-pink text-white px-2 py-0.5 rounded text-[10px] font-bold tracking-wide shrink-0 ml-3">HIGH SEVERITY</span>
                </div>
                <p className="font-sans text-sm text-tw-onyx-black/65 mb-4 leading-relaxed">
                  Primitive color <code className="bg-tw-mist-gray px-1 rounded font-mono text-xs">#4285F4</code> is used directly on line 9 of checkout-component.tsx instead of a design token configuration. This violates the AI/works Token Specification — all color values must reference approved semantic tokens.
                </p>
                <div className="bg-[#1e1e2e] rounded-md p-3 font-mono text-sm text-[#cdd6f4] mb-4">
                  <div><span className="text-tw-flamingo-pink/70">-</span> <span className="text-tw-flamingo-pink">{"color: '#4285F4'; // Error: Primitive value used directly"}</span></div>
                  <div className="mt-1"><span className="text-tw-jade-green/70">+</span> <span className="text-tw-jade-green">{"color: var(--color-semantic-primary-default);"}</span></div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setRemediated(true)}
                    disabled={remediated}
                    data-testid="btn-remediate-token"
                    className={`font-sans font-bold py-2 px-4 rounded-md transition-all flex items-center gap-2 text-sm
                      ${remediated ? "bg-tw-mist-gray text-tw-onyx-black/35 cursor-not-allowed" : "bg-tw-jade-green hover:bg-[#52825e] text-white shadow-sm"}`}
                  >
                    <i className={remediated ? "ri-check-double-line" : "ri-check-line"} />
                    {remediated ? "Remediated" : "Accept & Auto-Remediate Fix"}
                  </button>
                  {remediated && (
                    <span className="text-tw-jade-green text-sm font-sans font-medium">
                      Token drift resolved. 1 fix applied.
                    </span>
                  )}
                </div>
              </div>

              {/* FINDING 2 — Component Drift */}
              <div className="rounded-lg p-5 border border-tw-onyx-black/6 bg-tw-mist-gray/15">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <i className="ri-layout-line text-tw-turmeric-yellow text-lg" />
                    <h4 className="font-sans font-semibold text-tw-onyx-black">Component Drift: Structural Mismatch Detected</h4>
                  </div>
                  <span className="bg-tw-turmeric-yellow text-white px-2 py-0.5 rounded text-[10px] font-bold tracking-wide shrink-0 ml-3">MEDIUM SEVERITY</span>
                </div>
                <p className="font-sans text-sm text-tw-onyx-black/65 mb-4 leading-relaxed">
                  Structural mismatch detected on custom element. The <code className="bg-tw-mist-gray px-1 rounded font-mono text-xs">custom-wrapper</code> div on line 11 bypasses the standard <code className="bg-tw-mist-gray px-1 rounded font-mono text-xs">&lt;Card&gt;</code> layout block — the Button wrapper is missing its required icon variant constraint from the AI/works Design System Component Library.
                </p>
                <div className="bg-[#1e1e2e] rounded-md p-3 font-mono text-sm text-[#cdd6f4] mb-4">
                  <div><span className="text-tw-turmeric-yellow/70">-</span> <span className="text-tw-turmeric-yellow">{'<div key={item.id} className="custom-wrapper">'}</span></div>
                  <div className="mt-1"><span className="text-tw-jade-green/70">+</span> <span className="text-tw-jade-green">{'<Card key={item.id}>'}</span></div>
                  <div className="text-white/30 mt-1 text-xs pl-3">{'// from @aiworks/design-system'}</div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setRemediatedComponent(true)}
                    disabled={remediatedComponent}
                    data-testid="btn-remediate-component"
                    className={`font-sans font-bold py-2 px-4 rounded-md transition-all flex items-center gap-2 text-sm
                      ${remediatedComponent ? "bg-tw-mist-gray text-tw-onyx-black/35 cursor-not-allowed" : "bg-tw-jade-green hover:bg-[#52825e] text-white shadow-sm"}`}
                  >
                    <i className={remediatedComponent ? "ri-check-double-line" : "ri-check-line"} />
                    {remediatedComponent ? "Remediated" : "Accept & Auto-Remediate Fix"}
                  </button>
                  {remediatedComponent && (
                    <span className="text-tw-jade-green text-sm font-sans font-medium">
                      Component drift resolved. custom-wrapper replaced with Card.
                    </span>
                  )}
                </div>
              </div>

              {/* FINDING 3 — Documentation Drift */}
              <div className="rounded-lg p-5 border border-tw-onyx-black/6 bg-tw-mist-gray/15">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <i className="ri-book-open-line text-tw-sapphire-blue text-lg" />
                    <h4 className="font-sans font-semibold text-tw-onyx-black">Documentation Drift: Missing Storybook Reference</h4>
                  </div>
                  <span className="bg-tw-sapphire-blue text-white px-2 py-0.5 rounded text-[10px] font-bold tracking-wide shrink-0 ml-3">LOW SEVERITY</span>
                </div>
                <p className="font-sans text-sm text-tw-onyx-black/65 mb-4 leading-relaxed">
                  The implemented <code className="bg-tw-mist-gray px-1 rounded font-mono text-xs">CheckoutSummary</code> component variant is currently missing from the corresponding Storybook reference files. All new component variants must be registered in the AI/works Component Registry before merging to production.
                </p>
                <div className="bg-[#1e1e2e] rounded-md p-3 font-mono text-sm text-[#cdd6f4] mb-4">
                  <div><span className="text-tw-jade-green/70">+</span> <span className="text-tw-jade-green">{'// packages/storybook/src/CheckoutSummary.stories.tsx'}</span></div>
                  <div className="mt-1"><span className="text-tw-jade-green/70">+</span> <span className="text-tw-jade-green">{"import { CheckoutSummary } from '../components/CheckoutSummary';"}</span></div>
                  <div className="mt-1"><span className="text-tw-jade-green/70">+</span> <span className="text-tw-jade-green">{"export default { title: 'Commerce/CheckoutSummary', component: CheckoutSummary };"}</span></div>
                  <div className="mt-1"><span className="text-tw-jade-green/70">+</span> <span className="text-tw-jade-green">{"export const Default = () => <CheckoutSummary items={[]} total={0} />;"}</span></div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setRemediatedDocs(true)}
                    disabled={remediatedDocs}
                    data-testid="btn-remediate-docs"
                    className={`font-sans font-bold py-2 px-4 rounded-md transition-all flex items-center gap-2 text-sm
                      ${remediatedDocs ? "bg-tw-mist-gray text-tw-onyx-black/35 cursor-not-allowed" : "bg-tw-jade-green hover:bg-[#52825e] text-white shadow-sm"}`}
                  >
                    <i className={remediatedDocs ? "ri-check-double-line" : "ri-check-line"} />
                    {remediatedDocs ? "Remediated" : "Accept & Auto-Remediate Fix"}
                  </button>
                  {remediatedDocs && (
                    <span className="text-tw-jade-green text-sm font-sans font-medium">
                      Documentation drift resolved. Story registered in Component Registry.
                    </span>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
