import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateNumberOfDomainControllers = {
  DirectoryService20150416UpdateNumberOfDomainControllers:
    "DirectoryService_20150416.UpdateNumberOfDomainControllers",
} as const;
export type XAmzTargetUpdateNumberOfDomainControllers =
  | (typeof XAmzTargetUpdateNumberOfDomainControllers)[keyof typeof XAmzTargetUpdateNumberOfDomainControllers]
  | (string & {});

export const xAmzTargetUpdateNumberOfDomainControllersSchema: EnumSchema<XAmzTargetUpdateNumberOfDomainControllers> =
  s.enumOf<XAmzTargetUpdateNumberOfDomainControllers>(XAmzTargetUpdateNumberOfDomainControllers);
