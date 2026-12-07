import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The target directory size for the update operation. */
export const DirectorySize = {
  Small: "Small",
  Large: "Large",
} as const;
export type DirectorySize = (typeof DirectorySize)[keyof typeof DirectorySize] | (string & {});

export const directorySizeSchema: EnumSchema<DirectorySize> = s.enumOf<DirectorySize>(DirectorySize);
