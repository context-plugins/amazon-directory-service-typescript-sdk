import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetStartSchemaExtension = {
  DirectoryService20150416StartSchemaExtension: "DirectoryService_20150416.StartSchemaExtension",
} as const;
export type XAmzTargetStartSchemaExtension =
  | (typeof XAmzTargetStartSchemaExtension)[keyof typeof XAmzTargetStartSchemaExtension]
  | (string & {});

export const xAmzTargetStartSchemaExtensionSchema: EnumSchema<XAmzTargetStartSchemaExtension> =
  s.enumOf<XAmzTargetStartSchemaExtension>(XAmzTargetStartSchemaExtension);
