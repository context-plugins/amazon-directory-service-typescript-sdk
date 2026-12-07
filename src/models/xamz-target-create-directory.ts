import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateDirectory = {
  DirectoryService20150416CreateDirectory: "DirectoryService_20150416.CreateDirectory",
} as const;
export type XAmzTargetCreateDirectory =
  | (typeof XAmzTargetCreateDirectory)[keyof typeof XAmzTargetCreateDirectory]
  | (string & {});

export const xAmzTargetCreateDirectorySchema: EnumSchema<XAmzTargetCreateDirectory> =
  s.enumOf<XAmzTargetCreateDirectory>(XAmzTargetCreateDirectory);
