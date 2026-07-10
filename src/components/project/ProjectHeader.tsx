"use client";

import { useState } from "react";

interface HeaderProps {
  onCreateWorkspace: () => void;
  onToggleSidebar?: () => void;
  onShareProject: () => void;
  onMembersClick?: () => void;
  title?: string;
  buttonText?: string;
}


export default function Header({
  onCreateWorkspace,
  onToggleSidebar,
  onShareProject,
  onMembersClick,
  title,
  buttonText,
}: HeaderProps) {
  return (
    <header className="h-16 border-b border-zinc-800 bg-[#111111] sticky top-0 z-30">
      <div className="h-full px-3 sm:px-6 flex items-center justify-between gap-3">
        {/* Left */}
        <div className="flex items-center gap-2 sm:gap-4 flex-1 min-w-0">
          <button
            onClick={onToggleSidebar}
            className="lg:hidden text-zinc-400 hover:text-white shrink-0"
          >
            ☰
          </button>

          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="w-8 h-8 shrink-0 rounded-md bg-zinc-800 border border-zinc-700 flex items-center justify-center">
              {title ? title.charAt(0).toUpperCase() : "N"}
            </div>

            <span className="font-semibold text-white truncate">
              {title ?? "Nucleus"}
            </span>
          </div>

          <div className="hidden md:block max-w-md w-full ml-4">
            <input
              type="text"
              placeholder="Search..."
              className="
                w-full
                bg-[#181818]
                border
                border-zinc-800
                rounded-md
                px-4
                py-2
                text-sm
                text-white
                placeholder:text-zinc-500
                focus:outline-none
                focus:border-zinc-700
              "
            />
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto shrink-0 [&::-webkit-scrollbar]:hidden">
          {onMembersClick && (
    <button
      onClick={onMembersClick}
      className="
        shrink-0
        whitespace-nowrap
        px-3
        sm:px-4
        py-1.5
        sm:py-2
        text-xs
        sm:text-sm
        rounded-md
        border
        border-zinc-700
        bg-zinc-900
        text-white
        hover:bg-zinc-800
        transition
      "
    >
      Members
    </button>
  )}
        <button
          onClick={onShareProject}
          className="
            shrink-0
            whitespace-nowrap
            px-3
            sm:px-4
            py-1.5
            sm:py-2
            text-xs
            sm:text-sm
            rounded-md
            border
            border-zinc-700
            bg-zinc-900
            text-white
            hover:bg-zinc-800
            transition
          "
        >
          Share Project
        </button>

        <button
          onClick={onCreateWorkspace}
          className="
            shrink-0
            whitespace-nowrap
            px-3
            sm:px-4
            py-1.5
            sm:py-2
            text-xs
            sm:text-sm
            bg-white
            text-black
            rounded-md
            hover:bg-zinc-200
            transition
          "
        >
          {buttonText ?? "Create Workspace"}
        </button>
      </div>
      </div>
    </header>
  );
}