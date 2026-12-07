import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";
import {
  typeClientAuthenticationSettingInfoSchema,
  type TypeClientAuthenticationSettingInfo,
} from "./type-client-authentication-setting-info.js";

export type ClientAuthenticationSettingInfo = {
  /**
   * The type of client authentication for the specified directory. If no type is specified, a list
   * of all client authentication types that are supported for the directory is retrieved.
   */
  type?: TypeClientAuthenticationSettingInfo;
  /** Whether the client authentication type is enabled or disabled for the specified directory. */
  status?: Status;
  /** The date and time when the status of the client authentication type was last updated. */
  lastUpdatedDateTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const clientAuthenticationSettingInfoSchema: Schema<ClientAuthenticationSettingInfo> =
  s.object<ClientAuthenticationSettingInfo>(
    {
      type: s.optional(s.lazy(() => typeClientAuthenticationSettingInfoSchema)),
      status: s.optional(s.lazy(() => statusSchema)),
      lastUpdatedDateTime: s.optional(s.dateTime()),
      _keysMap: {
        type: "Type",
        status: "Status",
        lastUpdatedDateTime: "LastUpdatedDateTime",
      },
    },
    { additionalProperties: s.json() },
  );
