import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAddIpRoutes = {
  DirectoryService20150416AddIpRoutes: "DirectoryService_20150416.AddIpRoutes",
} as const;
export type XAmzTargetAddIpRoutes =
  | (typeof XAmzTargetAddIpRoutes)[keyof typeof XAmzTargetAddIpRoutes]
  | (string & {});

export const xAmzTargetAddIpRoutesSchema: EnumSchema<XAmzTargetAddIpRoutes> =
  s.enumOf<XAmzTargetAddIpRoutes>(XAmzTargetAddIpRoutes);
