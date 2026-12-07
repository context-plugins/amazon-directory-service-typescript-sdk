import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateSettings = {
  DirectoryService20150416UpdateSettings: "DirectoryService_20150416.UpdateSettings",
} as const;
export type XAmzTargetUpdateSettings =
  | (typeof XAmzTargetUpdateSettings)[keyof typeof XAmzTargetUpdateSettings]
  | (string & {});

export const xAmzTargetUpdateSettingsSchema: EnumSchema<XAmzTargetUpdateSettings> =
  s.enumOf<XAmzTargetUpdateSettings>(XAmzTargetUpdateSettings);
