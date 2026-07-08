"use client";

import { useEffect, useState } from "react";

type Status = "TODO" | "IN_PROGRESS" | "REVIEW" | "DONE";

type Priority = "LOW" | "MEDIUM" | "HIGH";

interface User {
  id: number;
  displayName: string;
  email: string;
}

interface Props {
  projectId: number;
  onClose: () => void;
}

export default function CreateTaskModal({
  projectId,
  onClose,
}: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [status, setStatus] = useState<Status>("TODO");
  const [priority, setPriority] = useState<Priority>("MEDIUM");

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [users, setUsers] = useState<User[]>([]);
  const [selectedUsers, setSelectedUsers] = useState<number[]>([]);

  const [image, setImage] = useState<File | null>(null);

  const [loadingUsers, setLoadingUsers] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchProjectUsers();
  }, []);

  const fetchProjectUsers = async () => {
  try {
    const token = localStorage.getItem("accessToken");

    const response = await fetch(
      `http://nucleus-prod.eba-si3saynm.ap-south-1.elasticbeanstalk.com/project/users/${projectId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const result = await response.json();

    if (response.ok) {
      setUsers(result.data);
    } else {
      console.error(result.message);
    }
  } catch (err) {
    console.error(err);
  }
};

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      alert("Task title is required");
      return;
    }

    setLoading(true);

    try {
      const token = localStorage.getItem("accessToken");

      const formData = new FormData();

      formData.append(
        "task",
        JSON.stringify({
          title,
          description,
          status,
          priority,
          startDate,
          endDate,
          img: "",
          project_id: projectId,
          assignTo: selectedUsers,
        })
      );

      if (image) {
        formData.append("img", image);
      }

      const response = await fetch(
        "http://nucleus-prod.eba-si3saynm.ap-south-1.elasticbeanstalk.com/task/add",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      const result = await response.json();

      if (response.ok) {
        alert("Task created successfully");
        onClose();
        window.location.reload();
      } else {
        alert(result.message || "Failed to create task");
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/70"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
        <div
          onClick={(e) => e.stopPropagation()}
          className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-zinc-800 bg-[#111111] shadow-2xl"
        >
          {/* Header */}
          <div className="border-b border-zinc-800 px-6 py-5">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-lg font-semibold text-white">
                  Create Task
                </h2>

                <p className="mt-1 text-sm text-zinc-500">
                  Add a new task to this project.
                </p>
              </div>

              <button
                onClick={onClose}
                className="text-zinc-500 hover:text-white"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Body */}
          <form
            onSubmit={handleSubmit}
            className="flex-1 space-y-5 overflow-y-auto p-6"
          >
            {/* Title */}
            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-300">
                Task Title
              </label>

              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Implement Refresh Token Flow"
                className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-3 text-white focus:border-zinc-700 focus:outline-none"
              />
            </div>

            {/* Description */}
            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-300">
                Description
              </label>

              <textarea
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the task..."
                className="w-full resize-none rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-3 text-white focus:border-zinc-700 focus:outline-none"
              />
            </div>

            {/* Status + Priority */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-2 block text-sm text-zinc-300">
                  Status
                </label>

                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as Status)}
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-3 text-white"
                >
                  <option value="TODO">TODO</option>
                  <option value="IN_PROGRESS">IN PROGRESS</option>
                  <option value="REVIEW">REVIEW</option>
                  <option value="DONE">DONE</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-zinc-300">
                  Priority
                </label>

                <select
                  value={priority}
                  onChange={(e) =>
                    setPriority(e.target.value as Priority)
                  }
                  className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-4 py-3 text-white"
                >
                  <option value="LOW">LOW</option>
                  <option value="MEDIUM">MEDIUM</option>
                  <option value="HIGH">HIGH</option>
                </select>
              </div>
            </div>

            {/* Dates */}
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
  {/* Start Date */}
  <div>
    <label className="mb-2 block text-sm font-medium text-zinc-300">
      Start Date
    </label>

    <input
      type="datetime-local"
      value={startDate}
      onChange={(e) => setStartDate(e.target.value)}
      className="
        w-full
        rounded-xl
        border
        border-zinc-800
        bg-[#181818]
        px-4
        py-3
        text-white
        outline-none
        transition
        focus:border-white
        focus:ring-1
        focus:ring-white
      "
    />
  </div>

  {/* End Date */}
  <div>
    <label className="mb-2 block text-sm font-medium text-zinc-300">
      End Date
    </label>

    <input
      type="datetime-local"
      value={endDate}
      onChange={(e) => setEndDate(e.target.value)}
      className="
        w-full
        rounded-xl
        border
        border-zinc-800
        bg-[#181818]
        px-4
        py-3
        text-white
        outline-none
        transition
        focus:border-white
        focus:ring-1
        focus:ring-white
      "
    />
  </div>
</div>

            {/* Assign Users */}
            <div>
            <label className="mb-3 block text-sm font-medium text-zinc-300">
                Assign Users
            </label>

            <div className="space-y-2 rounded-lg border border-zinc-800 bg-zinc-950 p-3 max-h-44 overflow-y-auto">
                {users.length === 0 && (
                <p className="text-sm text-zinc-500">
                    No users found.
                </p>
                )}

                {users.map((user) => (
                <label
                    key={user.id}
                    className="flex items-center justify-between rounded-md px-3 py-2 hover:bg-zinc-900 cursor-pointer"
                >
                    <div>
                    <p className="text-white text-sm">
                        {user.displayName}
                    </p>

                    <p className="text-xs text-zinc-500">
                        {user.email}
                    </p>
                    </div>

                    <input
                    type="checkbox"
                    checked={selectedUsers.includes(user.id)}
                    onChange={(e) => {
                        if (e.target.checked) {
                        setSelectedUsers([
                            ...selectedUsers,
                            user.id,
                        ]);
                        } else {
                        setSelectedUsers(
                            selectedUsers.filter(
                            (id) => id !== user.id
                            )
                        );
                        }
                    }}
                    className="h-4 w-4 accent-white"
                    />
                </label>
                ))}
            </div>
            </div>

            {/* Attachment */}
            <div>
              <label className="mb-2 block text-sm text-zinc-300">
                Attachment
              </label>

              <input
                type="file"
                onChange={(e) =>
                  setImage(
                    e.target.files ? e.target.files[0] : null
                  )
                }
                className="text-white"
              />
            </div>

            {/* Footer */}
            <div className="flex justify-end gap-3 border-t border-zinc-800 pt-5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-zinc-400 hover:text-white"
              >
                Cancel
              </button>

              <button
                disabled={loading}
                className="rounded-lg bg-white px-5 py-2 font-medium text-black hover:bg-zinc-200 disabled:opacity-50"
              >
                {loading ? "Creating..." : "Create Task"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}