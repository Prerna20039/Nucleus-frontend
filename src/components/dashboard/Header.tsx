"use client";

interface HeaderProps {
  title?: string;

  onActionClick?: () => void;
  onToggleSidebar?: () => void;

  searchPlaceholder?: string;
  actionText?: string;

  showSearch?: boolean;
  showActionButton?: boolean;
}

export default function Header({
  title,
  onActionClick,
  onToggleSidebar,
  searchPlaceholder = "Search...",
  actionText = "Create",
  showSearch = true,
  showActionButton = true,
}: HeaderProps)  {
  return (
    <header className="h-16 border-b border-zinc-800 bg-[#111111] sticky top-0 z-30">
      <div className="h-full px-6 flex items-center justify-between">
        {/* Left */}
        <div className="flex items-center gap-4 flex-1">
          <button
            onClick={onToggleSidebar}
            className="lg:hidden text-zinc-400 hover:text-white"
          >
            ☰
          </button>

          <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-md bg-zinc-800 border border-zinc-700 flex items-center justify-center">
            N
          </div>

          <div>
            <p className="font-semibold text-white">Nucleus</p>

            {title && (
              <p className="text-xs text-zinc-500">
                {title}
              </p>
            )}
          </div>
        </div>

          {showSearch && (
            <div className="hidden md:block max-w-md w-full ml-4">
              <input
                type="text"
                placeholder={searchPlaceholder}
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
          )}
        </div>

        {/* Right */}
        {showActionButton && (
          <button
            onClick={onActionClick}
            className="
              px-4
              py-2
              text-sm
              bg-white
              text-black
              rounded-md
              hover:bg-zinc-200
              transition
            "
          >
            {actionText}
          </button>
        )}
      </div>
    </header>
  );
}