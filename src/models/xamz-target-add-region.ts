import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAddRegion = {
  DirectoryService20150416AddRegion: "DirectoryService_20150416.AddRegion",
} as const;
export type XAmzTargetAddRegion =
  | (typeof XAmzTargetAddRegion)[keyof typeof XAmzTargetAddRegion]
  | (string & {});

export const xAmzTargetAddRegionSchema: EnumSchema<XAmzTargetAddRegion> =
  s.enumOf<XAmzTargetAddRegion>(XAmzTargetAddRegion);
