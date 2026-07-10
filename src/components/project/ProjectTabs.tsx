"use client";

import { useState } from "react";

type Tab = "Tasks" | "Members" | "Activity";

export default function ProjectTabs() {
  const [activeTab, setActiveTab] = useState<Tab>("Tasks");

  const tabs: Tab[] = ["Tasks", "Members", "Activity"];

  return (
    <div className="mb-8 border-b border-zinc-800 overflow-x-auto [&::-webkit-scrollbar]:hidden">
      <div className="flex items-center gap-5 sm:gap-8 whitespace-nowrap w-max">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`
              relative
              pb-4
              text-sm
              font-medium
              transition-colors
              ${
                activeTab === tab
                  ? "text-white"
                  : "text-zinc-500 hover:text-zinc-300"
              }
            `}
          >
            {tab}

            {activeTab === tab && (
              <span className="absolute bottom-0 left-0 h-[2px] w-full rounded-full bg-white" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}