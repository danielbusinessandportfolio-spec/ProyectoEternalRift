import { useEffect, useState } from "react";
import { useAuth } from "@/controllers/useAuth";

import banner1 from "#/Login/faction_custodios.png";
import banner2 from "#/Login/faction_vacio.png";
import banner3 from "#/Login/faction_zenith.png";

const LOGIN_BANNERS = [banner1, banner2, banner3];

// =====================================================
// TYPES
// =====================================================

interface AuthResponse {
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
// LOGIN CONTROLLER
// =====================================================

export function useLoginController() {
    const { handleLogin, handleRegister } = useAuth();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const banners = LOGIN_BANNERS;
    const [currentBanner, setCurrentBanner] = useState(0);

    // =====================================================
    // BANNER ROTATION
    // =====================================================

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentBanner((prev) => (prev + 1) % banners.length);
        }, 5000);

        return () => clearInterval(interval);
    }, [banners.length]);

    // =====================================================
    // LOGIN / REGISTER
    // =====================================================

    async function handleAuthAction(
        action: (
            username: string,
            password: string
        ) => Promise<AuthResponse>
    ) {
        if (!username.trim() || !password.trim()) {
            setError("Completa todos los campos");
            return;
        }

        try {
            setLoading(true);
            setError("");

            const res = await action(username, password);

            console.log("LOGIN RESPONSE:", res);

            if (!res.success) {
                setError(res.message);
                return;
            }

            if (!res.username) {
                console.error("USERNAME NOT FOUND:", res);
                setError("Error interno al cargar usuario");
                return;
            }

            // El usuario ya fue guardado por login()/useAuth()

            window.dispatchEvent(new Event("userUpdated"));
        } catch (err) {
            console.error("LOGIN ERROR:", err);
            setError("Error de conexion");
        } finally {
            setLoading(false);
        }
    }

    // =====================================================
    // EXPORTS
    // =====================================================

    return {
        username,
        password,

        loading,
        error,

        banners,
        currentBanner,

        setUsername,
        setPassword,
        setCurrentBanner,

        onLogin: () => handleAuthAction(handleLogin),
        onRegister: () => handleAuthAction(handleRegister),
    };
}
