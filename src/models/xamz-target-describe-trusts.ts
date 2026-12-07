import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeTrusts = {
  DirectoryService20150416DescribeTrusts: "DirectoryService_20150416.DescribeTrusts",
} as const;
export type XAmzTargetDescribeTrusts =
  | (typeof XAmzTargetDescribeTrusts)[keyof typeof XAmzTargetDescribeTrusts]
  | (string & {});

export const xAmzTargetDescribeTrustsSchema: EnumSchema<XAmzTargetDescribeTrusts> =
  s.enumOf<XAmzTargetDescribeTrusts>(XAmzTargetDescribeTrusts);
