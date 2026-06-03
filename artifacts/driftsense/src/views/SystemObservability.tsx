import React from "react";
import { motion } from "framer-motion";

export function SystemObservability() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="max-w-6xl mx-auto space-y-8 pb-12"
    >
      <header>
        <h2 className="font-serif font-bold text-3xl text-tw-onyx-black mb-2">
          Global Design Health
        </h2>
        <p className="font-sans font-normal text-tw-onyx-black/60">
          Enterprise-wide component and token observability across all connected repositories.
        </p>
      </header>

      {/* METRIC CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            title: "Global Design Compliance Rate",
            value: "68%",
            icon: "ri-pie-chart-line",
            color: "text-tw-turmeric-yellow",
            bg: "bg-tw-turmeric-yellow/10"
          },
          {
            title: "Active Repositories Scanned",
            value: "15 Repositories",
            icon: "ri-git-repository-line",
            color: "text-tw-sapphire-blue",
            bg: "bg-tw-sapphire-blue/10"
          },
          {
            title: "Deprecated V1 Tokens Remaining",
            value: "342 Instances",
            icon: "ri-alert-line",
            color: "text-tw-flamingo-pink",
            bg: "bg-tw-flamingo-pink/10"
          },
          {
            title: "Automated Remediations Applied",
            value: "1,120 Fixes",
            icon: "ri-robot-line",
            color: "text-tw-jade-green",
            bg: "bg-tw-jade-green/10"
          }
        ].map((metric, i) => (
          <div key={i} className="bg-white rounded-xl p-5 shadow-sm border border-tw-onyx-black/5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <h3 className="font-sans font-semibold text-sm text-tw-onyx-black/70 leading-snug pr-4">
                {metric.title}
              </h3>
              <div className={`p-2 rounded-lg ${metric.bg}`}>
                <i className={`${metric.icon} ${metric.color} text-lg`} />
              </div>
            </div>
            <div className={`font-sans font-bold text-2xl ${metric.color}`}>
              {metric.value}
            </div>
          </div>
        ))}
      </div>

      {/* MIGRATION TRACKER */}
      <section className="bg-white rounded-xl p-6 shadow-sm border border-tw-onyx-black/5">
        <div className="mb-6">
          <h3 className="font-serif font-bold text-xl text-tw-onyx-black">
            Design System Migration Tracker
          </h3>
          <p className="font-sans font-normal text-sm text-tw-onyx-black/60 mt-1">
            V1 → V2 Deprecation Progress Across Enterprise
          </p>
        </div>

        <div className="space-y-5">
          {[
            { name: "Customer Experience", v1: 35, v2: 65 },
            { name: "Payment Systems", v1: 20, v2: 80 },
            { name: "Admin & Internal", v1: 55, v2: 45 },
            { name: "Mobile Platform", v1: 10, v2: 90 },
            { name: "Partner Integrations", v1: 70, v2: 30 }
          ].map((domain, i) => (
            <div key={i} className="flex flex-col gap-2">
              <div className="flex justify-between text-sm font-sans">
                <span className="font-semibold text-tw-onyx-black">{domain.name}</span>
                <span className="text-tw-onyx-black/60">
                  <span className="text-tw-flamingo-pink font-medium">{domain.v1}%</span> / <span className="text-tw-jade-green font-medium">{domain.v2}%</span>
                </span>
              </div>
              <div className="h-3 w-full bg-tw-mist-gray rounded-full overflow-hidden flex">
                <div style={{ width: `${domain.v2}%` }} className="bg-tw-jade-green h-full" />
                <div style={{ width: `${domain.v1}%` }} className="bg-tw-flamingo-pink h-full" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-tw-onyx-black/5 flex gap-6 text-sm font-sans font-medium">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-sm bg-tw-jade-green" />
            <span className="text-tw-onyx-black/70">Design System V2 (Active)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-sm bg-tw-flamingo-pink" />
            <span className="text-tw-onyx-black/70">Design System V1 (Deprecated)</span>
          </div>
        </div>
      </section>

      {/* REPOSITORY TABLE */}
      <section className="bg-white rounded-xl shadow-sm border border-tw-onyx-black/5 overflow-hidden">
        <div className="p-6 border-b border-tw-onyx-black/5">
          <h3 className="font-serif font-bold text-xl text-tw-onyx-black">
            Active Repository Drift Status
          </h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left font-sans">
            <thead>
              <tr className="bg-tw-mist-gray/50 text-tw-onyx-black/60 text-sm font-semibold border-b border-tw-onyx-black/5">
                <th className="py-3 px-6">Repo Name</th>
                <th className="py-3 px-6">Active Branch</th>
                <th className="py-3 px-6">Drift Status</th>
                <th className="py-3 px-6">Last Periodic Scan</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {[
                { repo: "customer-onboarding-ui", branch: "feature/auth-redesign", status: "CRITICAL", color: "bg-tw-flamingo-pink", date: "2024-01-15 09:23 UTC" },
                { repo: "payment-gateway-frontend", branch: "main", status: "WARNING", color: "bg-tw-turmeric-yellow", date: "2024-01-15 08:47 UTC" },
                { repo: "admin-dashboard", branch: "feature/v2-migration", status: "COMPLIANT", color: "bg-tw-jade-green", date: "2024-01-15 10:01 UTC" },
                { repo: "partner-portal-ui", branch: "develop", status: "WARNING", color: "bg-tw-turmeric-yellow", date: "2024-01-15 07:30 UTC" }
              ].map((row, i) => (
                <tr key={i} className="border-b border-tw-onyx-black/5 hover:bg-tw-mist-gray/30 transition-colors">
                  <td className="py-4 px-6 font-semibold text-tw-onyx-black">{row.repo}</td>
                  <td className="py-4 px-6 font-mono text-xs text-tw-onyx-black/70 bg-tw-mist-gray/50 rounded inline-block mt-3 ml-6">{row.branch}</td>
                  <td className="py-4 px-6">
                    <span className={`inline-block px-3 py-1 rounded-full text-[11px] font-bold tracking-wider text-white ${row.color}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-tw-onyx-black/60">{row.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </motion.div>
  );
}
