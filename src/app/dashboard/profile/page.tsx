"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Pencil, LogOut, Loader2 } from "lucide-react";
import { apiFetch } from "@/src/libs/api";


import Sidebar from "@/src/components/dashboard/Sidebar";
import Header from "@/src/components/dashboard/Header";

export default function ProfilePage() {
  const router = useRouter();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    apiFetchProfile();
  }, []);

  const apiFetchProfile = async () => {
    setLoading(true);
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
        setFname(result.data.fname || "");
        setLname(result.data.lname || "");
        setDisplayName(result.data.displayName || "");
        setEmail(result.data.email || "");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!profile) return;

    setSaving(true);
    try {
      const token = localStorage.getItem("accessToken");

      const response = await apiFetch(
        `http://nucleus-prod.eba-si3saynm.ap-south-1.elasticbeanstalk.com/profile/${profile.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            fname,
            lname,
            displayName,
            email,
          }),
        }
      );

      const result = await response.json();

      if (response.ok && result.status) {
        setProfile(result.data ?? { ...profile, fname, lname, displayName, email });

        // Keep the sidebar's cached display name in sync
        const cachedUser = JSON.parse(localStorage.getItem("user") || "{}");
        localStorage.setItem(
          "user",
          JSON.stringify({ ...cachedUser, displayName })
        );

        setIsEditing(false);
      } 
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleCancelEdit = () => {
    setFname(profile?.fname || "");
    setLname(profile?.lname || "");
    setDisplayName(profile?.displayName || "");
    setEmail(profile?.email || "");
    setIsEditing(false);
  };

  const handleSignOut = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");
    router.push("/auth/login");
  };

  return (
    <div className="flex h-screen bg-[#111111] text-white overflow-hidden">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar isOpen={false} onClose={() => {}} />
      </div>

      {/* Mobile Sidebar */}
      <div className="lg:hidden">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      </div>

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header
          title="Profile"
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        />

        <main className="flex-1 overflow-y-auto">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            <div className="mb-8">
              <h1 className="text-xl sm:text-2xl font-semibold tracking-tight">
                Profile
              </h1>
              <p className="text-sm text-zinc-500 mt-1">
                Manage your personal details.
              </p>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-24 text-zinc-500">
                <Loader2 className="w-5 h-5 animate-spin mr-2" />
                Loading profile...
              </div>
            ) : !profile ? (
              <div className="bg-[#181818] border border-zinc-800 rounded-xl p-8 text-center text-zinc-500">
                Couldn&apos;t load your profile. Try refreshing the page.
              </div>
            ) : (
              <div className="space-y-6">
                {/* Identity Card */}
                <div className="bg-[#181818] border border-zinc-800 rounded-xl p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-6">
                    <div className="w-20 h-20 rounded-full bg-white text-black flex items-center justify-center text-2xl font-semibold flex-shrink-0 mx-auto sm:mx-0">
                      {profile.displayName?.charAt(0)?.toUpperCase() || "U"}
                    </div>

                    <div className="flex-1 text-center sm:text-left min-w-0">
                      <p className="text-lg font-semibold text-white truncate">
                        {profile.displayName}
                      </p>
                      <p className="text-sm text-zinc-500 truncate">
                        {profile.email}
                      </p>
                    </div>

                    {!isEditing && (
                      <button
                        onClick={() => setIsEditing(true)}
                        className="flex items-center justify-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-medium rounded-lg transition-colors flex-shrink-0"
                      >
                        <Pencil size={14} />
                        Edit profile
                      </button>
                    )}
                  </div>
                </div>

                {/* Details Card */}
                <div className="bg-[#181818] border border-zinc-800 rounded-xl p-6 sm:p-8">
                  <h2 className="text-sm font-semibold text-zinc-300 mb-5">
                    Personal details
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-zinc-400">
                        First name
                      </label>
                      <input
                        type="text"
                        value={fname}
                        disabled={!isEditing}
                        onChange={(e) => setFname(e.target.value)}
                        className="w-full px-4 py-2.5 bg-[#141414] border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-zinc-400">
                        Last name
                      </label>
                      <input
                        type="text"
                        value={lname}
                        disabled={!isEditing}
                        onChange={(e) => setLname(e.target.value)}
                        className="w-full px-4 py-2.5 bg-[#141414] border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-zinc-400">
                        Display name
                      </label>
                      <input
                        type="text"
                        value={displayName}
                        disabled={!isEditing}
                        onChange={(e) => setDisplayName(e.target.value)}
                        className="w-full px-4 py-2.5 bg-[#141414] border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-sm font-medium text-zinc-400">
                        Email address
                      </label>
                      <input
                        type="email"
                        value={email}
                        disabled={!isEditing}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-2.5 bg-[#141414] border border-zinc-700 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                      />
                    </div>
                  </div>

                  {isEditing && (
                    <div className="flex flex-col sm:flex-row gap-3 mt-6">
                      <button
                        onClick={handleSave}
                        disabled={saving}
                        className="flex items-center justify-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-60"
                      >
                        {saving && <Loader2 size={14} className="animate-spin" />}
                        {saving ? "Saving..." : "Save changes"}
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        disabled={saving}
                        className="px-5 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-60"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>

                {/* Sign Out Card */}
                <div className="bg-[#181818] border border-zinc-800 rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h2 className="text-sm font-semibold text-zinc-300">
                      Sign out
                    </h2>
                    <p className="text-sm text-zinc-500 mt-1">
                      You&apos;ll need to sign in again to access your workspaces.
                    </p>
                  </div>
                  <button
                    onClick={handleSignOut}
                    className="flex items-center justify-center gap-2 px-5 py-2.5 bg-red-950/50 hover:bg-red-950 border border-red-900/60 text-red-400 text-sm font-medium rounded-lg transition-colors flex-shrink-0"
                  >
                    <LogOut size={14} />
                    Sign out
                  </button>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}