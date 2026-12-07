import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateHybridAdResult = {
  /** The unique identifier of the newly created hybrid directory. */
  directoryId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createHybridAdResultSchema: Schema<CreateHybridAdResult> = s.object<CreateHybridAdResult>(
  {
    directoryId: s.optional(s.string()),
    _keysMap: {
      directoryId: "DirectoryId",
    },
  },
  { additionalProperties: s.json() },
);
