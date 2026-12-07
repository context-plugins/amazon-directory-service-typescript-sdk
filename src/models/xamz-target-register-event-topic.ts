import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRegisterEventTopic = {
  DirectoryService20150416RegisterEventTopic: "DirectoryService_20150416.RegisterEventTopic",
} as const;
export type XAmzTargetRegisterEventTopic =
  | (typeof XAmzTargetRegisterEventTopic)[keyof typeof XAmzTargetRegisterEventTopic]
  | (string & {});

export const xAmzTargetRegisterEventTopicSchema: EnumSchema<XAmzTargetRegisterEventTopic> =
  s.enumOf<XAmzTargetRegisterEventTopic>(XAmzTargetRegisterEventTopic);
