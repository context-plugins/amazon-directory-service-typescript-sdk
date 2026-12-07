import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The directory size. */
export const SizeDirectoryDescription = {
  Small: "Small",
  Large: "Large",
} as const;
export type SizeDirectoryDescription =
  | (typeof SizeDirectoryDescription)[keyof typeof SizeDirectoryDescription]
  | (string & {});

export const sizeDirectoryDescriptionSchema: EnumSchema<SizeDirectoryDescription> =
  s.enumOf<SizeDirectoryDescription>(SizeDirectoryDescription);
