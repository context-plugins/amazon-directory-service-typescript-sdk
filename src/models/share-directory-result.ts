import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ShareDirectoryResult = {
  /**
   * Identifier of the directory that is stored in the directory consumer account that is shared
   * from the specified directory (DirectoryId).
   */
  sharedDirectoryId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const shareDirectoryResultSchema: Schema<ShareDirectoryResult> = s.object<ShareDirectoryResult>(
  {
    sharedDirectoryId: s.optional(s.string()),
    _keysMap: {
      sharedDirectoryId: "SharedDirectoryId",
    },
  },
  { additionalProperties: s.json() },
);
