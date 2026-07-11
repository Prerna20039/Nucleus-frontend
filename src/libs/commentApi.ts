import { apiFetch } from "./api";
const API =
  "http://nucleus-prod.eba-si3saynm.ap-south-1.elasticbeanstalk.com";

const token = () => localStorage.getItem("accessToken");

export async function getComments(taskId: number) {
  const res = await apiFetch(`${API}/comment/getByTask/${taskId}`, {
    headers: {
      Authorization: `Bearer ${token()}`
    }
  });

  return res.json();
}

export async function addComment(
  taskId: number,
  message: string
) {
  const token = localStorage.getItem("accessToken");

  const res = await apiFetch(
    `${API}/comment/add`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message,
        taskId,
      }),
    }
  );

  return await res.json();
}

export async function updateComment(
  commentId: number,
  message: string
) {
  const token = localStorage.getItem("accessToken");

  const res = await apiFetch(
    `${API}/comment/update/${commentId}`,
    {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message,
      }),
    }
  );

  return await res.json();
}

export async function deleteComment(id: number) {
  const res = await apiFetch(`${API}/comment/delete/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token()}`
    }
  });

  return res.json();
}