import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeCertificateRequest = {
  /** The identifier of the directory. */
  directoryId: string;
  /** The identifier of the certificate. */
  certificateId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeCertificateRequestSchema: Schema<DescribeCertificateRequest> =
  s.object<DescribeCertificateRequest>(
    {
      directoryId: s.string(),
      certificateId: s.string(),
      _keysMap: {
        directoryId: "DirectoryId",
        certificateId: "CertificateId",
      },
    },
    { additionalProperties: s.json() },
  );
