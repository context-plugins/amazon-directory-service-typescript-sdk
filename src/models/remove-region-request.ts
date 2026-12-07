import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveRegionRequest = {
  /** The identifier of the directory for which you want to remove Region replication. */
  directoryId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeRegionRequestSchema: Schema<RemoveRegionRequest> = s.object<RemoveRegionRequest>(
  {
    directoryId: s.string(),
    _keysMap: {
      directoryId: "DirectoryId",
    },
  },
  { additionalProperties: s.json() },
);
