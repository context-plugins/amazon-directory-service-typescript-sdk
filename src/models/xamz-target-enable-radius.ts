import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetEnableRadius = {
  DirectoryService20150416EnableRadius: "DirectoryService_20150416.EnableRadius",
} as const;
export type XAmzTargetEnableRadius =
  | (typeof XAmzTargetEnableRadius)[keyof typeof XAmzTargetEnableRadius]
  | (string & {});

export const xAmzTargetEnableRadiusSchema: EnumSchema<XAmzTargetEnableRadius> =
  s.enumOf<XAmzTargetEnableRadius>(XAmzTargetEnableRadius);
