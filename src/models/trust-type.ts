import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The trust relationship type. Forest is the default. */
export const TrustType = {
  Forest: "Forest",
  External: "External",
} as const;
export type TrustType = (typeof TrustType)[keyof typeof TrustType] | (string & {});

export const trustTypeSchema: EnumSchema<TrustType> = s.enumOf<TrustType>(TrustType);
