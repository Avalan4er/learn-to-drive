import type { Item, Lesson } from "../types";
import { items as l1Items, lesson as l1Lesson } from "./l1-signs-first";

/** Content batches are added here; the curriculum order is set by each lesson's `order`. */
export const lessons: Lesson[] = [l1Lesson];
export const items: Item[] = [...l1Items];
