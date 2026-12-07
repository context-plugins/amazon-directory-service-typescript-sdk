import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DisableCaEnrollmentPolicyRequest = {
  /** The identifier of the directory for which to disable the CA enrollment policy. */
  directoryId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const disableCaEnrollmentPolicyRequestSchema: Schema<DisableCaEnrollmentPolicyRequest> =
  s.object<DisableCaEnrollmentPolicyRequest>(
    {
      directoryId: s.string(),
      _keysMap: {
        directoryId: "DirectoryId",
      },
    },
    { additionalProperties: s.json() },
  );
