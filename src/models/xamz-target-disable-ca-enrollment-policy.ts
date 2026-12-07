import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisableCaEnrollmentPolicy = {
  DirectoryService20150416DisableCaEnrollmentPolicy: "DirectoryService_20150416.DisableCAEnrollmentPolicy",
} as const;
export type XAmzTargetDisableCaEnrollmentPolicy =
  | (typeof XAmzTargetDisableCaEnrollmentPolicy)[keyof typeof XAmzTargetDisableCaEnrollmentPolicy]
  | (string & {});

export const xAmzTargetDisableCaEnrollmentPolicySchema: EnumSchema<XAmzTargetDisableCaEnrollmentPolicy> =
  s.enumOf<XAmzTargetDisableCaEnrollmentPolicy>(XAmzTargetDisableCaEnrollmentPolicy);
