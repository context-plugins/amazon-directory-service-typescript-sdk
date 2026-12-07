import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateMicrosoftAd = {
  DirectoryService20150416CreateMicrosoftAd: "DirectoryService_20150416.CreateMicrosoftAD",
} as const;
export type XAmzTargetCreateMicrosoftAd =
  | (typeof XAmzTargetCreateMicrosoftAd)[keyof typeof XAmzTargetCreateMicrosoftAd]
  | (string & {});

export const xAmzTargetCreateMicrosoftAdSchema: EnumSchema<XAmzTargetCreateMicrosoftAd> =
  s.enumOf<XAmzTargetCreateMicrosoftAd>(XAmzTargetCreateMicrosoftAd);
