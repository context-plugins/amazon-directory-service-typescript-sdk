import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetUpdateDirectorySetup = {
  DirectoryService20150416UpdateDirectorySetup: "DirectoryService_20150416.UpdateDirectorySetup",
} as const;
export type XAmzTargetUpdateDirectorySetup =
  | (typeof XAmzTargetUpdateDirectorySetup)[keyof typeof XAmzTargetUpdateDirectorySetup]
  | (string & {});

export const xAmzTargetUpdateDirectorySetupSchema: EnumSchema<XAmzTargetUpdateDirectorySetup> =
  s.enumOf<XAmzTargetUpdateDirectorySetup>(XAmzTargetUpdateDirectorySetup);
