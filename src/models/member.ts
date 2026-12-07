import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { memberTypeSchema, type MemberType } from "./member-type.js";

export type Member = {
  /** The unique security identifier (SID) of the group member. */
  sid: string;
  /** The name of the group member. */
  samAccountName: string;
  /** The AD type of the member object. */
  memberType: MemberType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const memberSchema: Schema<Member> = s.object<Member>(
  {
    sid: s.string(),
    samAccountName: s.string(),
    memberType: memberTypeSchema,
    _keysMap: {
      sid: "SID",
      samAccountName: "SAMAccountName",
      memberType: "MemberType",
    },
  },
  { additionalProperties: s.json() },
);
