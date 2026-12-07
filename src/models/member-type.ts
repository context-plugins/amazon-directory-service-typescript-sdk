import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The AD type of the member object. */
export const MemberType = {
  User: "USER",
  Group: "GROUP",
  Computer: "COMPUTER",
} as const;
export type MemberType = (typeof MemberType)[keyof typeof MemberType] | (string & {});

export const memberTypeSchema: EnumSchema<MemberType> = s.enumOf<MemberType>(MemberType);
