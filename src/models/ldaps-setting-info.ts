import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ldapsStatusSchema, type LdapsStatus } from "./ldaps-status.js";

export type LdapsSettingInfo = {
  /** The state of the LDAPS settings. */
  ldapsStatus?: LdapsStatus;
  /** Describes a state change for LDAPS. */
  ldapsStatusReason?: string;
  /** The date and time when the LDAPS settings were last updated. */
  lastUpdatedDateTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ldapsSettingInfoSchema: Schema<LdapsSettingInfo> = s.object<LdapsSettingInfo>(
  {
    ldapsStatus: s.optional(s.lazy(() => ldapsStatusSchema)),
    ldapsStatusReason: s.optional(s.string()),
    lastUpdatedDateTime: s.optional(s.dateTime()),
    _keysMap: {
      ldapsStatus: "LDAPSStatus",
      ldapsStatusReason: "LDAPSStatusReason",
      lastUpdatedDateTime: "LastUpdatedDateTime",
    },
  },
  { additionalProperties: s.json() },
);
