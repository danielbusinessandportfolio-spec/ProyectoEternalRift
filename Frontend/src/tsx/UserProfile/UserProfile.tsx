import { useState } from "react"
import { useNavigate } from "react-router-dom"

/* ========================================
   COMPONENTS
======================================== */
import PlayerProfile from "./components/PlayerProfile.tsx"
import PlayerMatchHistory from "./components/PlayerMatchHistory.tsx"
import DashboardRight from "./components/DashboardRight.tsx"

/* ========================================
   MODAL / OVERLAY
======================================== */
import PlayerStatusPanel from "@/tsx/UserProfile/components/PlayerStatusPanel.tsx"
import PlayerStatus from "@/tsx/PlayerStatus/PlayerStatusController.tsx"

/* ========================================
   CONTROLLERS
======================================== */
import { currentUser } from "../../controllers/userData"

/* ========================================
   STYLES
======================================== */
import "./UserProfile.styles.ts"


export default function UserProfile() {
    const navigate = useNavigate()

    const user = currentUser
    const [isStatusOpen, setIsStatusOpen] = useState(false)
    const [playerStatus, setPlayerStatus] = useState("DISPONIBLE")

    return (
        <div className="dashboard-userProfile">

            {/* ================= LEFT ================= */}
            <div className="dashboard-left">

                <div className="player-dashboard">

                    <PlayerProfile user={user} />

                    <PlayerStatusPanel
                        active={isStatusOpen}
                        playerStatus={playerStatus}
                        onToggle={() => setIsStatusOpen(v => !v)}
                    />

                    <PlayerStatus
                        isOpen={isStatusOpen}
                        onStatusChange={setPlayerStatus}
                        onClose={() => setIsStatusOpen(false)}
                    />

                    <PlayerMatchHistory username={user.username} />

                </div>

            </div>

            {/* ================= RIGHT ================= */}
            <DashboardRight navigate={navigate} />

        </div>
    )
}