import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetShareDirectory = {
  DirectoryService20150416ShareDirectory: "DirectoryService_20150416.ShareDirectory",
} as const;
export type XAmzTargetShareDirectory =
  | (typeof XAmzTargetShareDirectory)[keyof typeof XAmzTargetShareDirectory]
  | (string & {});

export const xAmzTargetShareDirectorySchema: EnumSchema<XAmzTargetShareDirectory> =
  s.enumOf<XAmzTargetShareDirectory>(XAmzTargetShareDirectory);
