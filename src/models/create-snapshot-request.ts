import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateSnapshotRequest = {
  /** The identifier of the directory of which to take a snapshot. */
  directoryId: string;
  /** The descriptive name to apply to the snapshot. */
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createSnapshotRequestSchema: Schema<CreateSnapshotRequest> = s.object<CreateSnapshotRequest>(
  {
    directoryId: s.string(),
    name: s.optional(s.string()),
    _keysMap: {
      directoryId: "DirectoryId",
      name: "Name",
    },
  },
  { additionalProperties: s.json() },
);
