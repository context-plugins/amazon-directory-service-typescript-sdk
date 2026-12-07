import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetCreateComputer = {
  DirectoryService20150416CreateComputer: "DirectoryService_20150416.CreateComputer",
} as const;
export type XAmzTargetCreateComputer =
  | (typeof XAmzTargetCreateComputer)[keyof typeof XAmzTargetCreateComputer]
  | (string & {});

export const xAmzTargetCreateComputerSchema: EnumSchema<XAmzTargetCreateComputer> =
  s.enumOf<XAmzTargetCreateComputer>(XAmzTargetCreateComputer);
