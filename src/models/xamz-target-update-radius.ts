import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateRadius = {
  DirectoryService20150416UpdateRadius: "DirectoryService_20150416.UpdateRadius",
} as const;
export type XAmzTargetUpdateRadius =
  | (typeof XAmzTargetUpdateRadius)[keyof typeof XAmzTargetUpdateRadius]
  | (string & {});

export const xAmzTargetUpdateRadiusSchema: EnumSchema<XAmzTargetUpdateRadius> =
  s.enumOf<XAmzTargetUpdateRadius>(XAmzTargetUpdateRadius);
