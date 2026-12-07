import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { stateSchema, type State } from "./state.js";
import { typeSchema, type Type } from "./type.js";

export type CertificateInfo = {
  /** The identifier of the certificate. */
  certificateId?: string;
  /** The common name for the certificate. */
  commonName?: string;
  /** The state of the certificate. */
  state?: State;
  /** The date and time when the certificate will expire. */
  expiryDateTime?: Date;
  /**
   * The function that the registered certificate performs. Valid values include ClientLDAPS or
   * ClientCertAuth. The default value is ClientLDAPS.
   */
  type?: Type;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const certificateInfoSchema: Schema<CertificateInfo> = s.object<CertificateInfo>(
  {
    certificateId: s.optional(s.string()),
    commonName: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateSchema)),
    expiryDateTime: s.optional(s.dateTime()),
    type: s.optional(s.lazy(() => typeSchema)),
    _keysMap: {
      certificateId: "CertificateId",
      commonName: "CommonName",
      state: "State",
      expiryDateTime: "ExpiryDateTime",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
