import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateLogSubscription = {
  DirectoryService20150416CreateLogSubscription: "DirectoryService_20150416.CreateLogSubscription",
} as const;
export type XAmzTargetCreateLogSubscription =
  | (typeof XAmzTargetCreateLogSubscription)[keyof typeof XAmzTargetCreateLogSubscription]
  | (string & {});

export const xAmzTargetCreateLogSubscriptionSchema: EnumSchema<XAmzTargetCreateLogSubscription> =
  s.enumOf<XAmzTargetCreateLogSubscription>(XAmzTargetCreateLogSubscription);
