"use client";

import { useEffect, useState } from "react";
import {
  X,
  Calendar,
  Flag,
  Users,
  MessageSquare,
  Trash2,
  Loader2,
  ChevronDown,
  Send,
} from "lucide-react";

import {
  getComments,
  addComment,
  deleteComment,
} from "@/src/libs/commentApi";
import { Comment } from "@/src/types/comment";
import { apiFetch } from "@/src/libs/api";

import {
  getTask,
  updateStatus,
  updatePriority,
  updateDates,
  deleteTask,
  assignUser,
  removeUser,
} from "@/src/libs/taskApi";
import { Task } from "@/src/types/task";

interface Member {
  id: number;
  displayName: string;
  email: string;
}

interface Props {
  task: Task;
  onClose: () => void;
  refreshTasks: () => void;
  projectId: number;
}

/* ---------- style maps (Jira / Trello style status + priority chips) ---------- */

const STATUS_STYLES: Record<string, string> = {
  TODO: "bg-zinc-500/15 text-zinc-300 border-zinc-500/30",
  IN_PROGRESS: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  BACKLOG: "bg-purple-500/15 text-purple-400 border-purple-500/30",
  CANCELLED: "bg-red-500/15 text-red-400 border-red-500/30",
  DONE: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
};

const PRIORITY_STYLES: Record<string, string> = {
  LOW: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  MEDIUM: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  HIGH: "bg-rose-500/15 text-rose-400 border-rose-500/30",
};

const AVATAR_COLORS = [
  "bg-indigo-500",
  "bg-teal-500",
  "bg-pink-500",
  "bg-orange-500",
  "bg-sky-500",
  "bg-violet-500",
];

const colorForName = (name: string) => {
  const sum = name.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return AVATAR_COLORS[sum % AVATAR_COLORS.length];
};

const initials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .map((x) => x[0])
    .join("")
    .substring(0, 2)
    .toUpperCase();

