import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteDirectoryRequest = {
  /** The identifier of the directory to delete. */
  directoryId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteDirectoryRequestSchema: Schema<DeleteDirectoryRequest> = s.object<DeleteDirectoryRequest>(
  {
    directoryId: s.string(),
    _keysMap: {
      directoryId: "DirectoryId",
    },
  },
  { additionalProperties: s.json() },
);
