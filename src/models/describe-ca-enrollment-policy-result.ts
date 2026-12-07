import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  caEnrollmentPolicyStatusSchema,
  type CaEnrollmentPolicyStatus,
} from "./ca-enrollment-policy-status.js";

export type DescribeCaEnrollmentPolicyResult = {
  /** The identifier of the directory associated with this CA enrollment policy. */
  directoryId?: string;
  /**
   * The Amazon Resource Name (ARN) of the Amazon Web Services Private Certificate Authority (PCA)
   * connector that is configured for automatic certificate enrollment in this directory.
   */
  pcaConnectorArn?: string;
  /**
   * The current status of the CA enrollment policy. This indicates if automatic certificate
   * enrollment is currently active, inactive, or in a transitional state. Valid values: IN_PROGRESS
   * - The policy is being activated T SUCCESS - The policy is active and automatic certificate
   * enrollment is operational FAILED - The policy activation or deactivation failed DISABLING - The
   * policy is being deactivated DISABLED - The policy is inactive and automatic certificate
   * enrollment is not available IMPAIRED - Network connectivity is impaired.
   */
  caEnrollmentPolicyStatus?: CaEnrollmentPolicyStatus;
  /** The date and time when the CA enrollment policy was last modified or updated. */
  lastUpdatedDateTime?: Date;
  /**
   * Additional information explaining the current status of the CA enrollment policy, particularly
   * useful when the policy is in an error or transitional state.
   */
  caEnrollmentPolicyStatusReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeCaEnrollmentPolicyResultSchema: Schema<DescribeCaEnrollmentPolicyResult> =
  s.object<DescribeCaEnrollmentPolicyResult>(
    {
      directoryId: s.optional(s.string()),
      pcaConnectorArn: s.optional(s.string()),
      caEnrollmentPolicyStatus: s.optional(s.lazy(() => caEnrollmentPolicyStatusSchema)),
      lastUpdatedDateTime: s.optional(s.dateTime()),
      caEnrollmentPolicyStatusReason: s.optional(s.string()),
      _keysMap: {
        directoryId: "DirectoryId",
        pcaConnectorArn: "PcaConnectorArn",
        caEnrollmentPolicyStatus: "CaEnrollmentPolicyStatus",
        lastUpdatedDateTime: "LastUpdatedDateTime",
        caEnrollmentPolicyStatusReason: "CaEnrollmentPolicyStatusReason",
      },
    },
    { additionalProperties: s.json() },
  );
