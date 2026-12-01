import { useState } from "react"
import { currentUser } from "../../../controllers/userData"

export function useUserProfile() {
    const [user, setUser] = useState(currentUser)
    const [active, setActive] = useState(false)
    const [playerStatus, setPlayerStatus] = useState("Disponible")

    return {
        user,
        setUser,
        active,
        setActive,
        playerStatus,
        setPlayerStatus
    }
}