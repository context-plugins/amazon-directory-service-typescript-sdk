import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteSnapshotRequest = {
  /** The identifier of the directory snapshot to be deleted. */
  snapshotId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteSnapshotRequestSchema: Schema<DeleteSnapshotRequest> = s.object<DeleteSnapshotRequest>(
  {
    snapshotId: s.string(),
    _keysMap: {
      snapshotId: "SnapshotId",
    },
  },
  { additionalProperties: s.json() },
);
