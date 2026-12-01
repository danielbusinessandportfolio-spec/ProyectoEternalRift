import type { formattedMatch } from "./MatchHistory.types";

// =====================================================
// API CONFIG
// =====================================================
const API_BASE_URL = import.meta.env.VITE_API_URL;

// =====================================================
// MATCH HISTORY SERVICE
// =====================================================
export async function getMatchHistory(
    username: string
): Promise<formattedMatch[]> {

    try {

        if (!username?.trim()) return [];

        const res = await fetch(
            `${API_BASE_URL}?endpoint=history&username=${encodeURIComponent(username)}`
        );

        if (!res.ok) {
            console.error("HTTP ERROR:", res.status);
            return [];
        }

        const raw = await res.json();

        const matches =
            Array.isArray(raw)
                ? raw
                : Array.isArray(raw?.history)
                    ? raw.history
                    : [];

        return matches.slice(0, 5).map((match: any, index: number) => {

            const safeId =
                typeof match.id === "number"
                    ? match.id
                    : Number(`${Date.now()}${index}`);

            const dateString =
                match.created_at ??
                match.played_at ??
                match.date;

            const parsedDate = parseBackendDate(dateString);

            return {
                id: safeId,

                result: match.result ?? "LOSS",

                queueType:
                    match.queueType ??
                    "Clasificatoria Solo/Duo",

                character:
                    match.character ??
                    "Unknown",

                kills: Number(match.kills ?? 0),

                deaths: Number(
                    match.deaths ??
                    match.deads ??
                    0
                ),

                assists: Number(
                    match.assists ??
                    match.helps ??
                    0
                ),

                timeAgo: parsedDate
                    ? formatTimeAgo(parsedDate)
                    : "Fecha inválida"
            };
        });

    } catch (error) {
        console.error("ERROR obteniendo historial:", error);
        return [];
    }
}

// =====================================================
// DATE PARSER
// =====================================================
function parseBackendDate(
    dateString: string | null | undefined
): Date | null {

    if (!dateString) return null;

    const isoString = dateString.includes("T")
        ? dateString
        : dateString.replace(" ", "T");

    const date = new Date(isoString);

    return isNaN(date.getTime())
        ? null
        : date;
}

// =====================================================
// TIME AGO
// =====================================================
function formatTimeAgo(date: Date): string {

    const diff = Date.now() - date.getTime();

    if (diff < 0) return "Ahora";

    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const months = Math.floor(days / 30);
    const years = Math.floor(days / 365);

    if (seconds < 60) return "Hace unos segundos";
    if (minutes < 60) return `Hace ${minutes} min`;
    if (hours < 24) return `Hace ${hours} h`;
    if (days < 30) return `Hace ${days} d`;
    if (months < 12) return `Hace ${months} meses`;

    return `Hace ${years} años`;
}