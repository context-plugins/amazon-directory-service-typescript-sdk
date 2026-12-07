import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsDirectoryServiceAwsDirectoryServiceApi = {
  DirectoryService20150416AcceptSharedDirectory: "DirectoryService_20150416.AcceptSharedDirectory",
} as const;
export type XAmzTargetAwsDirectoryServiceAwsDirectoryServiceApi =
  | (typeof XAmzTargetAwsDirectoryServiceAwsDirectoryServiceApi)[keyof typeof XAmzTargetAwsDirectoryServiceAwsDirectoryServiceApi]
  | (string & {});

export const xAmzTargetAwsDirectoryServiceAwsDirectoryServiceApiSchema: EnumSchema<XAmzTargetAwsDirectoryServiceAwsDirectoryServiceApi> =
  s.enumOf<XAmzTargetAwsDirectoryServiceAwsDirectoryServiceApi>(
    XAmzTargetAwsDirectoryServiceAwsDirectoryServiceApi,
  );
