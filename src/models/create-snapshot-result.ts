import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateSnapshotResult = {
  /** The identifier of the snapshot that was created. */
  snapshotId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSnapshotResultSchema: Schema<CreateSnapshotResult> = s.object<CreateSnapshotResult>(
  {
    snapshotId: s.optional(s.string()),
    _keysMap: {
      snapshotId: "SnapshotId",
    },
  },
  { additionalProperties: s.json() },
);
