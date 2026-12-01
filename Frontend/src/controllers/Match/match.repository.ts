const API_BASE_URL = import.meta.env.VITE_API_URL;

/* =========================================================
   SAVE MATCH
========================================================= */
export async function saveMatch(data: {
    username: string;
    matchId: number;
    result: "WIN" | "LOSS";
    character: string;
    kills: number;
    deaths: number;
    assists: number;
}) {
    const res = await fetch(`${API_BASE_URL}?endpoint=match`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    const text = await res.text();

    let json: any;

    try {
        json = JSON.parse(text);
    } catch {
        throw new Error(text || "Invalid server response");
    }

    if (!res.ok || json.status === "error") {
        throw new Error(json.message || "Match save failed");
    }

    return json;
}

/* =========================================================
   UPDATE PLAYER STATS
========================================================= */
export async function updatePlayerStats(data: {
    username: string;
    result: "WIN" | "LOSS";
    expGained: number;
}) {

    console.log("[243214] RESULT:", data.result);

    console.log("[243214] PAYLOAD:", {
        username: data.username,
        result: data.result,
        expGained: data.expGained,
    });

    const res = await fetch(`${API_BASE_URL}?endpoint=setstats`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    const text = await res.text();

    let json: any;

    try {
        json = JSON.parse(text);
    } catch {
        console.error("[243214] Invalid JSON:", text);
        throw new Error("Invalid JSON response from server");
    }

    console.log("[243214] RESPONSE:", json);

    if (!res.ok || json.status === "error") {
        throw new Error(json.message || "Stats update failed");
    }

    return json;
}