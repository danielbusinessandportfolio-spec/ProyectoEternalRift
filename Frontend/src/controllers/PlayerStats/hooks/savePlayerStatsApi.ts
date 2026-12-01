const API_BASE_URL = import.meta.env.VITE_API_URL;

/* =========================================================
   SAVE PLAYER STATS
   - SOLO ENVÍA EXP GANADA
   - BACKEND DECIDE TODO
   - SIN LÓGICA DE LEVEL EN FRONTEND
========================================================= */
export async function savePlayerStats(data: {
    username: string;
    expGained: number;
}) {
    // =========================
    // VALIDATION
    // =========================
    if (!data?.username?.trim()) {
        throw new Error("[SAVE STATS] Missing username");
    }

    // =========================
    // REQUEST
    // =========================
    const res = await fetch(`${API_BASE_URL}?endpoint=setstats`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            username: data.username.trim(),
            expGained: Number(data.expGained ?? 0),
        }),
    });

    // =========================
    // RAW RESPONSE
    // =========================
    const text = await res.text();

    // =========================
    // PARSE JSON SAFELY
    // =========================
    let json: any;

    try {
        json = JSON.parse(text);
    } catch (err) {
        console.error("[SAVE STATS] Invalid JSON response:", text);
        throw new Error("Invalid JSON response from server");
    }

    // =========================
    // ERROR HANDLING
    // =========================
    if (!res.ok || json?.status !== "ok") {
        throw new Error(json?.message ?? `HTTP ${res.status}`);
    }

    // =========================
    // SUCCESS RETURN
    // =========================
    return json;
}