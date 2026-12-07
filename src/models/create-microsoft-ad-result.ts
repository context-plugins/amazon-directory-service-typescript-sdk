import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateMicrosoftAdResult = {
  /** The identifier of the directory that was created. */
  directoryId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createMicrosoftAdResultSchema: Schema<CreateMicrosoftAdResult> =
  s.object<CreateMicrosoftAdResult>(
    {
      directoryId: s.optional(s.string()),
      _keysMap: {
        directoryId: "DirectoryId",
      },
    },
    { additionalProperties: s.json() },
  );
