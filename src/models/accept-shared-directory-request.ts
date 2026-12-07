import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AcceptSharedDirectoryRequest = {
  /**
   * Identifier of the shared directory in the directory consumer account. This identifier is
   * different for each directory owner account.
   */
  sharedDirectoryId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acceptSharedDirectoryRequestSchema: Schema<AcceptSharedDirectoryRequest> =
  s.object<AcceptSharedDirectoryRequest>(
    {
      sharedDirectoryId: s.string(),
      _keysMap: {
        sharedDirectoryId: "SharedDirectoryId",
      },
    },
    { additionalProperties: s.json() },
  );
