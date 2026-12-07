import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Specifies whether the Region is the primary Region or an additional Region. */
export const RegionType = {
  Primary: "Primary",
  Additional: "Additional",
} as const;
export type RegionType = (typeof RegionType)[keyof typeof RegionType] | (string & {});

export const regionTypeSchema: EnumSchema<RegionType> = s.enumOf<RegionType>(RegionType);
