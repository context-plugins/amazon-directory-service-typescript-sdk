import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The current status of the CA enrollment policy. This indicates if automatic certificate
 * enrollment is currently active, inactive, or in a transitional state. Valid values: IN_PROGRESS -
 * The policy is being activated T SUCCESS - The policy is active and automatic certificate
 * enrollment is operational FAILED - The policy activation or deactivation failed DISABLING - The
 * policy is being deactivated DISABLED - The policy is inactive and automatic certificate
 * enrollment is not available IMPAIRED - Network connectivity is impaired.
 */
export const CaEnrollmentPolicyStatus = {
  InProgress: "InProgress",
  Success: "Success",
  Failed: "Failed",
  Disabling: "Disabling",
  Disabled: "Disabled",
  Impaired: "Impaired",
} as const;
export type CaEnrollmentPolicyStatus =
  | (typeof CaEnrollmentPolicyStatus)[keyof typeof CaEnrollmentPolicyStatus]
  | (string & {});

export const caEnrollmentPolicyStatusSchema: EnumSchema<CaEnrollmentPolicyStatus> =
  s.enumOf<CaEnrollmentPolicyStatus>(CaEnrollmentPolicyStatus);
