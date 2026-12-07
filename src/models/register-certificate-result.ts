import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegisterCertificateResult = {
  /** The identifier of the certificate. */
  certificateId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerCertificateResultSchema: Schema<RegisterCertificateResult> =
  s.object<RegisterCertificateResult>(
    {
      certificateId: s.optional(s.string()),
      _keysMap: {
        certificateId: "CertificateId",
      },
    },
    { additionalProperties: s.json() },
  );
