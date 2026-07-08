export default function Sidebar() {
  return (
    <aside className="w-60 bg-[#161616] border-r border-zinc-800 flex flex-col h-screen">
      <div className="p-5 flex-1">
        <div className="mb-8">
          
        </div>

        <nav className="space-y-1">
          <button className="w-full flex items-center gap-3 px-3 py-2 rounded-md bg-zinc-800 text-white">
            <span className="text-sm">Workspaces</span>
          </button>

          <button className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-zinc-400 hover:bg-zinc-900 hover:text-white transition">
            <span className="text-sm">Settings</span>
          </button>

          <button className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-zinc-400 hover:bg-zinc-900 hover:text-white transition">
            <span className="text-sm">Help</span>
          </button>
        </nav>
      </div>

      <div className="border-t border-zinc-800 p-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-zinc-700 flex items-center justify-center text-sm">
            P
          </div>

          <div>
            <p className="text-sm font-medium text-white">
              Prerana
            </p>
            <p className="text-xs text-zinc-500">
              Free Plan
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}