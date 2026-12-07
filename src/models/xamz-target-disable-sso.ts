import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDisableSso = {
  DirectoryService20150416DisableSso: "DirectoryService_20150416.DisableSso",
} as const;
export type XAmzTargetDisableSso =
  | (typeof XAmzTargetDisableSso)[keyof typeof XAmzTargetDisableSso]
  | (string & {});

export const xAmzTargetDisableSsoSchema: EnumSchema<XAmzTargetDisableSso> =
  s.enumOf<XAmzTargetDisableSso>(XAmzTargetDisableSso);
