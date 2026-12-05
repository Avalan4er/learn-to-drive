import type { Item, Lesson } from "../types";
import { items as l1Items, lesson as l1Lesson } from "./l1-signs-first";
import { items as l2Items, lesson as l2Lesson } from "./l2-intersections-first";
import { items as l3Items, lesson as l3Lesson } from "./l3-lights-stopline";
import { items as l4Items, lesson as l4Lesson } from "./l4-markings-first";
import { items as l5Items, lesson as l5Lesson } from "./l5-signs-zone";
import { items as l6Items, lesson as l6Lesson } from "./l6-lights-extra";
import { items as l7Items, lesson as l7Lesson } from "./l7-speed-limits";
import { items as l8Items, lesson as l8Lesson } from "./l8-maneuvers";
import { items as l9Items, lesson as l9Lesson } from "./l9-parking";
import { items as l10Items, lesson as l10Lesson } from "./l10-documents";
import { items as l11Items, lesson as l11Lesson } from "./l11-inspection";
import { items as l12Items, lesson as l12Lesson } from "./l12-accident";
import {
  items as l13Items,
  lesson as l13Lesson,
} from "./l13-intersections-extra";
import { items as l14Items, lesson as l14Lesson } from "./l14-special-signals";
import { items as l15Items, lesson as l15Lesson } from "./l15-lights-driving";
import {
  items as l16Items,
  lesson as l16Lesson,
} from "./l16-pedestrian-crossings";
import { items as l17Items, lesson as l17Lesson } from "./l17-pedestrians";
import { items as l18Items, lesson as l18Lesson } from "./l18-railroad-route";
import { items as l19Items, lesson as l19Lesson } from "./l19-maneuvering";
import { items as l20Items, lesson as l20Lesson } from "./l20-lane-position";
import {
  items as l21Items,
  lesson as l21Lesson,
} from "./l21-overtaking-towing";
import { items as l22Items, lesson as l22Lesson } from "./l22-carrying-people";
import {
  items as l23Items,
  lesson as l23Lesson,
} from "./l23-cargo-and-training";
import { items as l24Items, lesson as l24Lesson } from "./l24-bicycles";
import { items as l25Items, lesson as l25Lesson } from "./l25-mopeds-sim";
import { items as l26Items, lesson as l26Lesson } from "./l26-horse-vehicles";
import { items as l27Items, lesson as l27Lesson } from "./l27-highways";
import { items as l28Items, lesson as l28Lesson } from "./l28-driving-hours";
import { items as l29Items, lesson as l29Lesson } from "./l29-terms";
import { items as l30Items, lesson as l30Lesson } from "./l30-driver-duties";
import { items as l31Items, lesson as l31Lesson } from "./l31-light-signals";
import { items as l32Items, lesson as l32Lesson } from "./l32-parking-gaps";
import {
  items as l33Items,
  lesson as l33Lesson,
} from "./l33-intersections-gaps";
import { items as l34Items, lesson as l34Lesson } from "./l34-speed-gaps";

/** Content batches are added here; the curriculum order is set by each lesson's `order`. */
export const lessons: Lesson[] = [
  l1Lesson,
  l2Lesson,
  l3Lesson,
  l4Lesson,
  l5Lesson,
  l6Lesson,
  l7Lesson,
  l8Lesson,
  l9Lesson,
  l10Lesson,
  l11Lesson,
  l12Lesson,
  l13Lesson,
  l14Lesson,
  l15Lesson,
  l16Lesson,
  l17Lesson,
  l18Lesson,
  l19Lesson,
  l20Lesson,
  l21Lesson,
  l22Lesson,
  l23Lesson,
  l24Lesson,
  l25Lesson,
  l26Lesson,
  l27Lesson,
  l28Lesson,
  l29Lesson,
  l30Lesson,
  l31Lesson,
  l32Lesson,
  l33Lesson,
  l34Lesson,
];
export const items: Item[] = [
  ...l1Items,
  ...l2Items,
  ...l3Items,
  ...l4Items,
  ...l5Items,
  ...l6Items,
  ...l7Items,
  ...l8Items,
  ...l9Items,
  ...l10Items,
  ...l11Items,
  ...l12Items,
  ...l13Items,
  ...l14Items,
  ...l15Items,
  ...l16Items,
  ...l17Items,
  ...l18Items,
  ...l19Items,
  ...l20Items,
  ...l21Items,
  ...l22Items,
  ...l23Items,
  ...l24Items,
  ...l25Items,
  ...l26Items,
  ...l27Items,
  ...l28Items,
  ...l29Items,
  ...l30Items,
  ...l31Items,
  ...l32Items,
  ...l33Items,
  ...l34Items,
];
