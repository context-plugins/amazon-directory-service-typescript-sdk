import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetEnableDirectoryDataAccess = {
  DirectoryService20150416EnableDirectoryDataAccess: "DirectoryService_20150416.EnableDirectoryDataAccess",
} as const;
export type XAmzTargetEnableDirectoryDataAccess =
  | (typeof XAmzTargetEnableDirectoryDataAccess)[keyof typeof XAmzTargetEnableDirectoryDataAccess]
  | (string & {});

export const xAmzTargetEnableDirectoryDataAccessSchema: EnumSchema<XAmzTargetEnableDirectoryDataAccess> =
  s.enumOf<XAmzTargetEnableDirectoryDataAccess>(XAmzTargetEnableDirectoryDataAccess);
