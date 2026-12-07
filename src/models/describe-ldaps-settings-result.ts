import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ldapsSettingInfoSchema, type LdapsSettingInfo } from "./ldaps-setting-info.js";

export type DescribeLdapsSettingsResult = {
  /**
   * Information about LDAP security for the specified directory, including status of enablement,
   * state last updated date time, and the reason for the state.
   */
  ldapsSettingsInfo?: LdapsSettingInfo[];
  /**
   * The next token used to retrieve the LDAPS settings if the number of setting types exceeds page
   * limit and there is another page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLdapsSettingsResultSchema: Schema<DescribeLdapsSettingsResult> =
  s.object<DescribeLdapsSettingsResult>(
    {
      ldapsSettingsInfo: s.optional(s.array(s.lazy(() => ldapsSettingInfoSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        ldapsSettingsInfo: "LDAPSSettingsInfo",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
