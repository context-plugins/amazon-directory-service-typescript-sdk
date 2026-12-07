import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAwsDirectoryServiceCaEnrollmentPolicyApi = {
  DirectoryService20150416DescribeCaEnrollmentPolicy: "DirectoryService_20150416.DescribeCAEnrollmentPolicy",
} as const;
export type XAmzTargetAwsDirectoryServiceCaEnrollmentPolicyApi =
  | (typeof XAmzTargetAwsDirectoryServiceCaEnrollmentPolicyApi)[keyof typeof XAmzTargetAwsDirectoryServiceCaEnrollmentPolicyApi]
  | (string & {});

export const xAmzTargetAwsDirectoryServiceCaEnrollmentPolicyApiSchema: EnumSchema<XAmzTargetAwsDirectoryServiceCaEnrollmentPolicyApi> =
  s.enumOf<XAmzTargetAwsDirectoryServiceCaEnrollmentPolicyApi>(
    XAmzTargetAwsDirectoryServiceCaEnrollmentPolicyApi,
  );
