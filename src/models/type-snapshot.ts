import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The snapshot type. */
export const TypeSnapshot = {
  Auto: "Auto",
  Manual: "Manual",
} as const;
export type TypeSnapshot = (typeof TypeSnapshot)[keyof typeof TypeSnapshot] | (string & {});

export const typeSnapshotSchema: EnumSchema<TypeSnapshot> = s.enumOf<TypeSnapshot>(TypeSnapshot);
