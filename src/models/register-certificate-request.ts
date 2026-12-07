import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { clientCertAuthSettingsSchema, type ClientCertAuthSettings } from "./client-cert-auth-settings.js";
import { typeSchema, type Type } from "./type.js";

export type RegisterCertificateRequest = {
  /** The identifier of the directory. */
  directoryId: string;
  /** The certificate PEM string that needs to be registered. */
  certificateData: string;
  /**
   * The function that the registered certificate performs. Valid values include ClientLDAPS or
   * ClientCertAuth. The default value is ClientLDAPS.
   */
  type?: Type;
  clientCertAuthSettings?: ClientCertAuthSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerCertificateRequestSchema: Schema<RegisterCertificateRequest> =
  s.object<RegisterCertificateRequest>(
    {
      directoryId: s.string(),
      certificateData: s.string(),
      type: s.optional(s.lazy(() => typeSchema)),
      clientCertAuthSettings: s.optional(s.lazy(() => clientCertAuthSettingsSchema)),
      _keysMap: {
        directoryId: "DirectoryId",
        certificateData: "CertificateData",
        type: "Type",
        clientCertAuthSettings: "ClientCertAuthSettings",
      },
    },
    { additionalProperties: s.json() },
  );
