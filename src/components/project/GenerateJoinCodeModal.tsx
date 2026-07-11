"use client";

import { useEffect, useState } from "react";
import { Copy, RefreshCw, Share2, X } from "lucide-react";
import { apiFetch } from "@/src/libs/api";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  projectId: number;
}

export default function GenerateJoinCodeModal({
  isOpen,
  onClose,
  projectId,
}: Props) {
  const [joinCode, setJoinCode] = useState("");
  const [expireTime, setExpireTime] = useState("");
  const [loading, setLoading] = useState(false);

  const generateCode = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("accessToken");

      const response = await apiFetch(
        `http://nucleus-prod.eba-si3saynm.ap-south-1.elasticbeanstalk.com/project/joinCode/${projectId}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to generate join code");
      }

      const result = await response.json();

      if (result.status) {
        setJoinCode(result.data.joinCode);
        setExpireTime(result.data.expireTime);
      } else {
      }
    } catch (error) {
      console.error(error);
      alert("Failed to generate join code");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      generateCode();
    } else {
      setJoinCode("");
      setExpireTime("");
    }
  }, [isOpen]);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(joinCode);
    } catch (err) {
      console.error(err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-2xl border border-zinc-800 bg-[#111111] shadow-2xl">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-zinc-800 px-4 sm:px-6 py-4 sm:py-5">
          <div>
            <h2 className="flex items-center gap-2 text-lg sm:text-xl font-semibold text-white">
              <Share2 size={20} />
              Share Project
            </h2>

            <p className="mt-1 text-sm text-zinc-400">
              Invite teammates using the code below.
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 transition hover:bg-zinc-800"
          >
            <X size={18} className="text-zinc-400" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6">
          {loading ? (
            <div className="flex h-36 items-center justify-center">
              <p className="text-zinc-400">Generating join code...</p>
            </div>
          ) : (
            <>
              <div className="rounded-xl border border-zinc-700 bg-zinc-900 p-4 sm:p-6 text-center">
                <p className="mb-2 text-xs uppercase tracking-widest text-zinc-500">
                  Join Code
                </p>

                <h3 className="text-3xl sm:text-4xl font-bold tracking-[0.2em] sm:tracking-[0.3em] text-white break-all">
                  {joinCode}
                </h3>

                {expireTime && (
                  <p className="mt-4 text-sm text-zinc-400">
                    Expires on{" "}
                    {new Date(expireTime).toLocaleString("en-IN", {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={copyCode}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-zinc-700 py-3 text-white transition hover:bg-zinc-800"
                >
                  <Copy size={16} />
                  Copy
                </button>

                <button
                  onClick={generateCode}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-white py-3 font-medium text-black transition hover:bg-zinc-200"
                >
                  <RefreshCw size={16} />
                  Regenerate
                </button>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-end border-t border-zinc-800 px-4 sm:px-6 py-4">
          <button
            onClick={onClose}
            className="rounded-lg border border-zinc-700 px-5 py-2 text-white transition hover:bg-zinc-800"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}