export default function TaskDetailsDrawer({
  task,
  onClose,
  refreshTasks,
  projectId,
}: Props) {
  const [taskData, setTaskData] = useState<Task>(task);
  const [loading, setLoading] = useState(true);
  const [savingDates, setSavingDates] = useState(false);
  const [postingComment, setPostingComment] = useState(false);

  const [projectMembers, setProjectMembers] = useState<Member[]>([]);
  const [selectedUser, setSelectedUser] = useState("");
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");

  useEffect(() => {
    (async () => {
      setLoading(true);
      await Promise.all([loadTask(), loadProjectMembers()]);
      setLoading(false);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [task.id]);

  const loadComments = async () => {
    const res = await getComments(task.id);
    if (res.status) setComments(res.data);
  };

  const loadProjectMembers = async () => {
    const token = localStorage.getItem("accessToken");

    const res = await apiFetch(
      `http://nucleus-prod.eba-si3saynm.ap-south-1.elasticbeanstalk.com/project/users/${projectId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const result = await res.json();
    if (result.status) setProjectMembers(result.data);
  };

  const loadTask = async () => {
    const res = await getTask(task.id);
    if (res.status) setTaskData(res.data);
    await loadComments();
  };

  const formatDate = (date?: string) => {
    if (!date) return "--";
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const handleSaveDates = async () => {
    setSavingDates(true);
    await updateDates(task.id, taskData.startDate, taskData.endDate);
    await loadTask();
    refreshTasks();
    setSavingDates(false);
  };

  const handleAddComment = async () => {
    if (!newComment.trim()) return;
    setPostingComment(true);
    await addComment(task.id, newComment);
    setNewComment("");
    await loadComments();
    setPostingComment(false);
  };

  const handleDeleteComment = async (id: number) => {
    const ok = confirm("Delete this comment?");
    if (!ok) return;
    await deleteComment(id);
    await loadComments();
  };

  if (loading) {
    return (
      <>
        <div onClick={onClose} className="fixed inset-0 bg-black/50 z-40" />
        <div className="fixed inset-x-0 bottom-0 top-14 md:inset-y-0 md:right-0 md:left-auto z-50 w-full md:w-[900px] md:max-w-full bg-[#111113] border-t md:border-t-0 md:border-l border-zinc-800 rounded-t-2xl md:rounded-none flex items-center justify-center">
          <div className="flex items-center gap-2 text-zinc-400 text-sm">
            <Loader2 size={16} className="animate-spin" />
            Loading task…
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      {/* Overlay */}
      <div onClick={onClose} className="fixed inset-0 bg-black/50 z-40" />

      {/* Drawer: bottom sheet on mobile, right-side panel from sm up */}
      <div className="fixed inset-x-0 bottom-0 top-14 sm:top-0 sm:right-0 sm:left-auto z-50 h-[calc(100%-3.5rem)] sm:h-screen w-full sm:w-[92vw] md:w-[900px] sm:max-w-full bg-[#111113] border-t sm:border-t-0 sm:border-l border-zinc-800 rounded-t-2xl sm:rounded-none flex flex-col shadow-2xl">
        {/* Drag handle, mobile only */}
        <div className="sm:hidden flex justify-center pt-2.5 pb-1 shrink-0">
          <div className="h-1 w-10 rounded-full bg-zinc-700" />
        </div>

        {/* Header */}
        <div className="border-b border-zinc-800 px-4 sm:px-6 py-4 sm:py-5 flex items-start justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <p className="text-xs text-zinc-500 mb-1.5 font-medium tracking-wide">
              TASK-{task.id}
            </p>
            <h1 className="text-lg sm:text-xl font-semibold text-white leading-snug truncate">
              {taskData.title}
            </h1>
          </div>

          <button
            onClick={onClose}
            className="shrink-0 rounded-md p-1.5 text-zinc-500 hover:text-white hover:bg-zinc-800 transition-colors"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body: two columns on larger screens, stacked + single-scroll on mobile */}
        <div className="flex-1 flex flex-col md:flex-row overflow-y-auto md:overflow-hidden">
          {/* Main column */}
          <div className="flex-1 md:overflow-y-auto px-4 sm:px-6 py-5 sm:py-6 space-y-6 border-b md:border-b-0 md:border-r border-zinc-800">
            {/* Description */}
            <section>
              <h3 className="text-xs font-semibold uppercase tracking-wide text-zinc-500 mb-2">
                Description
              </h3>
              <div className="rounded-lg border border-zinc-800 bg-[#17171a] p-4">
                <p className="text-[13px] text-zinc-300 leading-6 whitespace-pre-wrap">
                  {taskData.description || "No description provided."}
                </p>
              </div>
            </section>

            {/* Comments */}
            <section>
              <h3 className="text-xs font-semibold uppercase tracking-wide text-zinc-500 mb-3 flex items-center gap-1.5">
                <MessageSquare size={13} />
                Comments
                <span className="text-zinc-600 font-normal normal-case">
                  ({comments.length})
                </span>
              </h3>

              <div className="space-y-3">
                {comments.length === 0 && (
                  <p className="text-zinc-600 text-sm">No comments yet.</p>
                )}

                {comments.map((comment: any) => (
                  <div
                    key={comment.id}
                    className="group rounded-lg border border-zinc-800 bg-[#17171a] p-3.5"
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-7 h-7 shrink-0 rounded-full flex items-center justify-center text-[11px] font-semibold text-white ${colorForName(
                          comment.userName || "?"
                        )}`}
                      >
                        {initials(comment.userName || "?")}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-medium text-white">
                            {comment.userName}
                          </span>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="text-[11px] text-zinc-600">
                              {new Date(comment.createdAt).toLocaleString()}
                            </span>
                            <button
                              onClick={() => handleDeleteComment(comment.id)}
                              className="opacity-0 group-hover:opacity-100 text-zinc-600 hover:text-red-400 transition-all"
                              aria-label="Delete comment"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </div>
                        <p className="text-[13px] text-zinc-300 leading-6 mt-1 whitespace-pre-wrap">
                          {comment.message}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Add comment */}
              <div className="mt-4 rounded-lg border border-zinc-800 bg-[#17171a] p-3">
                <textarea
                  rows={3}
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Write a comment…"
                  className="w-full resize-none bg-transparent text-sm text-white placeholder:text-zinc-600 focus:outline-none"
                />
                <div className="flex justify-end mt-2">
                  <button
                    disabled={!newComment.trim() || postingComment}
                    onClick={handleAddComment}
                    className="flex items-center gap-1.5 rounded-md bg-white text-black text-xs font-medium px-3 py-1.5 hover:bg-zinc-200 disabled:opacity-40 disabled:hover:bg-white transition-colors"
                  >
                    {postingComment ? (
                      <Loader2 size={13} className="animate-spin" />
                    ) : (
                      <Send size={13} />
                    )}
                    Comment
                  </button>
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="w-full md:w-[300px] md:shrink-0 md:overflow-y-auto px-4 sm:px-5 py-5 sm:py-6 space-y-6">
            {/* Status */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-zinc-500 mb-2 block">
                Status
              </label>
              <div className="relative">
                <select
                  value={taskData.status}
                  onChange={async (e) => {
                    await updateStatus(task.id, e.target.value);
                    await loadTask();
                    refreshTasks();
                  }}
                  className={`w-full appearance-none rounded-md border px-3 py-2 text-sm font-medium pr-8 cursor-pointer focus:outline-none ${
                    STATUS_STYLES[taskData.status] ?? STATUS_STYLES.TODO
                  }`}
                >
                  <option value="TODO">To do</option>
                  <option value="IN_PROGRESS">In progress</option>
                  <option value="BACKLOG">Backlog</option>
                  <option value="CANCELLED">Cancelled</option>
                  <option value="DONE">Done</option>
                </select>
                <ChevronDown
                  size={14}
                  className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 opacity-60"
                />
              </div>
            </div>

            {/* Priority */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-zinc-500 mb-2 flex items-center gap-1.5">
                <Flag size={12} />
                Priority
              </label>
              <div className="relative">
                <select
                  value={taskData.priority}
                  onChange={async (e) => {
                    await updatePriority(task.id, e.target.value);
                    await loadTask();
                    refreshTasks();
                  }}
                  className={`w-full appearance-none rounded-md border px-3 py-2 text-sm font-medium pr-8 cursor-pointer focus:outline-none ${
                    PRIORITY_STYLES[taskData.priority] ?? PRIORITY_STYLES.LOW
                  }`}
                >
                  <option value="LOW">Low</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="HIGH">High</option>
                </select>
                <ChevronDown
                  size={14}
                  className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 opacity-60"
                />
              </div>
            </div>

            {/* Dates */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-zinc-500 mb-2 flex items-center gap-1.5">
                <Calendar size={12} />
                Timeline
              </label>

              <div className="rounded-md border border-zinc-800 bg-[#17171a] p-3 space-y-2.5">
                <div>
                  <span className="text-[11px] text-zinc-500 block mb-1">
                    Start
                  </span>
                  <input
                    type="datetime-local"
                    value={taskData.startDate?.slice(0, 16) || ""}
                    onChange={(e) =>
                      setTaskData({ ...taskData, startDate: e.target.value })
                    }
                    className="w-full rounded bg-zinc-900 border border-zinc-800 px-2 py-1.5 text-xs text-zinc-200 focus:outline-none focus:border-zinc-600"
                  />
                </div>

                <div>
                  <span className="text-[11px] text-zinc-500 block mb-1">
                    Due
                  </span>
                  <input
                    type="datetime-local"
                    value={taskData.endDate?.slice(0, 16) || ""}
                    onChange={(e) =>
                      setTaskData({ ...taskData, endDate: e.target.value })
                    }
                    className="w-full rounded bg-zinc-900 border border-zinc-800 px-2 py-1.5 text-xs text-zinc-200 focus:outline-none focus:border-zinc-600"
                  />
                </div>

                <div className="flex items-center justify-between text-[11px] text-zinc-600 pt-1">
                  <span>{formatDate(taskData.startDate)}</span>
                  <span>→</span>
                  <span>{formatDate(taskData.endDate)}</span>
                </div>

                <button
                  disabled={savingDates}
                  onClick={handleSaveDates}
                  className="w-full rounded-md bg-zinc-800 text-zinc-200 text-xs font-medium py-1.5 hover:bg-zinc-700 disabled:opacity-50 transition-colors flex items-center justify-center gap-1.5"
                >
                  {savingDates && (
                    <Loader2 size={12} className="animate-spin" />
                  )}
                  Save dates
                </button>
              </div>
            </div>

            {/* Members */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-wide text-zinc-500 mb-2 flex items-center gap-1.5">
                <Users size={12} />
                Assignees
              </label>

              <div className="space-y-2">
                {taskData.assignTo?.length === 0 && (
                  <p className="text-zinc-600 text-xs">No one assigned yet.</p>
                )}

                {taskData.assignTo?.map((member) => (
                  <div
                    key={member.id}
                    className="group flex items-center justify-between rounded-md bg-[#17171a] border border-zinc-800 px-2.5 py-2"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`w-7 h-7 shrink-0 rounded-full flex items-center justify-center text-[11px] font-semibold text-white ${colorForName(
                          member.displayName
                        )}`}
                      >
                        {initials(member.displayName)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-white truncate">
                          {member.displayName}
                        </p>
                        <p className="text-[11px] text-zinc-500 truncate">
                          {member.email}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={async () => {
                        await removeUser(task.id, member.id);
                        await loadTask();
                        refreshTasks();
                      }}
                      className="opacity-0 group-hover:opacity-100 text-zinc-600 hover:text-red-400 transition-all shrink-0"
                      aria-label="Remove member"
                    >
                      <X size={13} />
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-3 flex gap-2">
                <select
                  value={selectedUser}
                  onChange={(e) => setSelectedUser(e.target.value)}
                  className="flex-1 min-w-0 rounded-md bg-zinc-900 border border-zinc-800 px-2 py-1.5 text-xs text-zinc-200 focus:outline-none focus:border-zinc-600"
                >
                  <option value="">Add member…</option>
                  {projectMembers
                    .filter(
                      (m) => !taskData.assignTo?.some((a) => a.id === m.id)
                    )
                    .map((member) => (
                      <option key={member.id} value={member.id}>
                        {member.displayName}
                      </option>
                    ))}
                </select>

                <button
                  disabled={!selectedUser}
                  onClick={async () => {
                    if (!selectedUser) return;
                    await assignUser(task.id, Number(selectedUser));
                    setSelectedUser("");
                    await loadTask();
                    refreshTasks();
                  }}
                  className="rounded-md bg-white text-black text-xs font-medium px-3 py-1.5 hover:bg-zinc-200 disabled:opacity-40 disabled:hover:bg-white transition-colors"
                >
                  Add
                </button>
              </div>
            </div>

            {/* Danger zone */}
            <div className="pt-4 border-t border-zinc-800">
              <button
                onClick={async () => {
                  const ok = confirm("Delete this task? This can't be undone.");
                  if (!ok) return;
                  await deleteTask(task.id);
                  refreshTasks();
                  onClose();
                }}
                className="w-full flex items-center justify-center gap-1.5 rounded-md border border-red-900/50 text-red-400 text-xs font-medium py-2 hover:bg-red-500/10 transition-colors"
              >
                <Trash2 size={13} />
                Delete task
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}