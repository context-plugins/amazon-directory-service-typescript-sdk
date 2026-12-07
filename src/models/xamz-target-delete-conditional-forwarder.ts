import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteConditionalForwarder = {
  DirectoryService20150416DeleteConditionalForwarder: "DirectoryService_20150416.DeleteConditionalForwarder",
} as const;
export type XAmzTargetDeleteConditionalForwarder =
  | (typeof XAmzTargetDeleteConditionalForwarder)[keyof typeof XAmzTargetDeleteConditionalForwarder]
  | (string & {});

export const xAmzTargetDeleteConditionalForwarderSchema: EnumSchema<XAmzTargetDeleteConditionalForwarder> =
  s.enumOf<XAmzTargetDeleteConditionalForwarder>(XAmzTargetDeleteConditionalForwarder);
