import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The type of client authentication for which to retrieve information. If no type is specified, a
 * list of all client authentication types that are supported for the specified directory is
 * retrieved.
 */
export const TypeDescribeClientAuthenticationSettingsRequest = {
  SmartCard: "SmartCard",
  SmartCardOrPassword: "SmartCardOrPassword",
} as const;
export type TypeDescribeClientAuthenticationSettingsRequest =
  | (typeof TypeDescribeClientAuthenticationSettingsRequest)[keyof typeof TypeDescribeClientAuthenticationSettingsRequest]
  | (string & {});

export const typeDescribeClientAuthenticationSettingsRequestSchema: EnumSchema<TypeDescribeClientAuthenticationSettingsRequest> =
  s.enumOf<TypeDescribeClientAuthenticationSettingsRequest>(TypeDescribeClientAuthenticationSettingsRequest);
