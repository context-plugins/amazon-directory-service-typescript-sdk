import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The protocol specified for your RADIUS endpoints. */
export const AuthenticationProtocol = {
  Pap: "PAP",
  Chap: "CHAP",
  MsChaPv1: "MS-CHAPv1",
  MsChaPv2: "MS-CHAPv2",
} as const;
export type AuthenticationProtocol =
  | (typeof AuthenticationProtocol)[keyof typeof AuthenticationProtocol]
  | (string & {});

export const authenticationProtocolSchema: EnumSchema<AuthenticationProtocol> =
  s.enumOf<AuthenticationProtocol>(AuthenticationProtocol);
