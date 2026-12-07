import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of LDAP security to enable. Currently only the value Client is supported. */
export const TypeDescribeLdapsSettingsRequest = {
  Client: "Client",
} as const;
export type TypeDescribeLdapsSettingsRequest =
  | (typeof TypeDescribeLdapsSettingsRequest)[keyof typeof TypeDescribeLdapsSettingsRequest]
  | (string & {});

export const typeDescribeLdapsSettingsRequestSchema: EnumSchema<TypeDescribeLdapsSettingsRequest> =
  s.enumOf<TypeDescribeLdapsSettingsRequest>(TypeDescribeLdapsSettingsRequest);
