import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RestoreFromSnapshotRequest = {
  /** The identifier of the snapshot to restore from. */
  snapshotId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const restoreFromSnapshotRequestSchema: Schema<RestoreFromSnapshotRequest> =
  s.object<RestoreFromSnapshotRequest>(
    {
      snapshotId: s.string(),
      _keysMap: {
        snapshotId: "SnapshotId",
      },
    },
    { additionalProperties: s.json() },
  );
