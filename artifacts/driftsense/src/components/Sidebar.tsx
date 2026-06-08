import React from "react";

export type TabId = "observability" | "gate";

interface SidebarProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  return (
    <div className="w-[272px] h-screen bg-tw-wave-blue flex flex-col shrink-0 text-white shadow-xl z-10 border-r border-black/10 relative">
      <div className="p-6 pb-5 border-b border-white/10">
        <h1 className="font-sans font-bold text-[22px] tracking-tight text-white leading-tight">
          AI/works™ Control Plane
        </h1>
        <div className="font-sans font-semibold text-tw-sapphire-blue text-xs mt-1 uppercase tracking-widest">
          DriftSense™ Module
        </div>
      </div>

      <nav className="flex-1 py-4 flex flex-col gap-1 px-3">
        <button
          onClick={() => onTabChange("observability")}
          data-testid="tab-observability"
          className={`flex flex-col items-start px-4 py-3 rounded-md transition-all duration-200 w-full text-left group relative
            ${activeTab === "observability"
              ? "bg-white text-tw-wave-blue shadow-sm"
              : "text-white/70 hover:bg-white/10 hover:text-white"
            }
          `}
        >
          {activeTab === "observability" && (
            <div className="absolute left-0 top-2 bottom-2 w-1 bg-tw-sapphire-blue rounded-r-full" />
          )}
          <div className="flex items-center gap-3 w-full">
            <i className={`ri-dashboard-3-line text-lg ${activeTab === "observability" ? "text-tw-sapphire-blue" : "text-white/50 group-hover:text-white/80"}`} />
            <span className="font-sans font-semibold text-[13px] leading-snug">
              Ecosystem Observability
            </span>
          </div>
          <span className={`text-[11px] ml-8 mt-0.5 ${activeTab === "observability" ? "text-tw-wave-blue/55" : "text-white/40 group-hover:text-white/60"}`}>
            Dashboard
          </span>
        </button>

        <button
          onClick={() => onTabChange("gate")}
          data-testid="tab-gate"
          className={`flex flex-col items-start px-4 py-3 rounded-md transition-all duration-200 w-full text-left group relative
            ${activeTab === "gate"
              ? "bg-white text-tw-wave-blue shadow-sm"
              : "text-white/70 hover:bg-white/10 hover:text-white"
            }
          `}
        >
          {activeTab === "gate" && (
            <div className="absolute left-0 top-2 bottom-2 w-1 bg-tw-sapphire-blue rounded-r-full" />
          )}
          <div className="flex items-center gap-3 w-full">
            <i className={`ri-git-pull-request-line text-lg ${activeTab === "gate" ? "text-tw-sapphire-blue" : "text-white/50 group-hover:text-white/80"}`} />
            <span className="font-sans font-semibold text-[13px] leading-snug">
              Spec-to-Code Pipeline Gate
            </span>
          </div>
          <span className={`text-[11px] ml-8 mt-0.5 ${activeTab === "gate" ? "text-tw-wave-blue/55" : "text-white/40 group-hover:text-white/60"}`}>
            PR #402 Guardrail
          </span>
        </button>
      </nav>

      <div className="p-5 mt-auto border-t border-white/10 flex items-center justify-center">
        <div className="flex items-center gap-2 text-tw-jade-green bg-tw-jade-green/10 px-3 py-1.5 rounded-full border border-tw-jade-green/25">
          <i className="ri-shield-check-line text-sm" />
          <span className="text-[11px] font-sans font-semibold tracking-wide">Telemetry State: Policy Aligned</span>
        </div>
      </div>
    </div>
  );
}
