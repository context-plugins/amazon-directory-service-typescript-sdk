import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetVerifyTrust = {
  DirectoryService20150416VerifyTrust: "DirectoryService_20150416.VerifyTrust",
} as const;
export type XAmzTargetVerifyTrust =
  | (typeof XAmzTargetVerifyTrust)[keyof typeof XAmzTargetVerifyTrust]
  | (string & {});

export const xAmzTargetVerifyTrustSchema: EnumSchema<XAmzTargetVerifyTrust> =
  s.enumOf<XAmzTargetVerifyTrust>(XAmzTargetVerifyTrust);
