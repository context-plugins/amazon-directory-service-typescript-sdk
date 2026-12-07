import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListLogSubscriptions = {
  DirectoryService20150416ListLogSubscriptions: "DirectoryService_20150416.ListLogSubscriptions",
} as const;
export type XAmzTargetListLogSubscriptions =
  | (typeof XAmzTargetListLogSubscriptions)[keyof typeof XAmzTargetListLogSubscriptions]
  | (string & {});

export const xAmzTargetListLogSubscriptionsSchema: EnumSchema<XAmzTargetListLogSubscriptions> =
  s.enumOf<XAmzTargetListLogSubscriptions>(XAmzTargetListLogSubscriptions);
