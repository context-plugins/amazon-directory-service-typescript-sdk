import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRemoveIpRoutes = {
  DirectoryService20150416RemoveIpRoutes: "DirectoryService_20150416.RemoveIpRoutes",
} as const;
export type XAmzTargetRemoveIpRoutes =
  | (typeof XAmzTargetRemoveIpRoutes)[keyof typeof XAmzTargetRemoveIpRoutes]
  | (string & {});

export const xAmzTargetRemoveIpRoutesSchema: EnumSchema<XAmzTargetRemoveIpRoutes> =
  s.enumOf<XAmzTargetRemoveIpRoutes>(XAmzTargetRemoveIpRoutes);
