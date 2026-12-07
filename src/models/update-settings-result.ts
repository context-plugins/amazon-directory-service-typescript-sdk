import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateSettingsResult = {
  /** The identifier of the directory. */
  directoryId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSettingsResultSchema: Schema<UpdateSettingsResult> = s.object<UpdateSettingsResult>(
  {
    directoryId: s.optional(s.string()),
    _keysMap: {
      directoryId: "DirectoryId",
    },
  },
  { additionalProperties: s.json() },
);
