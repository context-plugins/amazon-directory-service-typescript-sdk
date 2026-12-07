import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EnableCaEnrollmentPolicyRequest = {
  /** The identifier of the directory for which to enable the CA enrollment policy. */
  directoryId: string;
  /**
   * The Amazon Resource Name (ARN) of the Private Certificate Authority (PCA) connector to use for
   * automatic certificate enrollment. This connector must be properly configured and accessible
   * from the directory. The ARN format is:
   * arn:aws:pca-connector-ad:region:account-id:connector/connector-id
   */
  pcaConnectorArn: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableCaEnrollmentPolicyRequestSchema: Schema<EnableCaEnrollmentPolicyRequest> =
  s.object<EnableCaEnrollmentPolicyRequest>(
    {
      directoryId: s.string(),
      pcaConnectorArn: s.string(),
      _keysMap: {
        directoryId: "DirectoryId",
        pcaConnectorArn: "PcaConnectorArn",
      },
    },
    { additionalProperties: s.json() },
  );
