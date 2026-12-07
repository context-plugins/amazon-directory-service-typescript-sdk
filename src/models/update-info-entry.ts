import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusUpdateInfoEntrySchema, type StatusUpdateInfoEntry } from "./status-update-info-entry.js";
import { updateValueSchema, type UpdateValue } from "./update-value.js";

export type UpdateInfoEntry = {
  /** The name of the Region. */
  region?: string;
  /** The status of the update performed on the directory. */
  status?: StatusUpdateInfoEntry;
  /** The reason for the current status of the update type activity. */
  statusReason?: string;
  /** This specifies if the update was initiated by the customer or by the service team. */
  initiatedBy?: string;
  newValue?: UpdateValue;
  previousValue?: UpdateValue;
  /** The start time of the UpdateDirectorySetup for the particular type. */
  startTime?: Date;
  /** The last updated date and time of a particular directory setting. */
  lastUpdatedDateTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateInfoEntrySchema: Schema<UpdateInfoEntry> = s.object<UpdateInfoEntry>(
  {
    region: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusUpdateInfoEntrySchema)),
    statusReason: s.optional(s.string()),
    initiatedBy: s.optional(s.string()),
    newValue: s.optional(s.lazy(() => updateValueSchema)),
    previousValue: s.optional(s.lazy(() => updateValueSchema)),
    startTime: s.optional(s.dateTime()),
    lastUpdatedDateTime: s.optional(s.dateTime()),
    _keysMap: {
      region: "Region",
      status: "Status",
      statusReason: "StatusReason",
      initiatedBy: "InitiatedBy",
      newValue: "NewValue",
      previousValue: "PreviousValue",
      startTime: "StartTime",
      lastUpdatedDateTime: "LastUpdatedDateTime",
    },
  },
  { additionalProperties: s.json() },
);
