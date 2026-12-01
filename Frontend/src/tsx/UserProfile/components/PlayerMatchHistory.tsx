import { useEffect, useState } from "react";
import { getMatchHistory } from "../../../controllers/MatchHistory/MatchHistory";
import type { formattedMatch } from "../../../controllers/MatchHistory/MatchHistory.types";

import Character01 from "/Queue/Characters/Character_01.png";
import Character02 from "/Queue/Characters/Character_02.png";
import Character03 from "/Queue/Characters/Character_03.png";

import "../../../styles/userProfile/UserProfile.css";
import "../../../styles/userProfile/Dashboard-Right.css";
import "../../../styles/userProfile/Dashboard-Left.css";
import "@/styles/userProfile/UserProfile.css";
import "../../../styles/userProfile/match-found.css";
import "../../../styles/userProfile/playerStatus-Option_B.css";
import "@/styles/userProfile/Dashboard-Left.PlayerStatus.css";

// =============================
// CHARACTER MAP
// =============================
const characterImages: Record<string, string> = {
    Arcanist_X: Character01,
    "Void Knight": Character02,
    "Star Weaver": Character03
};

export default function PlayerMatchHistory({ username }: any) {

    const [matchHistory, setMatchHistory] = useState<formattedMatch[]>([]);

    useEffect(() => {

        if (!username) return;

        const load = async () => {
            try {
                const data = await getMatchHistory(username);

                console.log("MATCH DATA RAW:", data);

                setMatchHistory(data);

            } catch (error) {
                console.error("Error loading match history:", error);
                setMatchHistory([]);
            }
        };

        load();

    }, [username]);

    return (
        <div className="playerMatchHistoryPanel">

            {matchHistory.length === 0 ? (
                <div className="noMatches">No matches yet</div>
            ) : (
                matchHistory.slice(0, 2).map((m, i) => (
                    <div key={i} className="matchCard">

                        <div className="matchCard-left">
                            <img
                                src={
                                    characterImages[m.character ?? "Arcanist_X"]
                                    ?? Character01
                                }
                                alt={m.character ?? "character"}
                            />
                        </div>

                        <div className="matchCard-center">

                            <div className="matchCard-result">
                                {m.result}
                            </div>
                            <div>
                                {m.kills} / {m.deaths} / {m.assists}
                            </div>

                        </div>

                        <div className="matchCard-right">

                            <div>
                                {m.queueType}
                            </div>
                            <div>
                                {m.timeAgo}
                            </div>

                        </div>

                    </div>
                ))
            )}

        </div>
    );
}