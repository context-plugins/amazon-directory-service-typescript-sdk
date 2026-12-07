import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSnapshotSchema, type StatusSnapshot } from "./status-snapshot.js";
import { typeSnapshotSchema, type TypeSnapshot } from "./type-snapshot.js";

export type Snapshot = {
  /** The directory identifier. */
  directoryId?: string;
  /** The snapshot identifier. */
  snapshotId?: string;
  /** The snapshot type. */
  type?: TypeSnapshot;
  /** The descriptive name of the snapshot. */
  name?: string;
  /** The snapshot status. */
  status?: StatusSnapshot;
  /** The date and time that the snapshot was taken. */
  startTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const snapshotSchema: Schema<Snapshot> = s.object<Snapshot>(
  {
    directoryId: s.optional(s.string()),
    snapshotId: s.optional(s.string()),
    type: s.optional(s.lazy(() => typeSnapshotSchema)),
    name: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusSnapshotSchema)),
    startTime: s.optional(s.dateTime()),
    _keysMap: {
      directoryId: "DirectoryId",
      snapshotId: "SnapshotId",
      type: "Type",
      name: "Name",
      status: "Status",
      startTime: "StartTime",
    },
  },
  { additionalProperties: s.json() },
);
