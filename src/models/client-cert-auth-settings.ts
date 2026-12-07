import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ClientCertAuthSettings = {
  /**
   * Specifies the URL of the default OCSP server used to check for revocation status. A secondary
   * value to any OCSP address found in the AIA extension of the user certificate.
   */
  ocspUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clientCertAuthSettingsSchema: Schema<ClientCertAuthSettings> = s.object<ClientCertAuthSettings>(
  {
    ocspUrl: s.optional(s.string()),
    _keysMap: {
      ocspUrl: "OCSPUrl",
    },
  },
  { additionalProperties: s.json() },
);
