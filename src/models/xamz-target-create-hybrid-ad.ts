import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateHybridAd = {
  DirectoryService20150416CreateHybridAd: "DirectoryService_20150416.CreateHybridAD",
} as const;
export type XAmzTargetCreateHybridAd =
  | (typeof XAmzTargetCreateHybridAd)[keyof typeof XAmzTargetCreateHybridAd]
  | (string & {});

export const xAmzTargetCreateHybridAdSchema: EnumSchema<XAmzTargetCreateHybridAd> =
  s.enumOf<XAmzTargetCreateHybridAd>(XAmzTargetCreateHybridAd);
