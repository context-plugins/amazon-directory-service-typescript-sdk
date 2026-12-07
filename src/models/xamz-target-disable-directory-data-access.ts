import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisableDirectoryDataAccess = {
  DirectoryService20150416DisableDirectoryDataAccess: "DirectoryService_20150416.DisableDirectoryDataAccess",
} as const;
export type XAmzTargetDisableDirectoryDataAccess =
  | (typeof XAmzTargetDisableDirectoryDataAccess)[keyof typeof XAmzTargetDisableDirectoryDataAccess]
  | (string & {});

export const xAmzTargetDisableDirectoryDataAccessSchema: EnumSchema<XAmzTargetDisableDirectoryDataAccess> =
  s.enumOf<XAmzTargetDisableDirectoryDataAccess>(XAmzTargetDisableDirectoryDataAccess);
