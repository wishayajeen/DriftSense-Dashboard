import React from "react";
import { motion } from "framer-motion";

export function SystemObservability() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="max-w-6xl mx-auto space-y-6 pb-12"
    >
      <header>
        <h2 className="font-serif font-bold text-3xl text-tw-onyx-black mb-1">
          Ecosystem Observability Dashboard
        </h2>
        <p className="font-sans font-normal text-tw-onyx-black/55 text-sm">
          Aggregated nightly batch scan telemetry across all enterprise repositories and design sources.
        </p>
      </header>

      <div className="flex items-center gap-1.5 text-xs font-sans text-tw-onyx-black/45">
        <i className="ri-refresh-line text-sm" />
        <span>Last Update: Today • 7:09 AM</span>
      </div>

      {/* ROW 1: EXECUTIVE HEALTH SUMMARY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1 */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-tw-onyx-black/5 hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between mb-3">
            <h3 className="font-sans font-semibold text-xs text-tw-onyx-black/60 leading-snug pr-2 uppercase tracking-wide">Design System Health Score</h3>
            <div className="p-2 rounded-lg bg-tw-jade-green/10 shrink-0">
              <i className="ri-heart-pulse-line text-tw-jade-green text-lg" />
            </div>
          </div>
          <div className="font-sans font-bold text-3xl text-tw-onyx-black">82 <span className="text-lg text-tw-onyx-black/40">/ 100</span></div>
          <div className="mt-2 inline-flex items-center gap-1 bg-tw-jade-green/10 px-2 py-0.5 rounded-full">
            <i className="ri-arrow-up-line text-tw-jade-green text-xs" />
            <span className="text-tw-jade-green text-xs font-sans font-semibold">Healthy +6 this month</span>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-tw-onyx-black/5 hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between mb-3">
            <h3 className="font-sans font-semibold text-xs text-tw-onyx-black/60 leading-snug pr-2 uppercase tracking-wide">Active Drift Backlog</h3>
            <div className="p-2 rounded-lg bg-tw-flamingo-pink/10 shrink-0">
              <i className="ri-error-warning-line text-tw-flamingo-pink text-lg" />
            </div>
          </div>
          <div className="font-sans font-bold text-3xl text-tw-onyx-black">127 <span className="text-base font-normal text-tw-onyx-black/40">Active Drifts</span></div>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <span className="inline-flex items-center gap-1 bg-tw-flamingo-pink text-white px-2 py-0.5 rounded text-[10px] font-bold tracking-wide">Critical: 3</span>
            <span className="inline-flex items-center gap-1 bg-tw-turmeric-yellow text-white px-2 py-0.5 rounded text-[10px] font-bold tracking-wide">High: 14</span>
            <span className="inline-flex items-center gap-1 bg-tw-onyx-black/30 text-white px-2 py-0.5 rounded text-[10px] font-bold tracking-wide">Med: 42</span>
            <span className="inline-flex items-center gap-1 bg-tw-onyx-black/15 text-tw-onyx-black/60 px-2 py-0.5 rounded text-[10px] font-bold tracking-wide">Low: 68</span>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-tw-onyx-black/5 hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between mb-3">
            <h3 className="font-sans font-semibold text-xs text-tw-onyx-black/60 leading-snug pr-2 uppercase tracking-wide">Avg. Time to Resolution</h3>
            <div className="p-2 rounded-lg bg-tw-sapphire-blue/10 shrink-0">
              <i className="ri-time-line text-tw-sapphire-blue text-lg" />
            </div>
          </div>
          <div className="font-sans font-bold text-3xl text-tw-sapphire-blue">4.2 <span className="text-lg font-normal text-tw-onyx-black/40">Days</span></div>
          <p className="mt-2 text-xs font-sans text-tw-onyx-black/50 leading-snug">Optimized vs 14-day baseline</p>
        </div>

        {/* Card 4 */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-tw-onyx-black/5 hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between mb-4">
            <h3 className="font-sans font-semibold text-xs text-tw-onyx-black/60 leading-snug pr-2 uppercase tracking-wide">System Sources</h3>
            <div className="p-2 rounded-lg bg-tw-sapphire-blue/10 shrink-0">
              <i className="ri-database-2-line text-tw-sapphire-blue text-lg" />
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <i className="ri-palette-line text-tw-amethyst-purple text-sm shrink-0" />
                <span className="font-sans font-semibold text-sm text-tw-onyx-black truncate">Master Design System</span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="bg-tw-amethyst-purple/10 text-tw-amethyst-purple border border-tw-amethyst-purple/20 px-1.5 py-0.5 rounded text-[10px] font-bold tracking-wide">v.1.2</span>
                <button className="w-6 h-6 flex items-center justify-center rounded hover:bg-tw-mist-gray transition-colors" title="Open source">
                  <i className="ri-external-link-line text-tw-onyx-black/40 text-xs" />
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <i className="ri-global-line text-tw-sapphire-blue text-sm shrink-0" />
                <span className="font-sans font-semibold text-sm text-tw-onyx-black truncate">TW Website</span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="bg-tw-jade-green/10 text-tw-jade-green border border-tw-jade-green/25 px-1.5 py-0.5 rounded text-[10px] font-bold tracking-wide">PROD</span>
                <button className="w-6 h-6 flex items-center justify-center rounded hover:bg-tw-mist-gray transition-colors" title="Open website">
                  <i className="ri-external-link-line text-tw-onyx-black/40 text-xs" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ROW 2: DRIFT DISTRIBUTION & DEBT ACCUMULATION */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Left: Drift Distribution */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-tw-onyx-black/5">
          <h3 className="font-serif font-bold text-lg text-tw-onyx-black mb-1">Ecosystem Drift Distribution</h3>
          <p className="text-xs font-sans text-tw-onyx-black/50 mb-5">Category breakdown across all scanned repositories</p>

          <div className="space-y-4">
            {[
              { label: "Token Drift", pct: 45, color: "bg-tw-flamingo-pink", count: 65, cross: "Design-to-Code" },
              { label: "Component Drift", pct: 30, color: "bg-tw-turmeric-yellow", count: 42, cross: "Token-to-Code" },
            ].map((item, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-sans font-semibold text-sm text-tw-onyx-black">{item.label}</span>
                  <span className="font-sans font-bold text-sm text-tw-onyx-black">{item.pct}%</span>
                </div>
                <div className="h-2.5 w-full bg-tw-mist-gray rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${item.pct}%` }}
                    transition={{ duration: 0.8, delay: i * 0.15, ease: "easeOut" }}
                    className={`h-full ${item.color} rounded-full`}
                  />
                </div>
                <div className="mt-1 text-[11px] font-sans text-tw-onyx-black/45">
                  {item.cross}: <span className="font-semibold text-tw-onyx-black/60">{item.count} instances</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 pt-4 border-t border-tw-onyx-black/5 grid grid-cols-3 gap-2 text-center">
            <div>
              <div className="font-sans font-bold text-lg text-tw-flamingo-pink">65</div>
              <div className="text-[10px] text-tw-onyx-black/50 font-sans">Design-to-Code</div>
            </div>
            <div>
              <div className="font-sans font-bold text-lg text-tw-turmeric-yellow">42</div>
              <div className="text-[10px] text-tw-onyx-black/50 font-sans">Token-to-Code</div>
            </div>
            <div>
              <div className="font-sans font-bold text-lg text-tw-sapphire-blue">18</div>
              <div className="text-[10px] text-tw-onyx-black/50 font-sans">Docs-to-Code</div>
            </div>
          </div>
        </div>

        {/* Right: Design Debt Accumulation */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-tw-onyx-black/5">
          <h3 className="font-serif font-bold text-lg text-tw-onyx-black mb-1">Design Debt Accumulation Trend</h3>
          <p className="text-xs font-sans text-tw-onyx-black/50 mb-5">Historical backlog growth prior to observability activation</p>

          <div className="flex items-end gap-3 h-36 px-2">
            {[
              { month: "Jan", value: 25 },
              { month: "Feb", value: 40 },
              { month: "Mar", value: 61 },
              { month: "Apr", value: 85 },
              { month: "May", value: 127 },
            ].map((bar, i) => {
              const maxVal = 127;
              const heightPct = (bar.value / maxVal) * 100;
              const isLast = i === 4;
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                  <span className={`text-[11px] font-sans font-bold ${isLast ? "text-tw-flamingo-pink" : "text-tw-onyx-black/50"}`}>
                    {bar.value}
                  </span>
                  <div className="w-full flex items-end" style={{ height: "100px" }}>
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${heightPct}%` }}
                      transition={{ duration: 0.7, delay: i * 0.1, ease: "easeOut" }}
                      className={`w-full rounded-t-md ${isLast ? "bg-tw-flamingo-pink" : "bg-tw-sapphire-blue/40"}`}
                    />
                  </div>
                  <span className="text-[11px] font-sans text-tw-onyx-black/50">{bar.month}</span>
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex items-center gap-2 bg-tw-flamingo-pink/8 border border-tw-flamingo-pink/20 rounded-lg px-3 py-2">
            <i className="ri-arrow-up-line text-tw-flamingo-pink text-sm" />
            <span className="text-xs font-sans font-semibold text-tw-flamingo-pink">Increasing Debt Trend — observability activation recommended</span>
          </div>
        </div>
      </div>

      {/* ROW 3: HIGH-RISK FINDINGS & AI INSIGHTS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Left: High-Risk Alerts */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-tw-onyx-black/5">
          <h3 className="font-serif font-bold text-lg text-tw-onyx-black mb-1">Recent High-Risk Drift Alerts</h3>
          <p className="text-xs font-sans text-tw-onyx-black/50 mb-4">Latest critical and high severity findings</p>

          <div className="space-y-0 divide-y divide-tw-onyx-black/5">
            {[
              { severity: "CRITICAL", color: "bg-tw-flamingo-pink", type: "Token Drift", component: "Button", icon: "ri-coin-line", iconColor: "text-tw-flamingo-pink" },
              { severity: "HIGH", color: "bg-tw-turmeric-yellow", type: "Component Drift", component: "Data Grid", icon: "ri-layout-line", iconColor: "text-tw-turmeric-yellow" },
              { severity: "HIGH", color: "bg-tw-turmeric-yellow", type: "Accessibility Drift", component: "Form Input", icon: "ri-accessibility-line", iconColor: "text-tw-turmeric-yellow" },
            ].map((alert, i) => (
              <div key={i} className="flex items-center gap-4 py-3.5">
                <span className={`${alert.color} text-white px-2 py-0.5 rounded text-[10px] font-bold tracking-wide shrink-0`}>
                  {alert.severity}
                </span>
                <i className={`${alert.icon} ${alert.iconColor} text-base shrink-0`} />
                <div className="flex-1 min-w-0">
                  <div className="font-sans font-semibold text-sm text-tw-onyx-black">{alert.type}</div>
                  <div className="font-sans text-xs text-tw-onyx-black/50">Component: <span className="font-mono text-tw-onyx-black/70">{alert.component}</span></div>
                </div>
                <i className="ri-arrow-right-s-line text-tw-onyx-black/25" />
              </div>
            ))}
          </div>
        </div>

        {/* Right: AI Insights */}
        <div className="bg-tw-wave-blue rounded-xl p-6 border border-tw-sapphire-blue/30 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-tw-sapphire-blue/20 rounded-lg">
              <i className="ri-brain-line text-tw-sapphire-blue text-lg" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-white">AI Emerging Patterns</h3>
              <p className="text-[11px] font-sans text-white/50">Multi-Agent insight synthesis</p>
            </div>
          </div>

          <div className="space-y-3">
            {[
              "38% of new visual drift originates from custom Data Grid variants.",
              "Token drift instances increased 24% after recent rebranding pipeline updates.",
              "Documentation drift is heavily concentrated in legacy onboarding UI components.",
            ].map((insight, i) => (
              <div key={i} className="flex gap-3 bg-white/5 border border-tw-sapphire-blue/20 rounded-lg p-3">
                <div className="mt-0.5 shrink-0 w-1.5 h-1.5 rounded-full bg-tw-sapphire-blue mt-1.5" />
                <p className="font-sans text-sm text-white/80 leading-relaxed">{insight}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-2 text-tw-sapphire-blue/70">
            <i className="ri-time-line text-xs" />
            <span className="text-[11px] font-sans">Last synthesized: nightly batch • 02:14 UTC</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
