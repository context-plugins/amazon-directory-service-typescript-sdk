import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteDirectory = {
  DirectoryService20150416DeleteDirectory: "DirectoryService_20150416.DeleteDirectory",
} as const;
export type XAmzTargetDeleteDirectory =
  | (typeof XAmzTargetDeleteDirectory)[keyof typeof XAmzTargetDeleteDirectory]
  | (string & {});

export const xAmzTargetDeleteDirectorySchema: EnumSchema<XAmzTargetDeleteDirectory> =
  s.enumOf<XAmzTargetDeleteDirectory>(XAmzTargetDeleteDirectory);
