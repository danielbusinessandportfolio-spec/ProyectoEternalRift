import Character01 from "#/Queue/Characters/Character_01.png";
import Character02 from "#/Queue/Characters/Character_02.png";
import Character03 from "#/Queue/Characters/Character_03.png";

export interface CharacterData {
    id: number;
    name: string;
    image: string;
}

export const characters: CharacterData[] = [
    {
        id: 1,
        name: "Arcanist",
        image: Character01,
    },
    {
        id: 2,
        name: "Void Knight",
        image: Character02,
    },
    {
        id: 3,
        name: "Star Weaver",
        image: Character03,
    },
];