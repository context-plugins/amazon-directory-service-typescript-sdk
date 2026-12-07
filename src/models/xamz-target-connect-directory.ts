import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetConnectDirectory = {
  DirectoryService20150416ConnectDirectory: "DirectoryService_20150416.ConnectDirectory",
} as const;
export type XAmzTargetConnectDirectory =
  | (typeof XAmzTargetConnectDirectory)[keyof typeof XAmzTargetConnectDirectory]
  | (string & {});

export const xAmzTargetConnectDirectorySchema: EnumSchema<XAmzTargetConnectDirectory> =
  s.enumOf<XAmzTargetConnectDirectory>(XAmzTargetConnectDirectory);
