import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsDirectoryServiceDirectoryDataAccessApi = {
  DirectoryService20150416DescribeDirectoryDataAccess:
    "DirectoryService_20150416.DescribeDirectoryDataAccess",
} as const;
export type XAmzTargetAwsDirectoryServiceDirectoryDataAccessApi =
  | (typeof XAmzTargetAwsDirectoryServiceDirectoryDataAccessApi)[keyof typeof XAmzTargetAwsDirectoryServiceDirectoryDataAccessApi]
  | (string & {});

export const xAmzTargetAwsDirectoryServiceDirectoryDataAccessApiSchema: EnumSchema<XAmzTargetAwsDirectoryServiceDirectoryDataAccessApi> =
  s.enumOf<XAmzTargetAwsDirectoryServiceDirectoryDataAccessApi>(
    XAmzTargetAwsDirectoryServiceDirectoryDataAccessApi,
  );
