import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRemoveRegion = {
  DirectoryService20150416RemoveRegion: "DirectoryService_20150416.RemoveRegion",
} as const;
export type XAmzTargetRemoveRegion =
  | (typeof XAmzTargetRemoveRegion)[keyof typeof XAmzTargetRemoveRegion]
  | (string & {});

export const xAmzTargetRemoveRegionSchema: EnumSchema<XAmzTargetRemoveRegion> =
  s.enumOf<XAmzTargetRemoveRegion>(XAmzTargetRemoveRegion);
