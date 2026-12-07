import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the LDAPS settings. */
export const LdapsStatus = {
  Enabling: "Enabling",
  Enabled: "Enabled",
  EnableFailed: "EnableFailed",
  Disabled: "Disabled",
} as const;
export type LdapsStatus = (typeof LdapsStatus)[keyof typeof LdapsStatus] | (string & {});

export const ldapsStatusSchema: EnumSchema<LdapsStatus> = s.enumOf<LdapsStatus>(LdapsStatus);
