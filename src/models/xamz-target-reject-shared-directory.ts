import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRejectSharedDirectory = {
  DirectoryService20150416RejectSharedDirectory: "DirectoryService_20150416.RejectSharedDirectory",
} as const;
export type XAmzTargetRejectSharedDirectory =
  | (typeof XAmzTargetRejectSharedDirectory)[keyof typeof XAmzTargetRejectSharedDirectory]
  | (string & {});

export const xAmzTargetRejectSharedDirectorySchema: EnumSchema<XAmzTargetRejectSharedDirectory> =
  s.enumOf<XAmzTargetRejectSharedDirectory>(XAmzTargetRejectSharedDirectory);
