import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUnshareDirectory = {
  DirectoryService20150416UnshareDirectory: "DirectoryService_20150416.UnshareDirectory",
} as const;
export type XAmzTargetUnshareDirectory =
  | (typeof XAmzTargetUnshareDirectory)[keyof typeof XAmzTargetUnshareDirectory]
  | (string & {});

export const xAmzTargetUnshareDirectorySchema: EnumSchema<XAmzTargetUnshareDirectory> =
  s.enumOf<XAmzTargetUnshareDirectory>(XAmzTargetUnshareDirectory);
