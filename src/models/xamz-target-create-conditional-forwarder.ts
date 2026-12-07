import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateConditionalForwarder = {
  DirectoryService20150416CreateConditionalForwarder: "DirectoryService_20150416.CreateConditionalForwarder",
} as const;
export type XAmzTargetCreateConditionalForwarder =
  | (typeof XAmzTargetCreateConditionalForwarder)[keyof typeof XAmzTargetCreateConditionalForwarder]
  | (string & {});

export const xAmzTargetCreateConditionalForwarderSchema: EnumSchema<XAmzTargetCreateConditionalForwarder> =
  s.enumOf<XAmzTargetCreateConditionalForwarder>(XAmzTargetCreateConditionalForwarder);
