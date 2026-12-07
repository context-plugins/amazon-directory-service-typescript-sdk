import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteTrust = {
  DirectoryService20150416DeleteTrust: "DirectoryService_20150416.DeleteTrust",
} as const;
export type XAmzTargetDeleteTrust =
  | (typeof XAmzTargetDeleteTrust)[keyof typeof XAmzTargetDeleteTrust]
  | (string & {});

export const xAmzTargetDeleteTrustSchema: EnumSchema<XAmzTargetDeleteTrust> =
  s.enumOf<XAmzTargetDeleteTrust>(XAmzTargetDeleteTrust);
