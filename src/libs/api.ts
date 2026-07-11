export async function apiapiFetch(url: string, options: RequestInit = {}) {

    let accessToken = localStorage.getItem("accessToken");

    let response = await fetch(url, {
        ...options,
        headers: {
            ...options.headers,
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json"
        }
    });

    if (response.status === 401) {

        const refreshToken = localStorage.getItem("refreshToken");

        const refreshResponse = await fetch(
            "http://YOUR_BACKEND/auth/refresh",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    refreshToken
                })
            }
        );

        if (refreshResponse.ok) {

            const data = await refreshResponse.json();

            localStorage.setItem(
                "accessToken",
                data.accessToken
            );

            response = await fetch(url, {
                ...options,
                headers: {
                    ...options.headers,
                    Authorization: `Bearer ${data.accessToken}`,
                    "Content-Type": "application/json"
                }
            });

        } else {

            localStorage.clear();

            window.location.href = "/auth/login";
        }
    }

    return response;
}