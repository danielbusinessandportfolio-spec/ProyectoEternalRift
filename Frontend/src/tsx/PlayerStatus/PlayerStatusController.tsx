import { useState, useEffect } from "react";

import OptionA from "./stats.rewards";
import OptionB from "./stats.userStates";
    
import {
    STATUSES,
    ANIMATION_DELAY,
    CLOSE_DURATION,
} from "@/controllers/PlayerStatus/playerStatus.constants";

import type {
    PlayerStatusProps,
    PlayerStatusType,
} from "@/controllers/PlayerStatus/playerStatus.types";

export default function PlayerStatus({
    isOpen,
    onStatusChange,
    onClose,
}: PlayerStatusProps) {

    const [visibleItems, setVisibleItems] = useState(0);
    const [isClosing, setIsClosing] = useState(false);

    /* ========================================
       EFFECT (animación entrada)
    ======================================== */

    useEffect(() => {
        if (!isOpen) {
            setVisibleItems(0);
            setIsClosing(false);
            return;
        }

        setVisibleItems(0);

        const timers = STATUSES.map((_, index) =>
            setTimeout(() => {
                setVisibleItems(index + 1);
            }, index * ANIMATION_DELAY)
        );

        return () => timers.forEach(clearTimeout);
    }, [isOpen]);

    /* ========================================
       EVENTO
    ======================================== */

    const handleClick = (status: PlayerStatusType) => {
        if (isClosing) return;

        onStatusChange(status);
        setIsClosing(true);

        setTimeout(() => {
            setIsClosing(false);
            onClose();
        }, CLOSE_DURATION);
    };

    /* ========================================
       RENDER
    ======================================== */

    return isOpen ? (
        <OptionB
            visibleItems={visibleItems}
            isClosing={isClosing}
            onStatusSelect={handleClick}
        />
    ) : (
        <OptionA />
    );
}