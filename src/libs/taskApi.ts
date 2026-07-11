import { apiFetch } from "./api";

const BASE =
  "http://nucleus-prod.eba-si3saynm.ap-south-1.elasticbeanstalk.com";

function token() {
  return localStorage.getItem("accessToken");
}

export async function getTask(id: number) {
  const res = await apiFetch(`${BASE}/task/get/${id}`, {
    headers: {
      Authorization: `Bearer ${token()}`
    }
  });

  return res.json();
}

export async function updateStatus(id: number, status: string) {
  return apiFetch(`${BASE}/task/updateStatus/${id}`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token()}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ status })
  });
}

export async function updatePriority(id: number, priority: string) {
  return apiFetch(`${BASE}/task/updatePriority/${id}`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token()}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ priority })
  });
}

export async function updateDates(
  id: number,
  startDate: string,
  endDate: string
) {
  return apiFetch(`${BASE}/task/updateDates/${id}`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token()}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      startDate,
      endDate
    })
  });
}

export async function deleteTask(id: number) {
  return apiFetch(`${BASE}/task/delete/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token()}`
    }
  });
}

export async function assignUser(taskId:number,userId:number){

    const token=localStorage.getItem("accessToken");

    return apiFetch(
        `${BASE}/task/${taskId}/assignUser/${userId}`,
        {
            method:"PATCH",
            headers:{
                Authorization:`Bearer ${token}`
            }
        }
    );
}
export async function removeUser(taskId:number,userId:number){

    const token=localStorage.getItem("accessToken");

    return apiFetch(
        `${BASE}/task/${taskId}/removeUser/${userId}`,
        {
            method:"PATCH",
            headers:{
                Authorization:`Bearer ${token}`
            }
        }
    );
}