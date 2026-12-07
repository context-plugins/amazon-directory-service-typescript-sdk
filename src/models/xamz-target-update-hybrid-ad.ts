import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateHybridAd = {
  DirectoryService20150416UpdateHybridAd: "DirectoryService_20150416.UpdateHybridAD",
} as const;
export type XAmzTargetUpdateHybridAd =
  | (typeof XAmzTargetUpdateHybridAd)[keyof typeof XAmzTargetUpdateHybridAd]
  | (string & {});

export const xAmzTargetUpdateHybridAdSchema: EnumSchema<XAmzTargetUpdateHybridAd> =
  s.enumOf<XAmzTargetUpdateHybridAd>(XAmzTargetUpdateHybridAd);
