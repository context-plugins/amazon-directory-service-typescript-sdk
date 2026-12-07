import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { settingSchema, type Setting } from "./setting.js";

export type UpdateSettingsRequest = {
  /** The identifier of the directory for which to update settings. */
  directoryId: string;
  /** The list of Setting objects. */
  settings: Setting[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateSettingsRequestSchema: Schema<UpdateSettingsRequest> = s.object<UpdateSettingsRequest>(
  {
    directoryId: s.string(),
    settings: s.array(s.lazy(() => settingSchema)),
    _keysMap: {
      directoryId: "DirectoryId",
      settings: "Settings",
    },
  },
  { additionalProperties: s.json() },
);
