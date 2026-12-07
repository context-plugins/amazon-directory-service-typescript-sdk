import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListIpRoutes = {
  DirectoryService20150416ListIpRoutes: "DirectoryService_20150416.ListIpRoutes",
} as const;
export type XAmzTargetListIpRoutes =
  | (typeof XAmzTargetListIpRoutes)[keyof typeof XAmzTargetListIpRoutes]
  | (string & {});

export const xAmzTargetListIpRoutesSchema: EnumSchema<XAmzTargetListIpRoutes> =
  s.enumOf<XAmzTargetListIpRoutes>(XAmzTargetListIpRoutes);
