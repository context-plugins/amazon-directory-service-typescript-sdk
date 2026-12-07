import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  clientAuthenticationSettingInfoSchema,
  type ClientAuthenticationSettingInfo,
} from "./client-authentication-setting-info.js";

export type DescribeClientAuthenticationSettingsResult = {
  /**
   * Information about the type of client authentication for the specified directory. The following
   * information is retrieved: The date and time when the status of the client authentication type
   * was last updated, whether the client authentication type is enabled or disabled, and the type
   * of client authentication.
   */
  clientAuthenticationSettingsInfo?: ClientAuthenticationSettingInfo[];
  /**
   * The next token used to retrieve the client authentication settings if the number of setting
   * types exceeds page limit and there is another page.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeClientAuthenticationSettingsResultSchema: Schema<DescribeClientAuthenticationSettingsResult> =
  s.object<DescribeClientAuthenticationSettingsResult>(
    {
      clientAuthenticationSettingsInfo: s.optional(
        s.array(s.lazy(() => clientAuthenticationSettingInfoSchema)),
      ),
      nextToken: s.optional(s.string()),
      _keysMap: {
        clientAuthenticationSettingsInfo: "ClientAuthenticationSettingsInfo",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
