import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the update performed on the directory. */
export const StatusUpdateInfoEntry = {
  Updated: "Updated",
  Updating: "Updating",
  UpdateFailed: "UpdateFailed",
} as const;
export type StatusUpdateInfoEntry =
  | (typeof StatusUpdateInfoEntry)[keyof typeof StatusUpdateInfoEntry]
  | (string & {});

export const statusUpdateInfoEntrySchema: EnumSchema<StatusUpdateInfoEntry> =
  s.enumOf<StatusUpdateInfoEntry>(StatusUpdateInfoEntry);
