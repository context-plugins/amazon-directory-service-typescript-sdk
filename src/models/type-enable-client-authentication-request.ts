import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of client authentication to enable. Currently only the value SmartCard is supported.
 * Smart card authentication in AD Connector requires that you enable Kerberos Constrained
 * Delegation for the Service User to the LDAP service in your self-managed AD.
 */
export const TypeEnableClientAuthenticationRequest = {
  SmartCard: "SmartCard",
  SmartCardOrPassword: "SmartCardOrPassword",
} as const;
export type TypeEnableClientAuthenticationRequest =
  | (typeof TypeEnableClientAuthenticationRequest)[keyof typeof TypeEnableClientAuthenticationRequest]
  | (string & {});

export const typeEnableClientAuthenticationRequestSchema: EnumSchema<TypeEnableClientAuthenticationRequest> =
  s.enumOf<TypeEnableClientAuthenticationRequest>(TypeEnableClientAuthenticationRequest);
