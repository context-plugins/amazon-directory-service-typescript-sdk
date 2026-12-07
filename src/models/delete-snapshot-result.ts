import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteSnapshotResult = {
  /** The identifier of the directory snapshot that was deleted. */
  snapshotId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteSnapshotResultSchema: Schema<DeleteSnapshotResult> = s.object<DeleteSnapshotResult>(
  {
    snapshotId: s.optional(s.string()),
    _keysMap: {
      snapshotId: "SnapshotId",
    },
  },
  { additionalProperties: s.json() },
);
