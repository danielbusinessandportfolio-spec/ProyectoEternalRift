import { useEffect, useState } from "react";
import { getMatchHistory } from "../../../controllers/MatchHistory/MatchHistory";
import type { formattedMatch } from "../../../controllers/MatchHistory/MatchHistory.types";

import Character01 from "/Queue/Characters/Character_01.png";
import Character02 from "/Queue/Characters/Character_02.png";
import Character03 from "/Queue/Characters/Character_03.png";

import "../../../styles/userProfile/UserProfile.css";
import "../../../styles/userProfile/Dashboard-Right.css";
import "../../../styles/userProfile/Dashboard-Left.css";
import "../../../styles/userProfile/match-found.css";
import "../../../styles/userProfile/playerStatus-Option_B.css";
import "@/styles/userProfile/Dashboard-Left.PlayerStatus.css";

const characterImages: Record<string, string> = {
    Arcanist_X: Character01,
    "Void Knight": Character02,
    "Star Weaver": Character03,
};

export default function PlayerMatchHistory({ username }: any) {
    const [matchHistory, setMatchHistory] = useState<formattedMatch[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let active = true;

        if (!username) {
            setLoading(false);
            return () => { active = false; };
        }

        setLoading(true);
        const load = async () => {
            try {
                const data = await getMatchHistory(username);
                if (active) setMatchHistory(data);
            } catch (error) {
                console.error("Error loading match history:", error);
                if (active) setMatchHistory([]);
            } finally {
                if (active) setLoading(false);
            }
        };

        void load();
        return () => { active = false; };
    }, [username]);

    return (
        <div className="playerMatchHistoryPanel" aria-busy={loading}>
            {loading ? (
                <div className="noMatches">Cargando partidas...</div>
            ) : matchHistory.length === 0 ? (
                <div className="noMatches">No matches yet</div>
            ) : (
                matchHistory.slice(0, 2).map((match, index) => (
                    <div key={index} className="matchCard">
                        <div className="matchCard-left">
                            <img
                                src={characterImages[match.character ?? "Arcanist_X"] ?? Character01}
                                alt={match.character ?? "character"}
                            />
                        </div>

                        <div className="matchCard-center">
                            <div className="matchCard-result">{match.result}</div>
                            <div>{match.kills} / {match.deaths} / {match.assists}</div>
                        </div>

                        <div className="matchCard-right">
                            <div>{match.queueType}</div>
                            <div>{match.timeAgo}</div>
                        </div>
                    </div>
                ))
            )}
        </div>
    );
}