import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { certificateInfoSchema, type CertificateInfo } from "./certificate-info.js";

export type ListCertificatesResult = {
  /**
   * Indicates whether another page of certificates is available when the number of available
   * certificates exceeds the page limit.
   */
  nextToken?: string;
  /**
   * A list of certificates with basic details including certificate ID, certificate common name,
   * certificate state.
   */
  certificatesInfo?: CertificateInfo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCertificatesResultSchema: Schema<ListCertificatesResult> = s.object<ListCertificatesResult>(
  {
    nextToken: s.optional(s.string()),
    certificatesInfo: s.optional(s.array(s.lazy(() => certificateInfoSchema))),
    _keysMap: {
      nextToken: "NextToken",
      certificatesInfo: "CertificatesInfo",
    },
  },
  { additionalProperties: s.json() },
);
