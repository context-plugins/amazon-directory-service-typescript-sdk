import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current stage of the directory. */
export const Stage = {
  Requested: "Requested",
  Creating: "Creating",
  Created: "Created",
  Active: "Active",
  Inoperable: "Inoperable",
  Impaired: "Impaired",
  Restoring: "Restoring",
  RestoreFailed: "RestoreFailed",
  Deleting: "Deleting",
  Deleted: "Deleted",
  Failed: "Failed",
  Updating: "Updating",
} as const;
export type Stage = (typeof Stage)[keyof typeof Stage] | (string & {});

export const stageSchema: EnumSchema<Stage> = s.enumOf<Stage>(Stage);
