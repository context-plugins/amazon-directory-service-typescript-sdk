import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetEnableCaEnrollmentPolicy = {
  DirectoryService20150416EnableCaEnrollmentPolicy: "DirectoryService_20150416.EnableCAEnrollmentPolicy",
} as const;
export type XAmzTargetEnableCaEnrollmentPolicy =
  | (typeof XAmzTargetEnableCaEnrollmentPolicy)[keyof typeof XAmzTargetEnableCaEnrollmentPolicy]
  | (string & {});

export const xAmzTargetEnableCaEnrollmentPolicySchema: EnumSchema<XAmzTargetEnableCaEnrollmentPolicy> =
  s.enumOf<XAmzTargetEnableCaEnrollmentPolicy>(XAmzTargetEnableCaEnrollmentPolicy);
