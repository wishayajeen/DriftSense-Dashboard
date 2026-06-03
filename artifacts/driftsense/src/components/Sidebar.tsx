import React from "react";

export type TabId = "observability" | "gate";

interface SidebarProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  return (
    <div className="w-[260px] h-screen bg-tw-wave-blue flex flex-col shrink-0 text-white shadow-xl z-10 border-r border-black/10 relative">
      <div className="p-6 pb-4 border-b border-white/10">
        <h1 className="font-sans font-bold text-2xl tracking-tight text-white leading-tight">
          AI/works™
        </h1>
        <div className="font-sans font-medium text-tw-sapphire-blue text-sm mt-0.5 uppercase tracking-widest">
          DriftSense
        </div>
      </div>

      <nav className="flex-1 py-4 flex flex-col gap-1 px-3">
        <button
          onClick={() => onTabChange("observability")}
          data-testid="tab-observability"
          className={`flex flex-col items-start px-4 py-3 rounded-md transition-all duration-200 w-full text-left group
            ${
              activeTab === "observability"
                ? "bg-white text-tw-wave-blue shadow-sm"
                : "text-white/70 hover:bg-white/10 hover:text-white"
            }
          `}
        >
          <div className="flex items-center gap-3 w-full">
            <i
              className={`ri-dashboard-line text-lg ${
                activeTab === "observability" ? "text-tw-sapphire-blue" : "text-white/50 group-hover:text-white/80"
              }`}
            />
            <span className="font-sans font-semibold text-[15px]">
              System Observability
            </span>
          </div>
          <span
            className={`text-xs ml-8 mt-0.5 ${
              activeTab === "observability" ? "text-tw-wave-blue/60" : "text-white/40 group-hover:text-white/60"
            }`}
          >
            (Global Health)
          </span>
          {activeTab === "observability" && (
            <div className="absolute left-3 w-1 top-3 bottom-3 bg-tw-sapphire-blue rounded-l-md" />
          )}
        </button>

        <button
          onClick={() => onTabChange("gate")}
          data-testid="tab-gate"
          className={`flex flex-col items-start px-4 py-3 rounded-md transition-all duration-200 w-full text-left group relative
            ${
              activeTab === "gate"
                ? "bg-white text-tw-wave-blue shadow-sm"
                : "text-white/70 hover:bg-white/10 hover:text-white"
            }
          `}
        >
          <div className="flex items-center gap-3 w-full">
            <i
              className={`ri-git-pull-request-line text-lg ${
                activeTab === "gate" ? "text-tw-sapphire-blue" : "text-white/50 group-hover:text-white/80"
              }`}
            />
            <span className="font-sans font-semibold text-[15px]">
              Path-to-Production
            </span>
          </div>
          <span
            className={`text-xs ml-8 mt-0.5 ${
              activeTab === "gate" ? "text-tw-wave-blue/60" : "text-white/40 group-hover:text-white/60"
            }`}
          >
            (PR #402 Gate)
          </span>
          {activeTab === "gate" && (
            <div className="absolute left-0 w-1 top-3 bottom-3 bg-tw-sapphire-blue rounded-r-md" />
          )}
        </button>
      </nav>

      <div className="p-5 mt-auto border-t border-white/10 flex items-center justify-center">
        <div className="flex items-center gap-2 text-tw-amethyst-purple bg-tw-amethyst-purple/10 px-3 py-1.5 rounded-full border border-tw-amethyst-purple/20">
          <i className="ri-brain-line text-sm" />
          <span className="text-xs font-sans font-semibold tracking-wide">Powered by Multi-Agent AI</span>
        </div>
      </div>
    </div>
  );
}
