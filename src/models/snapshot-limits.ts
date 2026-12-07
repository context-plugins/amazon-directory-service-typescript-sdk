import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SnapshotLimits = {
  /** The maximum number of manual snapshots allowed. */
  manualSnapshotsLimit?: number;
  /** The current number of manual snapshots of the directory. */
  manualSnapshotsCurrentCount?: number;
  /** Indicates if the manual snapshot limit has been reached. */
  manualSnapshotsLimitReached?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snapshotLimitsSchema: Schema<SnapshotLimits> = s.object<SnapshotLimits>(
  {
    manualSnapshotsLimit: s.optional(s.int()),
    manualSnapshotsCurrentCount: s.optional(s.int()),
    manualSnapshotsLimitReached: s.optional(s.boolean()),
    _keysMap: {
      manualSnapshotsLimit: "ManualSnapshotsLimit",
      manualSnapshotsCurrentCount: "ManualSnapshotsCurrentCount",
      manualSnapshotsLimitReached: "ManualSnapshotsLimitReached",
    },
  },
  { additionalProperties: s.json() },
);
