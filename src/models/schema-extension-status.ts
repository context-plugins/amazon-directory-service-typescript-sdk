import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the schema extension. */
export const SchemaExtensionStatus = {
  Initializing: "Initializing",
  CreatingSnapshot: "CreatingSnapshot",
  UpdatingSchema: "UpdatingSchema",
  Replicating: "Replicating",
  CancelInProgress: "CancelInProgress",
  RollbackInProgress: "RollbackInProgress",
  Cancelled: "Cancelled",
  Failed: "Failed",
  Completed: "Completed",
} as const;
export type SchemaExtensionStatus =
  | (typeof SchemaExtensionStatus)[keyof typeof SchemaExtensionStatus]
  | (string & {});

export const schemaExtensionStatusSchema: EnumSchema<SchemaExtensionStatus> =
  s.enumOf<SchemaExtensionStatus>(SchemaExtensionStatus);
