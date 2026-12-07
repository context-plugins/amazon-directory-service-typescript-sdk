import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeEnableClientAuthenticationRequestSchema,
  type TypeEnableClientAuthenticationRequest,
} from "./type-enable-client-authentication-request.js";

export type EnableClientAuthenticationRequest = {
  /** The identifier of the specified directory. */
  directoryId: string;
  /**
   * The type of client authentication to enable. Currently only the value SmartCard is supported.
   * Smart card authentication in AD Connector requires that you enable Kerberos Constrained
   * Delegation for the Service User to the LDAP service in your self-managed AD.
   */
  type: TypeEnableClientAuthenticationRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const enableClientAuthenticationRequestSchema: Schema<EnableClientAuthenticationRequest> =
  s.object<EnableClientAuthenticationRequest>(
    {
      directoryId: s.string(),
      type: typeEnableClientAuthenticationRequestSchema,
      _keysMap: {
        directoryId: "DirectoryId",
        type: "Type",
      },
    },
    { additionalProperties: s.json() },
  );
