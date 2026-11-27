// Re-export types from the modular types folder
export type {
  CategoryId,
  CategoryTab,
  ShowcaseSpec,
  ShowcaseGame,
} from "@/types/game";

import type { CategoryTab, ShowcaseGame } from "@/types/game";

export const NEXUS_LOGO_URL =
  "https://lh3.googleusercontent.com/aida/ALJJyrC7p-iYI5QxlZgeiYOZpOkHpl23iNBGD8bTPUD4in4yA4gDzqM8ahfCPsDxfR8zCqDvE5Cl6fjUTdAU6LZBuuDrkxfkyvRcLv1vtrI2-Y4mIi5hVlCiprY0k4pZ-g8ApQUcfuqPqncOdu_gIJ-sZspGSAzuKPUor8BNJw9lJHqNoupZ3IDPjT75D2fAtHg5GMp-b_EQvE5c6YOZbDzl4KaXjNkGujC1d5BMy2wy36NA";

export const CATEGORY_TABS: CategoryTab[] = [
  { id: "all", label: "Todos", accent: "cyber" },
  { id: "accion", label: "Acción", accent: "ember" },
  { id: "terror", label: "Terror", accent: "crimson" },
  { id: "ciencia-ficcion", label: "Ciencia Ficción", accent: "cyber" },
];

