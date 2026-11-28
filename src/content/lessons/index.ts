import type { Item, Lesson } from "../types";
import { items as l1Items, lesson as l1Lesson } from "./l1-signs-first";
import { items as l2Items, lesson as l2Lesson } from "./l2-intersections-first";
import { items as l3Items, lesson as l3Lesson } from "./l3-lights-stopline";

/** Content batches are added here; the curriculum order is set by each lesson's `order`. */
export const lessons: Lesson[] = [l1Lesson, l2Lesson, l3Lesson];
export const items: Item[] = [...l1Items, ...l2Items, ...l3Items];
