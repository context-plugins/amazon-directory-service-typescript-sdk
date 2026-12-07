import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The operating system (OS) version of the directory. */
export const OsVersion = {
  Server2012: "SERVER_2012",
  Server2019: "SERVER_2019",
} as const;
export type OsVersion = (typeof OsVersion)[keyof typeof OsVersion] | (string & {});

export const osVersionSchema: EnumSchema<OsVersion> = s.enumOf<OsVersion>(OsVersion);
