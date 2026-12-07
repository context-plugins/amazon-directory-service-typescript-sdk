import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  osVersionOsUpdateSettingsSchema,
  type OsVersionOsUpdateSettings,
} from "./os-version-os-update-settings.js";

export type OsUpdateSettings = {
  /** OS version that the directory needs to be updated to. */
  osVersion?: OsVersionOsUpdateSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const osUpdateSettingsSchema: Schema<OsUpdateSettings> = s.object<OsUpdateSettings>(
  {
    osVersion: s.optional(s.lazy(() => osVersionOsUpdateSettingsSchema)),
    _keysMap: {
      osVersion: "OSVersion",
    },
  },
  { additionalProperties: s.json() },
);
