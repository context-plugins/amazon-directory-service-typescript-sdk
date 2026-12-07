import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { requestDetailedStatusSchema, type RequestDetailedStatus } from "./request-detailed-status.js";
import { requestStatusSchema, type RequestStatus } from "./request-status.js";

export type SettingEntry = {
  /**
   * The type, or category, of a directory setting. Similar settings have the same type. For
   * example, Protocol, Cipher, or Certificate-Based Authentication.
   */
  type?: string;
  /** The name of the directory setting. For example: TLS_1_0 */
  name?: string;
  /**
   * The valid range of values for the directory setting. These values depend on the DataType of
   * your directory.
   */
  allowedValues?: string;
  /** The value of the directory setting that is applied to the directory. */
  appliedValue?: string;
  /** The value that was last requested for the directory setting. */
  requestedValue?: string;
  /**
   * The overall status of the request to update the directory setting request. If the directory
   * setting is deployed in more than one region, and the request fails in any region, the overall
   * status is Failed.
   */
  requestStatus?: RequestStatus;
  /**
   * Details about the status of the request to update the directory setting. If the directory
   * setting is deployed in more than one region, status is returned for the request in each region
   * where the setting is deployed.
   */
  requestDetailedStatus?: Record<string, RequestDetailedStatus>;
  /** The last status message for the directory status request. */
  requestStatusMessage?: string;
  /** The date and time when the directory setting was last updated. */
  lastUpdatedDateTime?: Date;
  /** The date and time when the request to update a directory setting was last submitted. */
  lastRequestedDateTime?: Date;
  /**
   * The data type of a directory setting. This is used to define the AllowedValues of a setting.
   * For example a data type can be Boolean, DurationInSeconds, or Enum.
   */
  dataType?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const settingEntrySchema: Schema<SettingEntry> = s.object<SettingEntry>(
  {
    type: s.optional(s.string()),
    name: s.optional(s.string()),
    allowedValues: s.optional(s.string()),
    appliedValue: s.optional(s.string()),
    requestedValue: s.optional(s.string()),
    requestStatus: s.optional(s.lazy(() => requestStatusSchema)),
    requestDetailedStatus: s.optional(
      s.record(
        s.string(),
        s.lazy(() => requestDetailedStatusSchema),
      ),
    ),
    requestStatusMessage: s.optional(s.string()),
    lastUpdatedDateTime: s.optional(s.dateTime()),
    lastRequestedDateTime: s.optional(s.dateTime()),
    dataType: s.optional(s.string()),
    _keysMap: {
      type: "Type",
      name: "Name",
      allowedValues: "AllowedValues",
      appliedValue: "AppliedValue",
      requestedValue: "RequestedValue",
      requestStatus: "RequestStatus",
      requestDetailedStatus: "RequestDetailedStatus",
      requestStatusMessage: "RequestStatusMessage",
      lastUpdatedDateTime: "LastUpdatedDateTime",
      lastRequestedDateTime: "LastRequestedDateTime",
      dataType: "DataType",
    },
  },
  { additionalProperties: s.json() },
);
