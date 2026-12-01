// playerStatus.constants.ts

// -----------------------------
// STATUS
// -----------------------------
export type PlayerStatusType =
    | "DISPONIBLE"
    | "AUSENTE"
    | "NO MOLESTAR"
    | "DESCONECTADO";

export const STATUSES: PlayerStatusType[] = [
    "DISPONIBLE",
    "AUSENTE",
    "NO MOLESTAR",
    "DESCONECTADO",
];

// -----------------------------
// BACKEND DATA (LO QUE VIENE DEL PHP)
// -----------------------------
export type PlayerStatsData = {
    gamesPlayed: number;
    wins: number;
    losses: number;
    winrate: number;
    xpLevel: number;
    xpReward: number;
    character?: string;
};

// -----------------------------
// RESPONSE REAL DEL BACKEND
// -----------------------------
export type PlayerStatsResponse = {
    status: "ok" | "error";
    data: PlayerStatsData;
};

// -----------------------------
// UI STATS (FRONT SOLO DISPLAY)
// -----------------------------
export type PlayerStatLabelType =
    | "Partidas Jugadas"
    | "Winrate"
    | "Victorias"
    | "XP Level"
    | "XP Reward";

export const PlayerStatLabel = {
    GAMES_PLAYED: "Partidas Jugadas",
    WINRATE: "Winrate",
    WINS: "Victorias",
    XP_LEVEL: "XP Level",
    XP_REWARD: "XP Reward",
} as const;

export type PlayerStat = {
    label: PlayerStatLabelType;
    value: number;
};

// UI CONSTANTS
export const ANIMATION_DELAY = 50;
export const CLOSE_DURATION = 300;