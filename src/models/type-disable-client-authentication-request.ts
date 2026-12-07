import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of client authentication to disable. Currently the only parameter "SmartCard" is
 * supported.
 */
export const TypeDisableClientAuthenticationRequest = {
  SmartCard: "SmartCard",
  SmartCardOrPassword: "SmartCardOrPassword",
} as const;
export type TypeDisableClientAuthenticationRequest =
  | (typeof TypeDisableClientAuthenticationRequest)[keyof typeof TypeDisableClientAuthenticationRequest]
  | (string & {});

export const typeDisableClientAuthenticationRequestSchema: EnumSchema<TypeDisableClientAuthenticationRequest> =
  s.enumOf<TypeDisableClientAuthenticationRequest>(TypeDisableClientAuthenticationRequest);
