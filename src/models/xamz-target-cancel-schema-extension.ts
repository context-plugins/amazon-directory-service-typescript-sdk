import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCancelSchemaExtension = {
  DirectoryService20150416CancelSchemaExtension: "DirectoryService_20150416.CancelSchemaExtension",
} as const;
export type XAmzTargetCancelSchemaExtension =
  | (typeof XAmzTargetCancelSchemaExtension)[keyof typeof XAmzTargetCancelSchemaExtension]
  | (string & {});

export const xAmzTargetCancelSchemaExtensionSchema: EnumSchema<XAmzTargetCancelSchemaExtension> =
  s.enumOf<XAmzTargetCancelSchemaExtension>(XAmzTargetCancelSchemaExtension);
