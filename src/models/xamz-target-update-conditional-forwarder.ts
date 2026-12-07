import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateConditionalForwarder = {
  DirectoryService20150416UpdateConditionalForwarder: "DirectoryService_20150416.UpdateConditionalForwarder",
} as const;
export type XAmzTargetUpdateConditionalForwarder =
  | (typeof XAmzTargetUpdateConditionalForwarder)[keyof typeof XAmzTargetUpdateConditionalForwarder]
  | (string & {});

export const xAmzTargetUpdateConditionalForwarderSchema: EnumSchema<XAmzTargetUpdateConditionalForwarder> =
  s.enumOf<XAmzTargetUpdateConditionalForwarder>(XAmzTargetUpdateConditionalForwarder);
