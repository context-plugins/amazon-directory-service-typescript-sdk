import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RejectSharedDirectoryResult = {
  /** Identifier of the shared directory in the directory consumer account. */
  sharedDirectoryId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rejectSharedDirectoryResultSchema: Schema<RejectSharedDirectoryResult> =
  s.object<RejectSharedDirectoryResult>(
    {
      sharedDirectoryId: s.optional(s.string()),
      _keysMap: {
        sharedDirectoryId: "SharedDirectoryId",
      },
    },
    { additionalProperties: s.json() },
  );
