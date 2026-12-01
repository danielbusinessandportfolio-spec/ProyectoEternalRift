/* ========================================
   ASSETS
======================================== */
import statusOnline from "../../../assets/PlayerStatus/status-online.png";
import statusInactive from "../../../assets/PlayerStatus/status-inactive.png";

/* ========================================
   STYLES
======================================== */
import "../../../styles/userProfile/Dashboard-Left.css";
import "../../../styles/userProfile/Dashboard-Right.css";
import "../../../styles/userProfile/match-found.css";
import "../../../styles/userProfile/playerStatus-Option_B.css";
import "@/styles/userProfile/Dashboard-Left.PlayerStatus.css";
import "../../../styles/userProfile/UserProfile.css";

/* ========================================
   TYPES
======================================== */
interface PlayerStatusPanelProps {
    active: boolean;
    playerStatus: string;
    onToggle: () => void;
}

/* ========================================
   COMPONENT
======================================== */
export default function PlayerStatusPanel({
    active,
    playerStatus,
    onToggle
}: PlayerStatusPanelProps) {
    return (
        <div className="playerStatusPanel">

            {/* LEFT: STATUS ICON */}
            <div className="left">
                <div
                    className="playerStatusPanelPicture-image"
                    style={{
                        backgroundImage: `url(${
                            active ? statusOnline : statusInactive
                        })`
                    }}
                />
            </div>

            {/* CENTER: TEXT INFO */}
            <div className="center">

                <div className="playerActivity-Text_A">
                    {playerStatus}
                </div>

                <div className="playerActivity-Text_B">
                    {active ? "En línea" : "Esperando actividad"}
                </div>

            </div>

            {/* RIGHT: ACTION BUTTON */}
            <div className="right">
                <div
                    className="playerActivitybuttom"
                    onClick={onToggle}
                >
                    <div className="playerActivityPanel-Text">
                        Cambiar estado
                    </div>
                </div>
            </div>

        </div>
    );
}