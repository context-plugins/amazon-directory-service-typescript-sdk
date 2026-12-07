import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetEnableSso = {
  DirectoryService20150416EnableSso: "DirectoryService_20150416.EnableSso",
} as const;
export type XAmzTargetEnableSso =
  | (typeof XAmzTargetEnableSso)[keyof typeof XAmzTargetEnableSso]
  | (string & {});

export const xAmzTargetEnableSsoSchema: EnumSchema<XAmzTargetEnableSso> =
  s.enumOf<XAmzTargetEnableSso>(XAmzTargetEnableSso);
