import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeregisterEventTopic = {
  DirectoryService20150416DeregisterEventTopic: "DirectoryService_20150416.DeregisterEventTopic",
} as const;
export type XAmzTargetDeregisterEventTopic =
  | (typeof XAmzTargetDeregisterEventTopic)[keyof typeof XAmzTargetDeregisterEventTopic]
  | (string & {});

export const xAmzTargetDeregisterEventTopicSchema: EnumSchema<XAmzTargetDeregisterEventTopic> =
  s.enumOf<XAmzTargetDeregisterEventTopic>(XAmzTargetDeregisterEventTopic);
