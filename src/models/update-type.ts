import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of updates you want to describe for the directory. */
export const UpdateType = {
  Os: "OS",
  Network: "NETWORK",
  Size: "SIZE",
} as const;
export type UpdateType = (typeof UpdateType)[keyof typeof UpdateType] | (string & {});

export const updateTypeSchema: EnumSchema<UpdateType> = s.enumOf<UpdateType>(UpdateType);
