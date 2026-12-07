import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { snapshotLimitsSchema, type SnapshotLimits } from "./snapshot-limits.js";

export type GetSnapshotLimitsResult = {
  snapshotLimits?: SnapshotLimits;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSnapshotLimitsResultSchema: Schema<GetSnapshotLimitsResult> =
  s.object<GetSnapshotLimitsResult>(
    {
      snapshotLimits: s.optional(s.lazy(() => snapshotLimitsSchema)),
      _keysMap: {
        snapshotLimits: "SnapshotLimits",
      },
    },
    { additionalProperties: s.json() },
  );
