import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeLdapsSettings = {
  DirectoryService20150416DescribeLdapsSettings: "DirectoryService_20150416.DescribeLDAPSSettings",
} as const;
export type XAmzTargetDescribeLdapsSettings =
  | (typeof XAmzTargetDescribeLdapsSettings)[keyof typeof XAmzTargetDescribeLdapsSettings]
  | (string & {});

export const xAmzTargetDescribeLdapsSettingsSchema: EnumSchema<XAmzTargetDescribeLdapsSettings> =
  s.enumOf<XAmzTargetDescribeLdapsSettings>(XAmzTargetDescribeLdapsSettings);
