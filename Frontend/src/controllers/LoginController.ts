const API_BASE_URL = import.meta.env.VITE_API_URL;

console.log("API_BASE_URL =", API_BASE_URL);

// =====================================================
// IMPORTS
// =====================================================

import { setCurrentUser } from "@/controllers/userData";

// =====================================================
// TYPES
// =====================================================

export interface AuthResponse {
    success: boolean;
    message: string;

    username?: string;
    level?: number;
    rank?: string;

    gamesPlayed?: number;
    wins?: number;
    losses?: number;

    xpLevel?: number;
    xpReward?: number;
    character?: string;
}

// =====================================================
// LOCAL STATE
// =====================================================

let storedUsername = "";
let storedPassword = "";

// =====================================================
// SAVE LOGIN INPUTS
// =====================================================

export function setLoginInputs(username: string, password: string): void {
    storedUsername = username;
    storedPassword = password;
}

// =====================================================
// SAFE JSON PARSER
// =====================================================

async function safeJson(res: Response) {
    try {
        return await res.json();
    } catch (error) {
        console.log("[PARSE ERROR]", error);
        return null;
    }
}

// =====================================================
// NORMALIZE AUTH RESPONSE
// =====================================================

function normalizeAuth(raw: any): AuthResponse {
    return {
        success: raw?.status === "ok" || raw?.success === true,

        message:
            raw?.message ??
            (raw?.status === "ok" ? "OK" : "Unknown error"),

        username: raw?.user?.username ?? raw?.username,

        level: raw?.user?.level ?? raw?.level ?? 1,
        rank: raw?.user?.rank ?? raw?.rank ?? "IRON",

        gamesPlayed: raw?.user?.gamesPlayed ?? raw?.gamesPlayed ?? 0,
        wins: raw?.user?.wins ?? raw?.wins ?? 0,
        losses: raw?.user?.losses ?? raw?.losses ?? 0,

        xpLevel: raw?.user?.xpLevel ?? raw?.xpLevel ?? 0,
        xpReward: raw?.user?.xpReward ?? raw?.xpReward ?? 0,

        character: raw?.user?.character ?? raw?.character ?? "",
    };
}

// =====================================================
// APPLY USER
// =====================================================

function applyUserSession(response: AuthResponse) {
    if (!response.success || !response.username) return;

    setCurrentUser({
        username: response.username,
        level: response.level ?? 1,
        rank: response.rank ?? "IRON",
        gamesPlayed: response.gamesPlayed ?? 0,
        wins: response.wins ?? 0,
        losses: response.losses ?? 0,
        xpLevel: response.xpLevel ?? 0,
        xpReward: response.xpReward ?? 0,
        character: response.character ?? "",
    });

    console.log("[USER SESSION SET]", response.username);
}

// =====================================================
// LOGIN
// =====================================================

export async function login(
    username?: string,
    password?: string
): Promise<AuthResponse> {
    try {
        if (!API_BASE_URL) {
            throw new Error("VITE_API_URL is not defined");
        }

        console.log("[LOGIN] START");

        const res = await fetch(
            `${API_BASE_URL}?endpoint=auth&action=login`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                },
                body: new URLSearchParams({
                    username: username ?? storedUsername,
                    password: password ?? storedPassword,
                }),
            }
        );

        console.log("[LOGIN] HTTP STATUS =", res.status);

        if (!res.ok) {
            const errText = await res.text().catch(() => "");
            console.log("[LOGIN HTTP ERROR BODY]", errText);

            return {
                success: false,
                message: `HTTP error ${res.status}`,
            };
        }

        const raw = await safeJson(res);

        console.log("[LOGIN RAW]", raw);

        const response = normalizeAuth(raw);

        console.log("[LOGIN NORMALIZED]", response);

        applyUserSession(response);

        return response;
    } catch (error) {
        console.log("[LOGIN ERROR]", error);

        return {
            success: false,
            message: "Server connection error",
        };
    }
}

// =====================================================
// REGISTER
// =====================================================

export async function register(
    username?: string,
    password?: string
): Promise<AuthResponse> {
    try {
        const body = new URLSearchParams();

        body.append("username", username ?? "");
        body.append("password", password ?? "");

        const res = await fetch(
            `${API_BASE_URL}?endpoint=auth&action=register`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                },
                body,
            }
        );

        console.log("[REGISTER] HTTP STATUS =", res.status);

        if (!res.ok) {
            const errText = await res.text().catch(() => "");
            console.log("[REGISTER HTTP ERROR BODY]", errText);

            return {
                success: false,
                message: `HTTP error ${res.status}`,
            };
        }

        const raw = await safeJson(res);

        console.log("[REGISTER RAW]", raw);

        const response = normalizeAuth(raw);

        applyUserSession(response);

        return response;
    } catch (error) {
        console.log("[REGISTER ERROR]", error);

        return {
            success: false,
            message: "Server connection error",
        };
    }
}

// =====================================================
// GET USER
// =====================================================

export async function getUser(username: string): Promise<AuthResponse> {
    try {
        const res = await fetch(
            `${API_BASE_URL}?endpoint=auth&action=getUser&username=${encodeURIComponent(
                username
            )}`
        );

        console.log("[GET USER] HTTP STATUS =", res.status);

        if (!res.ok) {
            return {
                success: false,
                message: `HTTP error ${res.status}`,
            };
        }

        const raw = await safeJson(res);

        console.log("[GET USER RAW]", raw);

        const response = normalizeAuth(raw);

        // Actualiza el usuario global y dispara el evento
        applyUserSession(response);

        return response;

    } catch (error) {
        return {
            success: false,
            message: "Server connection error",
        };
    }
}

// =====================================================
// LEVEL UP
// =====================================================

export async function levelUp(username: string): Promise<AuthResponse> {
    try {
        const res = await fetch(
            `${API_BASE_URL}?endpoint=auth&action=levelup`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                },
                body: new URLSearchParams({
                    username,
                }),
            }
        );

        console.log("[LEVEL UP] HTTP STATUS =", res.status);

        if (!res.ok) {
            return {
                success: false,
                message: `HTTP error ${res.status}`,
            };
        }

        const raw = await safeJson(res);

        console.log("[LEVEL UP RAW]", raw);

        return normalizeAuth(raw);
    } catch (error) {
        return {
            success: false,
            message: "Server connection error",
        };
    }
}