import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function PathToProduction() {
  const [analysisState, setAnalysisState] = useState<"idle" | "processing" | "complete">("idle");
  const [logs, setLogs] = useState<string[]>([]);
  const [remediated, setRemediated] = useState(false);
  const [remediatedComponent, setRemediatedComponent] = useState(false);
  const [remediatedDocs, setRemediatedDocs] = useState(false);

  const processingLogs = [
    "[INFO] Ingesting UX Design Choices from AI/works Super Spec...",
    "[SCANNING] Multi-Agent Engine analyzing Token Drift...",
    "[SCANNING] Multi-Agent Engine analyzing Component Drift...",
    "[SCANNING] Multi-Agent Engine analyzing Documentation Drift...",
    "[SUCCESS] Analysis completed in 0.84 seconds with 94.2% confidence."
  ];

  const handleTriggerAnalysis = () => {
    setAnalysisState("processing");
    setLogs([]);
    
    // Sequence the logs
    processingLogs.forEach((log, index) => {
      setTimeout(() => {
        setLogs(prev => [...prev, log]);
      }, 700 * (index + 1));
    });

    // Complete after sequence
    setTimeout(() => {
      setAnalysisState("complete");
    }, 700 * processingLogs.length + 500);
  };

  const handleRemediate = () => {
    setRemediated(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="max-w-6xl mx-auto space-y-6 pb-12"
    >
      {/* HEADER */}
      <div className="bg-white rounded-xl p-5 shadow-sm border border-tw-onyx-black/5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-tw-sapphire-blue/10 flex items-center justify-center">
            <i className="ri-git-pull-request-line text-tw-sapphire-blue text-xl" />
          </div>
          <div>
            <h2 className="font-sans font-bold text-xl text-tw-onyx-black">
              Pull Request #402
            </h2>
            <p className="font-sans text-sm text-tw-onyx-black/60">
              Feature / Checkout Page Enhancements
            </p>
          </div>
        </div>
        <div className="flex flex-col items-end gap-2">
          <span className="font-sans text-xs text-tw-onyx-black/50">
            Opened by: <span className="font-mono text-tw-onyx-black/70 bg-tw-mist-gray px-1.5 py-0.5 rounded">engineering-agent[bot]</span>
          </span>
          <span className="bg-tw-turmeric-yellow/10 text-tw-turmeric-yellow border border-tw-turmeric-yellow/20 px-3 py-1 rounded-full text-xs font-bold tracking-wide">
            2 Files Changed
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        {/* CODE DIFF PANEL */}
        <div className="bg-[#1e1e2e] rounded-xl shadow-lg border border-tw-onyx-black/10 overflow-hidden relative">
          
          {/* CTA Button overlay */}
          {analysisState === "idle" && (
            <div className="absolute top-4 right-4 z-10">
              <button
                onClick={handleTriggerAnalysis}
                data-testid="btn-trigger-analysis"
                className="bg-tw-sapphire-blue hover:bg-[#3d8c97] text-white font-sans font-bold py-2 px-5 rounded-lg shadow-md transition-all flex items-center gap-2 transform hover:scale-[1.02] active:scale-95"
              >
                <i className="ri-scan-line text-lg" />
                Trigger AI Drift Analysis Gate
              </button>
            </div>
          )}

          <div className="bg-[#181825] px-4 py-3 flex items-center gap-3 border-b border-white/10">
            <i className="ri-file-copy-line text-white/50" />
            <span className="font-mono text-sm text-white/80">checkout-component.tsx</span>
          </div>
          
          <div className="p-4 font-mono text-sm text-[#cdd6f4] leading-relaxed overflow-x-auto whitespace-pre">
            <div className="table w-full">
              {[
                { no: "1", code: "import React from 'react';" },
                { no: "2", code: "" },
                { no: "3", code: "const CheckoutSummary = ({ items, total }) => {" },
                { no: "4", code: "  return (" },
                { no: "5", code: "    <div style={{" },
                { no: "6", code: "      padding: '23px',", highlight: "warning" },
                { no: "7", code: "      backgroundColor: '#f9fafb'," },
                { no: "8", code: "    }}>" },
                { no: "9", 
                  code: remediated 
                    ? "      <div style={{ color: var(--tw-brand-sapphire) }}>" 
                    : "      <div style={{ color: '#3b82f6' }}>", 
                  highlight: remediated ? "success" : "danger" 
                },
                { no: "10", code: "        {items.map(item => (" },
                { no: "11", 
                  code: remediatedComponent
                    ? "          <Card key={item.id}>"
                    : "          <div key={item.id} className=\"custom-wrapper\">",
                  highlight: remediatedComponent ? "success" : "warning"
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
              ].map((line, i) => (
                <div key={i} className={`table-row ${
                  line.highlight === 'danger' ? 'bg-[#311c22] border-l-2 border-tw-flamingo-pink' :
                  line.highlight === 'warning' ? 'bg-[#2a241b] border-l-2 border-tw-turmeric-yellow' :
                  line.highlight === 'success' ? 'bg-[#1b2b22] border-l-2 border-tw-jade-green' :
                  'border-l-2 border-transparent'
                }`}>
                  <div className="table-cell px-4 py-0.5 text-white/30 text-right w-12 select-none border-r border-white/10 mr-4">
                    {line.no}
                  </div>
                  <div className="table-cell px-4 py-0.5 pl-6">
                    {line.highlight === 'danger' && <span className="text-tw-flamingo-pink select-none">- </span>}
                    {line.highlight === 'success' && <span className="text-tw-jade-green select-none">+ </span>}
                    <span className={
                      line.highlight === 'danger' ? 'text-tw-flamingo-pink' :
                      line.highlight === 'success' ? 'text-tw-jade-green' :
                      line.highlight === 'warning' ? 'text-tw-turmeric-yellow' : ''
                    }>{line.code}</span>
                    {line.highlight === 'danger' && !remediated && <span className="text-tw-flamingo-pink/60 ml-8 text-xs italic">← unapproved raw hex primitive</span>}
                    {line.highlight === 'warning' && line.no === "6" && <span className="text-tw-turmeric-yellow/60 ml-8 text-xs italic">← non-standard scale value</span>}
                    {line.highlight === 'warning' && line.no === "11" && !remediatedComponent && <span className="text-tw-turmeric-yellow/60 ml-8 text-xs italic">← unapproved layout wrapper</span>}
                    {line.highlight === 'success' && line.no === "11" && remediatedComponent && <span className="text-tw-jade-green/60 ml-8 text-xs italic">← replaced with approved Card component</span>}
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
              className="bg-[#0d1117] rounded-xl p-5 border border-tw-amethyst-purple/30 shadow-lg"
            >
              <div className="flex items-center gap-3 mb-4 text-tw-amethyst-purple font-mono font-bold">
                <i className="ri-loader-4-line animate-spin text-xl" />
                <span className="animate-pulse">Multi-Agent Drift Analysis Engine</span>
              </div>
              <div className="font-mono text-sm space-y-2 text-tw-amethyst-purple/80">
                {logs.map((log, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                  >
                    {log}
                  </motion.div>
                ))}
                <div className="animate-pulse mt-2 inline-block w-2 h-4 bg-tw-amethyst-purple/80" />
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
              className="bg-white rounded-xl shadow-md border-l-4 border-l-tw-sapphire-blue border-y border-r border-y-tw-onyx-black/5 border-r-tw-onyx-black/5 overflow-hidden"
            >
              <div className="p-4 bg-tw-mist-gray/30 border-b border-tw-onyx-black/5 flex items-center gap-3">
                <i className="ri-robot-line text-tw-sapphire-blue text-xl" />
                <div>
                  <h3 className="font-sans font-bold text-tw-onyx-black">DriftSense Analysis Report</h3>
                  <p className="text-xs text-tw-onyx-black/50 font-sans">
                    Automated analysis by AI/works Multi-Agent Engine • PR #402 • Just now
                  </p>
                </div>
              </div>

              <div className="p-5 space-y-6">
                {/* FINDING 1 */}
                <div className="bg-tw-mist-gray/20 rounded-lg p-5 border border-tw-onyx-black/5">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <i className="ri-coin-line text-tw-flamingo-pink text-lg" />
                      <h4 className="font-sans font-semibold text-tw-onyx-black">Token Drift: Hardcoded Color Primitive Detected</h4>
                    </div>
                    <span className="bg-tw-flamingo-pink text-white px-2 py-0.5 rounded text-[10px] font-bold tracking-wide">CRITICAL</span>
                  </div>
                  <p className="font-sans text-sm text-tw-onyx-black/70 mb-4 leading-relaxed">
                    A raw hex color value '#3b82f6' was found on line 8 of checkout-component.tsx. This violates the AI/works Design Token Specification — all color values must reference approved semantic tokens.
                  </p>
                  <div className="bg-[#1e1e2e] rounded-md p-3 font-mono text-sm text-[#cdd6f4] mb-4">
                    <div className="text-tw-flamingo-pink/80">- <span className="text-[#cdd6f4]">color: '#3b82f6'</span></div>
                    <div className="text-tw-jade-green/80 mt-1">+ <span className="text-[#cdd6f4]">color: var(--tw-brand-sapphire)</span></div>
                  </div>
                  
                  <button
                    onClick={handleRemediate}
                    disabled={remediated}
                    data-testid="btn-remediate"
                    className={`font-sans font-bold py-2 px-4 rounded-md transition-all flex items-center gap-2 text-sm
                      ${remediated 
                        ? "bg-tw-mist-gray text-tw-onyx-black/40 cursor-not-allowed" 
                        : "bg-tw-jade-green hover:bg-[#52825e] text-white shadow-sm"
                      }
                    `}
                  >
                    <i className={remediated ? "ri-check-double-line" : "ri-check-line"} />
                    {remediated ? "Remediated" : "Accept & Remediate Fix"}
                  </button>
                  {remediated && (
                    <span className="ml-3 text-tw-jade-green text-sm font-sans font-medium animate-in fade-in">
                      Token drift remediated. 1 fix applied.
                    </span>
                  )}
                </div>

                {/* FINDING 2 */}
                <div className="bg-tw-mist-gray/20 rounded-lg p-5 border border-tw-onyx-black/5">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <i className="ri-layout-line text-tw-turmeric-yellow text-lg" />
                      <h4 className="font-sans font-semibold text-tw-onyx-black">Component Drift: Unapproved Structural Wrapper Detected</h4>
                    </div>
                    <span className="bg-tw-turmeric-yellow text-white px-2 py-0.5 rounded text-[10px] font-bold tracking-wide">WARNING</span>
                  </div>
                  <p className="font-sans text-sm text-tw-onyx-black/70 mb-4 leading-relaxed">
                    A custom 'custom-wrapper' div was created on line 11 instead of using the standard &lt;Card&gt; layout block from the AI/works Design System Component Library. Custom structural wrappers break layout consistency and prevent automated style propagation across the enterprise.
                  </p>
                  <div className="bg-[#1e1e2e] rounded-md p-3 font-mono text-sm text-[#cdd6f4] mb-4">
                    <div className="text-tw-turmeric-yellow/80">- <span className="text-[#cdd6f4]">{'<div key={item.id} className="custom-wrapper">'}</span></div>
                    <div className="text-tw-jade-green/80 mt-1">+ <span className="text-[#cdd6f4]">{'<Card key={item.id}>'}</span></div>
                    <div className="text-tw-jade-green/50 mt-1 text-xs pl-2">{'// from @aiworks/design-system'}</div>
                  </div>
                  <button
                    onClick={() => setRemediatedComponent(true)}
                    disabled={remediatedComponent}
                    data-testid="btn-remediate-component"
                    className={`font-sans font-bold py-2 px-4 rounded-md transition-all flex items-center gap-2 text-sm
                      ${remediatedComponent
                        ? "bg-tw-mist-gray text-tw-onyx-black/40 cursor-not-allowed"
                        : "bg-tw-jade-green hover:bg-[#52825e] text-white shadow-sm"
                      }
                    `}
                  >
                    <i className={remediatedComponent ? "ri-check-double-line" : "ri-check-line"} />
                    {remediatedComponent ? "Remediated" : "Accept & Remediate Fix"}
                  </button>
                  {remediatedComponent && (
                    <span className="ml-3 text-tw-jade-green text-sm font-sans font-medium">
                      Component drift remediated. custom-wrapper replaced with Card.
                    </span>
                  )}
                </div>

                {/* FINDING 3 */}
                <div className="bg-tw-mist-gray/20 rounded-lg p-5 border border-tw-onyx-black/5">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <i className="ri-book-open-line text-tw-sapphire-blue text-lg" />
                      <h4 className="font-sans font-semibold text-tw-onyx-black">Documentation Drift: Component Missing from References</h4>
                    </div>
                    <span className="bg-tw-sapphire-blue text-white px-2 py-0.5 rounded text-[10px] font-bold tracking-wide">INFO</span>
                  </div>
                  <p className="font-sans text-sm text-tw-onyx-black/70 mb-4 leading-relaxed">
                    The CheckoutSummary component variations are not documented in the centralized Storybook design reference file. All new components must be registered in the AI/works Component Registry before merging to production.
                  </p>
                  <div className="bg-[#1e1e2e] rounded-md p-3 font-mono text-sm text-[#cdd6f4] mb-4">
                    <div className="text-tw-jade-green/80">+ <span className="text-[#cdd6f4]">{'// packages/storybook/src/CheckoutSummary.stories.tsx'}</span></div>
                    <div className="text-tw-jade-green/80 mt-1">+ <span className="text-[#cdd6f4]">{"import { CheckoutSummary } from '../components/CheckoutSummary';"}</span></div>
                    <div className="text-tw-jade-green/80 mt-1">+ <span className="text-[#cdd6f4]">{"export default { title: 'Commerce/CheckoutSummary', component: CheckoutSummary };"}</span></div>
                    <div className="text-tw-jade-green/80 mt-1">+ <span className="text-[#cdd6f4]">{"export const Default = () => <CheckoutSummary items={[]} total={0} />;"}</span></div>
                  </div>
                  <button
                    onClick={() => setRemediatedDocs(true)}
                    disabled={remediatedDocs}
                    data-testid="btn-remediate-docs"
                    className={`font-sans font-bold py-2 px-4 rounded-md transition-all flex items-center gap-2 text-sm
                      ${remediatedDocs
                        ? "bg-tw-mist-gray text-tw-onyx-black/40 cursor-not-allowed"
                        : "bg-tw-jade-green hover:bg-[#52825e] text-white shadow-sm"
                      }
                    `}
                  >
                    <i className={remediatedDocs ? "ri-check-double-line" : "ri-check-line"} />
                    {remediatedDocs ? "Remediated" : "Accept & Remediate Fix"}
                  </button>
                  {remediatedDocs && (
                    <span className="ml-3 text-tw-jade-green text-sm font-sans font-medium">
                      Documentation drift remediated. Story file registered in Component Registry.
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </motion.div>
  );
}
