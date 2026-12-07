import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { radiusSettingsSchema, type RadiusSettings } from "./radius-settings.js";

export type UpdateRadiusRequest = {
  /** The identifier of the directory for which to update the RADIUS server information. */
  directoryId: string;
  radiusSettings: RadiusSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateRadiusRequestSchema: Schema<UpdateRadiusRequest> = s.object<UpdateRadiusRequest>(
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
