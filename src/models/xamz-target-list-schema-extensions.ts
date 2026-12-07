import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListSchemaExtensions = {
  DirectoryService20150416ListSchemaExtensions: "DirectoryService_20150416.ListSchemaExtensions",
} as const;
export type XAmzTargetListSchemaExtensions =
  | (typeof XAmzTargetListSchemaExtensions)[keyof typeof XAmzTargetListSchemaExtensions]
  | (string & {});

export const xAmzTargetListSchemaExtensionsSchema: EnumSchema<XAmzTargetListSchemaExtensions> =
  s.enumOf<XAmzTargetListSchemaExtensions>(XAmzTargetListSchemaExtensions);
