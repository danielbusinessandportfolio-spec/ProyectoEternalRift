import eventImage_1 from "/Main/event_images/Jefes_Mundiales.png";
import eventImage_2 from "/Main/event_images/Doble_Experiencia.png";
import eventImage_3 from "/Main/event_images/Torneo_PvP.png";
import eventImage_4 from "/Main/event_images/Evento_Legendario.png";

export const EVENT_CONFIG: Record<number, GameEvent> = {
    1: {
        event_number: 1,
        name: "Doble Experiencia",
        description: "Gana el doble de experiencia en todas las actividades del juego.",
        image: eventImage_2
    },
    2: {
        event_number: 2,
        name: "Invasión del Vacío",
        description: "Criaturas del vacío aparecen en zonas aleatorias del mapa.",
        image: eventImage_4
    },
    3: {
        event_number: 3,
        name: "Jefes Mundiales",
        description: "Bosses globales aparecen con recompensas únicas.",
        image: eventImage_1
    },
    4: {
        event_number: 4,
        name: "Torneo PvP",
        description: "Competencia entre jugadores por ranking y premios.",
        image: eventImage_3
    },
    5: {
        event_number: 5,
        name: "Evento Legendario",
        description: "Un evento raro con loot exclusivo aparece en el mundo.",
        image: eventImage_4
    }
};

export type GameEvent = {
    event_number: number;
    name: string;
    description: string;
    image: string;
};