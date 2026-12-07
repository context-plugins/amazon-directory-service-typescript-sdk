import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateTrust = {
  DirectoryService20150416CreateTrust: "DirectoryService_20150416.CreateTrust",
} as const;
export type XAmzTargetCreateTrust =
  | (typeof XAmzTargetCreateTrust)[keyof typeof XAmzTargetCreateTrust]
  | (string & {});

export const xAmzTargetCreateTrustSchema: EnumSchema<XAmzTargetCreateTrust> =
  s.enumOf<XAmzTargetCreateTrust>(XAmzTargetCreateTrust);
