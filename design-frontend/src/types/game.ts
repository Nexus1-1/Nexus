export type CategoryId = "all" | "accion" | "terror" | "ciencia-ficcion";

export interface CategoryTab {
  id: CategoryId;
  label: string;
  accent: "cyber" | "ember" | "crimson";
}

export interface ShowcaseSpec {
  label: string;
  value: string;
  highlight?: boolean;
}

export interface ShowcaseGame {
  id: string;
  slug: string;
  shortName: string;
  category: Exclude<CategoryId, "all">;
  theme: "cyber" | "ember" | "ember-soft" | "crimson";
  badge: string;
  metascore: number;
  image: string;
  imageAlt: string;
  tags: string[];
  title: string;
  subtitle: string;
  description: string;
  specs?: ShowcaseSpec[];
  chips?: string[];
  loreRow?: { text: string; badge: string };
  ctaLabel: string;
  ctaIcon: "globe" | "terminal" | "compass" | "info" | "skull";
  secondaryAction: "bookmark" | "share";
  /** Campos opcionales que pueden venir de la base de datos */
  valoracion?: string | number | null;
  created_at?: string;
}

/** Respuesta mínima esperada desde el backend / Supabase */
export interface DbVideojuego {
  id: string;
  created_at?: string;
  valoracion?: string | number | null;
  title?: string;
  nombre?: string;
  name?: string;
  description?: string;
  descripcion?: string;
  image?: string;
  imagen?: string;
  category?: string;
  categoria?: string;
  metascore?: number;
  rating?: number;
  [key: string]: unknown;
}
