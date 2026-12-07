import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectDirectoryResult = {
  /** The identifier of the new directory. */
  directoryId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectDirectoryResultSchema: Schema<ConnectDirectoryResult> = s.object<ConnectDirectoryResult>(
  {
    directoryId: s.optional(s.string()),
    _keysMap: {
      directoryId: "DirectoryId",
    },
  },
  { additionalProperties: s.json() },
);
