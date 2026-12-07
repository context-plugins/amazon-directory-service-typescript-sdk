import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of client authentication for the specified directory. If no type is specified, a list of
 * all client authentication types that are supported for the directory is retrieved.
 */
export const TypeClientAuthenticationSettingInfo = {
  SmartCard: "SmartCard",
  SmartCardOrPassword: "SmartCardOrPassword",
} as const;
export type TypeClientAuthenticationSettingInfo =
  | (typeof TypeClientAuthenticationSettingInfo)[keyof typeof TypeClientAuthenticationSettingInfo]
  | (string & {});

export const typeClientAuthenticationSettingInfoSchema: EnumSchema<TypeClientAuthenticationSettingInfo> =
  s.enumOf<TypeClientAuthenticationSettingInfo>(TypeClientAuthenticationSettingInfo);
