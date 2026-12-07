import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisableLdaps = {
  DirectoryService20150416DisableLdaps: "DirectoryService_20150416.DisableLDAPS",
} as const;
export type XAmzTargetDisableLdaps =
  | (typeof XAmzTargetDisableLdaps)[keyof typeof XAmzTargetDisableLdaps]
  | (string & {});

export const xAmzTargetDisableLdapsSchema: EnumSchema<XAmzTargetDisableLdaps> =
  s.enumOf<XAmzTargetDisableLdaps>(XAmzTargetDisableLdaps);
