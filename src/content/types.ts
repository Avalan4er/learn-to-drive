/** Content data types. Content holds data and assets only — no logic. */

export type ThemeId = string;
export type LessonId = string;
export type ItemId = string;
export type FormId = string;
export type OptionId = string;

export type Theme = {
  id: ThemeId;
  title: string;
  order: number;
  description: string;
};

export type Lesson = {
  id: LessonId;
  themeId: ThemeId;
  title: string;
  order: number;
  itemIds: ItemId[];
};

export type ImageKind = "sign" | "scene" | "marking";

/** Asset id relative to the asset folder for its kind, e.g. `3.1` or `inter-main`. */
export type ImageRef = { kind: ImageKind; id: string };

export type Option = {
  id: OptionId;
  text?: string;
  image?: ImageRef;
  /** Alt text for the option image; never states the answer. */
  alt?: string;
};

export type FormKind = "image-to-text" | "text-to-image" | "scenario" | "text";

export type Form = {
  id: FormId;
  kind: FormKind;
  prompt: string;
  image?: ImageRef;
  /** Alt for the prompt image: describes the drawing, never the answer. */
  imageAlt?: string;
  options: Option[];
  answerId: OptionId;
};

export type Item = {
  id: ItemId;
  lessonId: LessonId;
  /** What the item teaches, e.g. «Знак 3.1 «Въезд запрещён»». */
  concept: string;
  /** One original line shown after every answer. Never copied from reference material. */
  explanation: string;
  forms: Form[];
};

/** Where an asset lives under `src/content/assets/`. */
export function assetPath(ref: ImageRef): string {
  if (ref.kind === "sign") return `assets/signs/${ref.id}.svg`;
  if (ref.kind === "scene") return `assets/scenes/${ref.id}.svg`;
  return `assets/markings/${ref.id}.svg`;
}
