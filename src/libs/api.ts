const API_BASE =
    process.env.NEXT_PUBLIC_API_URL ?? "https://nucleus-backend-zuk7.onrender.com";

// Refresh tokens are single use, so parallel 401s must share one refresh call.
let refreshing: Promise<string | null> | null = null;

async function refreshAccessToken(): Promise<string | null> {
    const token = localStorage.getItem("refreshToken");
    if (!token) return null;

    const response = await fetch(`${API_BASE}/auth/refresh`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token })
    });
    if (!response.ok) return null;

    const { data } = await response.json();
    localStorage.setItem("accessToken", data.accessToken);
    localStorage.setItem("refreshToken", data.refreshToken);
    return data.accessToken;
}

function send(url: string, options: RequestInit, accessToken: string | null) {
    const headers = new Headers(options.headers);
    headers.set("Authorization", `Bearer ${accessToken}`);

    // The browser must set the multipart boundary itself for FormData.
    if (!(options.body instanceof FormData)) {
        headers.set("Content-Type", "application/json");
    }

    return fetch(url, { ...options, headers });
}

export async function apiFetch(url: string, options: RequestInit = {}) {
    const response = await send(url, options, localStorage.getItem("accessToken"));
    if (response.status !== 401) return response;

    refreshing ??= refreshAccessToken().finally(() => {
        refreshing = null;
    });
    const accessToken = await refreshing;

    if (!accessToken) {
        localStorage.clear();
        window.location.href = "/auth/login";
        return response;
    }

    return send(url, options, accessToken);
}
