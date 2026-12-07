import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the replication process for the specified Region. */
export const StatusRegionDescription = {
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
export type StatusRegionDescription =
  | (typeof StatusRegionDescription)[keyof typeof StatusRegionDescription]
  | (string & {});

export const statusRegionDescriptionSchema: EnumSchema<StatusRegionDescription> =
  s.enumOf<StatusRegionDescription>(StatusRegionDescription);
