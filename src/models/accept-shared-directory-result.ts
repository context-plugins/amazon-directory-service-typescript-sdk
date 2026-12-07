import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sharedDirectorySchema, type SharedDirectory } from "./shared-directory.js";

export type AcceptSharedDirectoryResult = {
  sharedDirectory?: SharedDirectory;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const acceptSharedDirectoryResultSchema: Schema<AcceptSharedDirectoryResult> =
  s.object<AcceptSharedDirectoryResult>(
    {
      sharedDirectory: s.optional(s.lazy(() => sharedDirectorySchema)),
      _keysMap: {
        sharedDirectory: "SharedDirectory",
      },
    },
    { additionalProperties: s.json() },
  );
