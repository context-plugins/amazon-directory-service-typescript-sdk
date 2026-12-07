import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetEnableLdaps = {
  DirectoryService20150416EnableLdaps: "DirectoryService_20150416.EnableLDAPS",
} as const;
export type XAmzTargetEnableLdaps =
  | (typeof XAmzTargetEnableLdaps)[keyof typeof XAmzTargetEnableLdaps]
  | (string & {});

export const xAmzTargetEnableLdapsSchema: EnumSchema<XAmzTargetEnableLdaps> =
  s.enumOf<XAmzTargetEnableLdaps>(XAmzTargetEnableLdaps);
