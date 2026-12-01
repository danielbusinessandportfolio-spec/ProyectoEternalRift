// userData.ts
import { RankType } from "../controllers/RankType";

export interface UserData {
    username: string;
    level: number;
    rank: string;

    gamesPlayed: number;
    wins: number;
    losses: number;

    xpLevel: number;
    xpReward: number;

    character: string;
}

// =========================================================
// INITIAL STATE
// =========================================================

export let currentUser: UserData = {
    username: "",
    level: 1,
    rank: RankType.IRON,

    gamesPlayed: 0,
    wins: 0,
    losses: 0,

    xpLevel: 0,
    xpReward: 0,

    character: "",
};

// =========================================================
// INTERNAL EVENT SYSTEM (FIX REACT NON-REACTIVE STATE)
// =========================================================

const USER_EVENT = "userUpdated";

function notifyUserUpdate() {
    if (typeof window !== "undefined") {
        window.dispatchEvent(new Event(USER_EVENT));
    }
}

// =========================================================
// SET USER (FIXED + REACTIVE NOTIFY)
// =========================================================

export function setCurrentUser(data: Partial<UserData>): void {
    currentUser = {
        username: data.username ?? "",
        level: data.level ?? 1,
        rank: data.rank ?? RankType.IRON,

        gamesPlayed: data.gamesPlayed ?? 0,
        wins: data.wins ?? 0,
        losses: data.losses ?? 0,

        xpLevel: data.xpLevel ?? 0,
        xpReward: data.xpReward ?? 0,

        character: data.character ?? "",
    };

    notifyUserUpdate();
}

// =========================================================
// CLEAR USER
// =========================================================

export function clearCurrentUser(): void {
    currentUser = {
        username: "",
        level: 1,
        rank: RankType.IRON,

        gamesPlayed: 0,
        wins: 0,
        losses: 0,

        xpLevel: 0,
        xpReward: 0,

        character: "",
    };

    notifyUserUpdate();
}

// =========================================================
// GET USER (SAFE READ)
// =========================================================

export function getCurrentUser(): UserData {
    return currentUser;
}

// =========================================================
// VALIDATION HELPERS (FIX YOUR BUGS)
// =========================================================

export function hasValidUser(): boolean {
    return !!currentUser?.username;
}

export function getSafeUsername(): string | null {
    return currentUser?.username || null;
}

// =========================================================
// REACT HELPER HOOK (OPTIONAL BUT RECOMMENDED)
// =========================================================

export function subscribeToUserUpdates(callback: () => void): () => void {
    const handler = () => callback();

    window.addEventListener(USER_EVENT, handler);

    return () => {
        window.removeEventListener(USER_EVENT, handler);
    };
}