import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeleteLogSubscription = {
  DirectoryService20150416DeleteLogSubscription: "DirectoryService_20150416.DeleteLogSubscription",
} as const;
export type XAmzTargetDeleteLogSubscription =
  | (typeof XAmzTargetDeleteLogSubscription)[keyof typeof XAmzTargetDeleteLogSubscription]
  | (string & {});

export const xAmzTargetDeleteLogSubscriptionSchema: EnumSchema<XAmzTargetDeleteLogSubscription> =
  s.enumOf<XAmzTargetDeleteLogSubscription>(XAmzTargetDeleteLogSubscription);
