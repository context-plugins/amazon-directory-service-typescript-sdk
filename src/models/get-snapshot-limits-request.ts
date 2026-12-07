import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetSnapshotLimitsRequest = {
  /** Contains the identifier of the directory to obtain the limits for. */
  directoryId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getSnapshotLimitsRequestSchema: Schema<GetSnapshotLimitsRequest> =
  s.object<GetSnapshotLimitsRequest>(
    {
      directoryId: s.string(),
      _keysMap: {
        directoryId: "DirectoryId",
      },
    },
    { additionalProperties: s.json() },
  );
