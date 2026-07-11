"use client";
import { useEffect, useState } from "react";
import { apiFetch } from "@/src/libs/api";
interface Member {
    id: number;
    displayName: string;
    email: string;
}

interface Props {
    members: Member[];
    projectId: number;
    onClose: () => void;
    onMemberRemoved: () => void;
}

export default function MembersModal({
    members,
    projectId,
    onClose,
    onMemberRemoved,
}: Props) {

    const [memberList, setMemberList] = useState(members);

    useEffect(() => {
    setMemberList(members);
    }, [members]);
    const removeMember = async (userId: number) => {
  const confirmed = window.confirm(
    "Remove this user from the project?"
  );

  if (!confirmed) return;

  try {
    const token = localStorage.getItem("accessToken");

    const response = await apiFetch(
      `http://nucleus-prod.eba-si3saynm.ap-south-1.elasticbeanstalk.com/project/${projectId}/removeUser/${userId}`,
      {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const result = await response.json();

    if (response.ok && result.status) {
      setMemberList((prev) =>
        prev.filter((member) => member.id !== userId)
      );

      onMemberRemoved();
    } else {
    }
  } catch (err) {
    console.error(err);
  }
};
    return (
        <>
            <div
                className="fixed inset-0 bg-black/70 z-40"
                onClick={onClose}
            />

            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">

                <div className="w-full max-w-[500px] max-h-[85vh] flex flex-col rounded-xl bg-zinc-950 border border-zinc-800">

                    <div className="flex justify-between items-center p-4 sm:p-6 border-b border-zinc-800 shrink-0">

                        <h2 className="text-lg sm:text-xl font-semibold text-white">
                            Project Members
                        </h2>

                        <button onClick={onClose}>
                            ✕
                        </button>

                    </div>

                    <div className="p-4 sm:p-6 space-y-4 overflow-y-auto">

                        {members.map(member => (

                            <div
                                key={member.id}
                                className="flex justify-between items-center gap-3"
                            >

                                <div className="min-w-0">

                                    <p className="text-white truncate">
                                        {member.displayName}
                                    </p>

                                    <p className="text-sm text-zinc-500 truncate">
                                        {member.email}
                                    </p>

                                </div>

                                <button
                                    className="text-red-500 hover:text-red-400 shrink-0"
                                    onClick={() => removeMember(member.id)}
                                >
                                    Remove
                                </button>

                            </div>

                        ))}

                    </div>

                </div>

            </div>
        </>
    );
}