import lootBoxImage_1 from "/History/slide-1.jpg";
import lootBoxImage_2 from "/History/slide-2.jpg";
import lootBoxImage_3 from "/History/slide-3.jpg";
import lootBoxImage_4 from "/History/slide-4.jpg";

export const SCENE_CONFIG = {
  Scene_01: {
    name: "El Experimento Interdimensional",
    image: lootBoxImage_1,
    thumbnail: "/History/thumbnails/slide-1.jpg",
    description: "Un laboratorio activa una tecnología prohibida para observar universos paralelos."
  },
  Scene_02: {
    name: "La Ruptura de las Barreras",
    image: lootBoxImage_2,
    thumbnail: "/History/thumbnails/slide-2.jpg",
    description: "La energía del experimento desestabiliza el tejido de la realidad y abre grietas entre dimensiones."
  },
  Scene_03: {
    name: "La Invasión de Realidades",
    image: lootBoxImage_3,
    thumbnail: "/History/thumbnails/slide-3.jpg",
    description: "Fragmentos de distintos mundos comienzan a mezclarse, alterando la física y la vida."
  },
  Scene_04: {
    name: "El Mundo Inestable",
    image: lootBoxImage_4,
    thumbnail: "/History/thumbnails/slide-4.jpg",
    description: "Las dimensiones colapsan entre sí y la existencia entera entra en un estado caótico sin reglas fijas."
  }
} as const;

export type SceneKey = keyof typeof SCENE_CONFIG;

export const SCENE_SEQUENCE: SceneKey[] = [
  "Scene_01",
  "Scene_02",
  "Scene_03",
  "Scene_04"
];