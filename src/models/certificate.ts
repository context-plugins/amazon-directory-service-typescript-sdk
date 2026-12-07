import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clientCertAuthSettingsSchema, type ClientCertAuthSettings } from "./client-cert-auth-settings.js";
import { stateSchema, type State } from "./state.js";
import { typeSchema, type Type } from "./type.js";

export type Certificate = {
  /** The identifier of the certificate. */
  certificateId?: string;
  /** The state of the certificate. */
  state?: State;
  /** Describes a state change for the certificate. */
  stateReason?: string;
  /** The common name for the certificate. */
  commonName?: string;
  /** The date and time that the certificate was registered. */
  registeredDateTime?: Date;
  /** The date and time when the certificate will expire. */
  expiryDateTime?: Date;
  /**
   * The function that the registered certificate performs. Valid values include ClientLDAPS or
   * ClientCertAuth. The default value is ClientLDAPS.
   */
  type?: Type;
  clientCertAuthSettings?: ClientCertAuthSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const certificateSchema: Schema<Certificate> = s.object<Certificate>(
  {
    certificateId: s.optional(s.string()),
    state: s.optional(s.lazy(() => stateSchema)),
    stateReason: s.optional(s.string()),
    commonName: s.optional(s.string()),
    registeredDateTime: s.optional(s.dateTime()),
    expiryDateTime: s.optional(s.dateTime()),
    type: s.optional(s.lazy(() => typeSchema)),
    clientCertAuthSettings: s.optional(s.lazy(() => clientCertAuthSettingsSchema)),
    _keysMap: {
      certificateId: "CertificateId",
      state: "State",
      stateReason: "StateReason",
      commonName: "CommonName",
      registeredDateTime: "RegisteredDateTime",
      expiryDateTime: "ExpiryDateTime",
      type: "Type",
      clientCertAuthSettings: "ClientCertAuthSettings",
    },
  },
  { additionalProperties: s.json() },
);