export const SHOWCASE_GAMES: ShowcaseGame[] = [
  {
    id: "zelda",
    slug: "zelda",
    shortName: "Zelda",
    category: "accion",
    theme: "cyber",
    badge: "Sheikah Slate v2.4",
    metascore: 97,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBh9x_5LXy3NyiBy0g7fRdalw07d0y9rTpeUksj8RWYw1y2eADFs2KadwCD-AnZER2ZtPObHyoJlQ7P12VsaTFiwMLGXt8VuTGYvFKcYVm6rM3JPDzdunuf-IFKYUrSalZg1VZuPbmWBc1m8TZOub_F8BsEE4cq7YuD1AGBcVM2n2nE49ALjPrlnor1JvdvPlnd91fX0iPGCEJZsWUV87TR2wcGw1g_0Tuj7bZAMZ9v",
    imageAlt: "The Legend of Zelda: Breath of the Wild Vista",
    tags: ["Mundo Abierto", "Aventura", "Nintendo Switch"],
    title: "The Legend of Zelda: Breath of the Wild",
    subtitle: "Nintendo EPD • 2017 • GOTY Classic",
    description:
      "Despierta tras un letargo de cien años y explora el inmenso y salvaje reino de Hyrule. Libertad absoluta, físicas revolucionarias y misterios ancestrales en cada rincón.",
    specs: [
      { label: "Motor de Físicas", value: "Havok Chemistry Engine" },
      { label: "Resolución Nativa", value: "900p / 60 FPS Emul." },
    ],
    ctaLabel: "Ver Sitio Oficial",
    ctaIcon: "globe",
    secondaryAction: "bookmark",
  },
  {
    id: "cyberpunk",
    slug: "cyberpunk",
    shortName: "Cyberpunk",
    category: "ciencia-ficcion",
    theme: "ember",
    badge: "Ray Tracing Overdrive",
    metascore: 86,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAHk5efEMZmrMOzpTz3JZ2dgYpHZNFsKTz4y9-WzXZEQBb8rg4bYOg-_fWUyuM8s2h6fsBZpE367qtfUEtARXOBqypE0CRhXYEM5IUhmLjlECRi3WlQNy1pD1JzTluQUANTeTVQlBaF1jQzcY0K8w493GgZ1m1Qp132rd646PTfTmpL6X3rA2jV0ATtzrQiIAfpnd42TQGpYAIlSTm0WUsOkJyVHsIQgEWxCAXZ44mY",
    imageAlt: "Cyberpunk 2077 Night City Rainy Street",
    tags: ["RPG de Acción", "Distopía Urbana", "CD PROJEKT RED"],
    title: "Cyberpunk 2077: Phantom Liberty",
    subtitle: "REDengine 4 • DLSS 3.5 Path Traced",
    description:
      "Sumérgete en la megalópolis obsesionada con el poder, el glamur y la modificación corporal. Conviértete en V y busca el implante único que otorga la inmortalidad.",
    chips: ["Sandevistan Mk.5", "Mantis Blades", "Kiroshi Optics"],
    ctaLabel: "Sitio Oficial Night City",
    ctaIcon: "terminal",
    secondaryAction: "share",
  },
  {
    id: "elden-ring",
    slug: "elden-ring",
    shortName: "Elden Ring",
    category: "accion",
    theme: "ember-soft",
    badge: "Juego del Año (GOTY)",
    metascore: 96,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBIuV9lKDvC4Y3eRSiAjZUfTw2SDitfi-vAdQufwkJPXjP4X7H9K6gc_KJG-nVZ8Qz8-OqgbFb9yvlCY51e2250t9AaFU5bCjpzENnWdgpcY92S_dGketYMAQ9zeaebyRpUGHNYWD7ddtWF5j2m7lUV2YJBSvvev5hGr0QBAd3GOXBrFxu8k-lds7Cr5PqqSn0gZlF31YiyNggpqC4HyB6NFs65HgFfp7xKftazYi5Q",
    imageAlt: "Elden Ring Erdtree Golden Glow over Lands Between",
    tags: ["Souls-like", "Fantasía Oscura", "FromSoftware"],
    title: "Elden Ring: Shadow of the Erdtree",
    subtitle: "Hidetaka Miyazaki • George R.R. Martin",
    description:
      "Levántate, Sinluz, y déjate guiar por la gracia para esgrimir el poder del Círculo de Elden y convertirte en el Señor del Círculo en las míticas Tierras Intermedias.",
    loreRow: { text: "Gracia Perdida Sincronizada", badge: "100% RUN" },
    ctaLabel: "Explorar Tierras Intermedias",
    ctaIcon: "compass",
    secondaryAction: "bookmark",
  },
  {
    id: "silent-hill-2",
    slug: "silent-hill-2",
    shortName: "Silent Hill 2",
    category: "terror",
    theme: "crimson",
    badge: "Survival Horror 4K",
    metascore: 89,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBIuV9lKDvC4Y3eRSiAjZUfTw2SDitfi-vAdQufwkJPXjP4X7H9K6gc_KJG-nVZ8Qz8-OqgbFb9yvlCY51e2250t9AaFU5bCjpzENnWdgpcY92S_dGketYMAQ9zeaebyRpUGHNYWD7ddtWF5j2m7lUV2YJBSvvev5hGr0QBAd3GOXBrFxu8k-lds7Cr5PqqSn0gZlF31YiyNggpqC4HyB6NFs65HgFfp7xKftazYi5Q",
    imageAlt: "Silent Hill 2 Foggy Horror Atmosphere",
    tags: ["Terror Psicológico", "Supervivencia", "Bloober Team"],
    title: "Silent Hill 2: Remake",
    subtitle: "Unreal Engine 5 • Audio 3D Espacial",
    description:
      "Adéntrate en la niebla opresiva de Silent Hill tras recibir una carta imposible. Atmosfera sofocante, horror psicológico puro y sombras con trazado de rayos.",
    specs: [
      { label: "Iluminación", value: "Lumen Global Fog" },
      { label: "Nivel de Tensión", value: "Psicológico Extremo", highlight: true },
    ],
    ctaLabel: "Explorar Archivo Terror",
    ctaIcon: "skull",
    secondaryAction: "bookmark",
  },
  {
    id: "horizon",
    slug: "horizon",
    shortName: "Horizon",
    category: "ciencia-ficcion",
    theme: "cyber",
    badge: "PlayStation Studios",
    metascore: 88,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDXynehchOJW9myQvXrpuGFjT_gfxkqz-5eJuPr8Nf5AL9MWDDOXZVxsRnfuYFulG2VqOCKPAL8QsfBa5TMqc932TFNsKe_JjmWSu2r4zYFYay93kLTptFtLiGwf3npyctd0La4IB5uY7k2ebOgXM9RdyjRlWG5wCFdQNnvwuqhXAR8hXiXzOtZ600IKsN-ppxHwMomxioF5VdmiGvk0mJYANT0jNHzNv65YmfR1u0K",
    imageAlt: "Horizon Forbidden West Aloy Facing Ancient Machine Ruins",
    tags: ["Acción / Aventura", "Post-apocalíptico", "Guerrilla Games"],
    title: "Horizon Forbidden West: Complete Edition",
    subtitle: "Decima Engine • DualSense Haptic Ready",
    description:
      "Acompaña a Aloy mientras desafía el Oeste Prohibido, una frontera majestuosa pero letal que oculta misteriosas amenazas y máquinas colosales.",
    specs: [
      { label: "Ecosistema", value: "Costa Pacífica Ruinosa" },
      { label: "Amenaza Primaria", value: "Tremortusk Alpha", highlight: true },
    ],
    ctaLabel: "Detalles Oficiales",
    ctaIcon: "info",
    secondaryAction: "share",
  },
];