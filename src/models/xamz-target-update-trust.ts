import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateTrust = {
  DirectoryService20150416UpdateTrust: "DirectoryService_20150416.UpdateTrust",
} as const;
export type XAmzTargetUpdateTrust =
  | (typeof XAmzTargetUpdateTrust)[keyof typeof XAmzTargetUpdateTrust]
  | (string & {});

export const xAmzTargetUpdateTrustSchema: EnumSchema<XAmzTargetUpdateTrust> =
  s.enumOf<XAmzTargetUpdateTrust>(XAmzTargetUpdateTrust);
