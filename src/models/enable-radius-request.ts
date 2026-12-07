import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { radiusSettingsSchema, type RadiusSettings } from "./radius-settings.js";

export type EnableRadiusRequest = {
  /** The identifier of the directory for which to enable MFA. */
  directoryId: string;
  radiusSettings: RadiusSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableRadiusRequestSchema: Schema<EnableRadiusRequest> = s.object<EnableRadiusRequest>(
  {
    directoryId: s.string(),
    radiusSettings: radiusSettingsSchema,
    _keysMap: {
      directoryId: "DirectoryId",
      radiusSettings: "RadiusSettings",
    },
  },
  { additionalProperties: s.json() },
);
