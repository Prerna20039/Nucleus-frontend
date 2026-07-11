"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/src/libs/api";

import { X } from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({
  isOpen,
  onClose,
}: SidebarProps) {
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    apiFetchProfile();
  }, []);

  const apiFetchProfile = async () => {
    try {
      const token = localStorage.getItem("accessToken");

      const user = JSON.parse(localStorage.getItem("user") || "{}");

      const response = await apiFetch(
        `http://nucleus-prod.eba-si3saynm.ap-south-1.elasticbeanstalk.com/profile/${user.id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const result = await response.json();

      if (result.status) {
        setProfile(result.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleProfileClick = () => {
    onClose();
    router.push("/dashboard/profile");
  };

  return (
    <>
      {/* Mobile Overlay */}

      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
        />
      )}

      {/* Sidebar */}

      <aside
        className={`
        fixed lg:static
        top-0 left-0
        z-50
        h-screen
        w-60
        bg-[#161616]
        border-r
        border-zinc-800
        flex
        flex-col
        transform
        transition-transform
        duration-300
        ${
          isOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }
      `}
      >
        {/* Header */}

        <div className="flex items-center justify-between p-5 border-b border-zinc-800">

          <h2 className="text-white font-semibold">
            Nucleus
          </h2>

          {/* Close Button */}

          <button
            onClick={onClose}
            className="lg:hidden text-zinc-400 hover:text-white"
          >
            <X size={20} />
          </button>

        </div>

        {/* Menu */}

        <div className="p-5 flex-1">

          <nav className="space-y-1">

            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-md bg-zinc-800 text-white">
              Workspaces
            </button>

            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-zinc-400 hover:bg-zinc-900 hover:text-white">
              Settings
            </button>

            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-zinc-400 hover:bg-zinc-900 hover:text-white">
              Help
            </button>

          </nav>

        </div>

        {/* User */}

        <div className="border-t border-zinc-800 p-4">

          <button
            onClick={handleProfileClick}
            className="w-full flex items-center gap-3 rounded-lg p-2 hover:bg-zinc-800 transition"
          >

            <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center font-semibold flex-shrink-0">
              {profile?.displayName?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <div className="flex-1 text-left min-w-0">

              <p className="text-sm font-medium text-white truncate">
                {profile?.displayName || "Loading..."}
              </p>

              <p className="text-xs text-zinc-500 truncate">
                {profile?.email}
              </p>

            </div>

          </button>

        </div>

      </aside>
    </>
  );
}