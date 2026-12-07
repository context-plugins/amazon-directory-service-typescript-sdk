import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { osUpdateSettingsSchema, type OsUpdateSettings } from "./os-update-settings.js";

export type UpdateValue = {
  osUpdateSettings?: OsUpdateSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateValueSchema: Schema<UpdateValue> = s.object<UpdateValue>(
  {
    osUpdateSettings: s.optional(s.lazy(() => osUpdateSettingsSchema)),
    _keysMap: {
      osUpdateSettings: "OSUpdateSettings",
    },
  },
  { additionalProperties: s.json() },
);
