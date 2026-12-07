import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnableDirectoryDataAccessRequest = {
  /** The directory identifier. */
  directoryId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableDirectoryDataAccessRequestSchema: Schema<EnableDirectoryDataAccessRequest> =
  s.object<EnableDirectoryDataAccessRequest>(
    {
      directoryId: s.string(),
      _keysMap: {
        directoryId: "DirectoryId",
      },
    },
    { additionalProperties: s.json() },
  );
