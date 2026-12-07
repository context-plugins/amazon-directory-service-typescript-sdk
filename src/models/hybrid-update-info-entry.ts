import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { hybridUpdateValueSchema, type HybridUpdateValue } from "./hybrid-update-value.js";
import {
  statusAwsDirectoryServiceOperationsApiSchema,
  type StatusAwsDirectoryServiceOperationsApi,
} from "./status-aws-directory-service-operations-api.js";

export type HybridUpdateInfoEntry = {
  /**
   * The current status of the update activity. Valid values include UPDATED, UPDATING, and
   * UPDATE_FAILED.
   */
  status?: StatusAwsDirectoryServiceOperationsApi;
  /**
   * A human-readable description of the update status, including any error details or progress
   * information.
   */
  statusReason?: string;
  /** Specifies if the update was initiated by the customer or Amazon Web Services. */
  initiatedBy?: string;
  newValue?: HybridUpdateValue;
  previousValue?: HybridUpdateValue;
  /** The date and time when the update activity was initiated. */
  startTime?: Date;
  /** The date and time when the update activity status was last updated. */
  lastUpdatedDateTime?: Date;
  /** The identifier of the assessment performed to validate this update configuration. */
  assessmentId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hybridUpdateInfoEntrySchema: Schema<HybridUpdateInfoEntry> = s.object<HybridUpdateInfoEntry>(
  {
    status: s.optional(s.lazy(() => statusAwsDirectoryServiceOperationsApiSchema)),
    statusReason: s.optional(s.string()),
    initiatedBy: s.optional(s.string()),
    newValue: s.optional(s.lazy(() => hybridUpdateValueSchema)),
    previousValue: s.optional(s.lazy(() => hybridUpdateValueSchema)),
    startTime: s.optional(s.dateTime()),
    lastUpdatedDateTime: s.optional(s.dateTime()),
    assessmentId: s.optional(s.string()),
    _keysMap: {
      status: "Status",
      statusReason: "StatusReason",
      initiatedBy: "InitiatedBy",
      newValue: "NewValue",
      previousValue: "PreviousValue",
      startTime: "StartTime",
      lastUpdatedDateTime: "LastUpdatedDateTime",
      assessmentId: "AssessmentId",
    },
  },
  { additionalProperties: s.json() },
);
