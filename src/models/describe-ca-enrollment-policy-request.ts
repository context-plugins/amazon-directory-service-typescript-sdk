import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeCaEnrollmentPolicyRequest = {
  /** The identifier of the directory for which to retrieve the CA enrollment policy information. */
  directoryId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeCaEnrollmentPolicyRequestSchema: Schema<DescribeCaEnrollmentPolicyRequest> =
  s.object<DescribeCaEnrollmentPolicyRequest>(
    {
      directoryId: s.string(),
      _keysMap: {
        directoryId: "DirectoryId",
      },
    },
    { additionalProperties: s.json() },
  );
