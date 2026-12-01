import lootBoxImage_1 from "/Store/lootbox_toon_01.png";
import lootBoxImage_2 from "/Store/lootbox_toon_02.png";
import lootBoxImage_3 from "/Store/lootbox_toon_03.png";

import type {LootBoxType } from "./lootBox.types";

/* =========================================================
   CONFIG CENTRAL (SOURCE OF TRUTH)
========================================================= */
export const LOOTBOX_CONFIG = {
    ARCANA: {
        name: "Caja Arcana",
        cost: 100,
        image: lootBoxImage_1,
        description: "Magia antigua sellada en su interior."
    },
    CRISTAL: {
        name: "Cofre de Cristal",
        cost: 150,
        image: lootBoxImage_2,
        description: "Fragmentos de energía pura aguardan dentro."
    },
    MISTICA: {
        name: "Caja Mística",
        cost: 200,
        image: lootBoxImage_3,
        description: "Susurros de reinos olvidados resuenan en ella."
    }
} as const;

/* =========================================================
   SECUENCIA EDITABLE
========================================================= */
export const LOOTBOX_SEQUENCE: LootBoxType[] = [
    "ARCANA",
    "MISTICA",
    "ARCANA",
    "CRISTAL",
    "CRISTAL",
    "CRISTAL",
];

export const LOOTBOX_RIGHT_TEMPLATE : LootBoxType[] = [
    "ARCANA",
    "MISTICA",
    "ARCANA",
    "CRISTAL",
];