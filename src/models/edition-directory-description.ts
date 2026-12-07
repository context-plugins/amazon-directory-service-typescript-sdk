import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The edition associated with this directory. */
export const EditionDirectoryDescription = {
  Enterprise: "Enterprise",
  Standard: "Standard",
  Hybrid: "Hybrid",
} as const;
export type EditionDirectoryDescription =
  | (typeof EditionDirectoryDescription)[keyof typeof EditionDirectoryDescription]
  | (string & {});

export const editionDirectoryDescriptionSchema: EnumSchema<EditionDirectoryDescription> =
  s.enumOf<EditionDirectoryDescription>(EditionDirectoryDescription);
