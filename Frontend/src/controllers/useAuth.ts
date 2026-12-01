import { useNavigate } from "react-router-dom";

import { login, register } from "../controllers/LoginController";
import { setCurrentUser } from "@/controllers/userData";
import { RankType } from "../controllers/RankType";

export function useAuth() {
    const navigate = useNavigate();

    const handleAuth = async (
        requestFn: (u: string, p: string) => Promise<any>,
        username: string,
        password: string
    ) => {
        const res = await requestFn(username, password);

        console.log("[AUTH RESULT]", res);

        if (res.success) {
            // 🔥 FIX: soporta backend mal o bien estructurado
            const user =
                res.data?.user || res.user || res;

            if (!user?.username) {
                console.error("❌ USER INVALID FROM API:", res);
                return res;
            }

            setCurrentUser({
                username: user.username,
                level: user.level ?? 1,
                rank: user.rank ?? RankType.IRON,

                gamesPlayed: user.gamesPlayed ?? 0,
                wins: user.wins ?? 0,
                losses: user.losses ?? 0,

                xpLevel: user.xpLevel ?? 0,
                xpReward: user.xpReward ?? 0,

                character: user.character ?? "",
            });

            console.log("✅ USER SET GLOBAL:", user);

            navigate("/UserProfile", { replace: true });
        }

        return res;
    };

    const handleLogin = (username: string, password: string) =>
        handleAuth(login, username, password);

    const handleRegister = (username: string, password: string) =>
        handleAuth(register, username, password);

    return {
        handleRegister,
        handleLogin,
    };
}