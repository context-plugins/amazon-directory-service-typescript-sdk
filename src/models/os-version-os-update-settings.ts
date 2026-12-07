import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** OS version that the directory needs to be updated to. */
export const OsVersionOsUpdateSettings = {
  Server2012: "SERVER_2012",
  Server2019: "SERVER_2019",
} as const;
export type OsVersionOsUpdateSettings =
  | (typeof OsVersionOsUpdateSettings)[keyof typeof OsVersionOsUpdateSettings]
  | (string & {});

export const osVersionOsUpdateSettingsSchema: EnumSchema<OsVersionOsUpdateSettings> =
  s.enumOf<OsVersionOsUpdateSettings>(OsVersionOsUpdateSettings);
