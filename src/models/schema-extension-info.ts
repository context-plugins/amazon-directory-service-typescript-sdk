import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { schemaExtensionStatusSchema, type SchemaExtensionStatus } from "./schema-extension-status.js";

export type SchemaExtensionInfo = {
  /** The identifier of the directory to which the schema extension is applied. */
  directoryId?: string;
  /** The identifier of the schema extension. */
  schemaExtensionId?: string;
  /** A description of the schema extension. */
  description?: string;
  /** The current status of the schema extension. */
  schemaExtensionStatus?: SchemaExtensionStatus;
  /** The reason for the SchemaExtensionStatus. */
  schemaExtensionStatusReason?: string;
  /** The date and time that the schema extension started being applied to the directory. */
  startDateTime?: Date;
  /** The date and time that the schema extension was completed. */
  endDateTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const schemaExtensionInfoSchema: Schema<SchemaExtensionInfo> = s.object<SchemaExtensionInfo>(
  {
    directoryId: s.optional(s.string()),
    schemaExtensionId: s.optional(s.string()),
    description: s.optional(s.string()),
    schemaExtensionStatus: s.optional(s.lazy(() => schemaExtensionStatusSchema)),
    schemaExtensionStatusReason: s.optional(s.string()),
    startDateTime: s.optional(s.dateTime()),
    endDateTime: s.optional(s.dateTime()),
    _keysMap: {
      directoryId: "DirectoryId",
      schemaExtensionId: "SchemaExtensionId",
      description: "Description",
      schemaExtensionStatus: "SchemaExtensionStatus",
      schemaExtensionStatusReason: "SchemaExtensionStatusReason",
      startDateTime: "StartDateTime",
      endDateTime: "EndDateTime",
    },
  },
  { additionalProperties: s.json() },
);
