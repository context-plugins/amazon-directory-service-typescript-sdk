import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeDomainControllers = {
  DirectoryService20150416DescribeDomainControllers: "DirectoryService_20150416.DescribeDomainControllers",
} as const;
export type XAmzTargetDescribeDomainControllers =
  | (typeof XAmzTargetDescribeDomainControllers)[keyof typeof XAmzTargetDescribeDomainControllers]
  | (string & {});

export const xAmzTargetDescribeDomainControllersSchema: EnumSchema<XAmzTargetDescribeDomainControllers> =
  s.enumOf<XAmzTargetDescribeDomainControllers>(XAmzTargetDescribeDomainControllers);
