import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The snapshot status. */
export const StatusSnapshot = {
  Creating: "Creating",
  Completed: "Completed",
  Failed: "Failed",
} as const;
export type StatusSnapshot = (typeof StatusSnapshot)[keyof typeof StatusSnapshot] | (string & {});

export const statusSnapshotSchema: EnumSchema<StatusSnapshot> = s.enumOf<StatusSnapshot>(StatusSnapshot);
