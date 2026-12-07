import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UserSummary = {
  /** The unique security identifier (SID) of the user. */
  sid: string;
  /** The name of the user. */
  samAccountName: string;
  /** The first name of the user. */
  givenName?: string;
  /** The last name of the user. */
  surname?: string;
  /** Indicates whether the user account is active. */
  enabled: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const userSummarySchema: Schema<UserSummary> = s.object<UserSummary>(
  {
    sid: s.string(),
    samAccountName: s.string(),
    givenName: s.optional(s.string()),
    surname: s.optional(s.string()),
    enabled: s.boolean(),
    _keysMap: {
      sid: "SID",
      samAccountName: "SAMAccountName",
      givenName: "GivenName",
      surname: "Surname",
      enabled: "Enabled",
    },
  },
  { additionalProperties: s.json() },
);
