import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UnshareDirectoryResult = {
  /**
   * Identifier of the directory stored in the directory consumer account that is to be unshared
   * from the specified directory (DirectoryId).
   */
  sharedDirectoryId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unshareDirectoryResultSchema: Schema<UnshareDirectoryResult> = s.object<UnshareDirectoryResult>(
  {
    sharedDirectoryId: s.optional(s.string()),
    _keysMap: {
      sharedDirectoryId: "SharedDirectoryId",
    },
  },
  { additionalProperties: s.json() },
);
