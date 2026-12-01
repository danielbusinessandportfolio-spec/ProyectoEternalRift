import { useMemo } from "react";
import {
    LOOTBOX_SEQUENCE,
    LOOTBOX_CONFIG,
    LOOTBOX_RIGHT_TEMPLATE
} from "../data/lootBoxes";

export function useStoreData() {

    const lootBoxes = useMemo(() => {
        return LOOTBOX_SEQUENCE.map((type, i) => ({
            id: i + 1,
            type,
            ...LOOTBOX_CONFIG[type],
        }));
    }, []);

    const lootBoxesRight = useMemo(() => {
        return LOOTBOX_RIGHT_TEMPLATE.map((type, i) => ({
            id: i + 1,
            type,
            ...LOOTBOX_CONFIG[type],
        }));
    }, []);

    return {
        lootBoxes,
        lootBoxesRight,
    };
}