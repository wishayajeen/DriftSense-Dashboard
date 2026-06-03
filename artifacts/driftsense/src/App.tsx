import React, { useState } from "react";
import { Sidebar, TabId } from "./components/Sidebar";
import { SystemObservability } from "./views/SystemObservability";
import { PathToProduction } from "./views/PathToProduction";
import { AnimatePresence } from "framer-motion";

function App() {
  const [activeTab, setActiveTab] = useState<TabId>("observability");

  return (
    <div className="flex h-screen w-full bg-tw-mist-gray overflow-hidden">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="flex-1 h-full overflow-y-auto">
        <div className="p-10 min-h-full">
          <AnimatePresence mode="wait">
            {activeTab === "observability" && <SystemObservability key="observability" />}
            {activeTab === "gate" && <PathToProduction key="gate" />}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

export default App;
