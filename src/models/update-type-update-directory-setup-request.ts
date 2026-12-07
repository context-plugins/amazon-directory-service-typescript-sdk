import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of update to perform on the directory. */
export const UpdateTypeUpdateDirectorySetupRequest = {
  Os: "OS",
  Network: "NETWORK",
  Size: "SIZE",
} as const;
export type UpdateTypeUpdateDirectorySetupRequest =
  | (typeof UpdateTypeUpdateDirectorySetupRequest)[keyof typeof UpdateTypeUpdateDirectorySetupRequest]
  | (string & {});

export const updateTypeUpdateDirectorySetupRequestSchema: EnumSchema<UpdateTypeUpdateDirectorySetupRequest> =
  s.enumOf<UpdateTypeUpdateDirectorySetupRequest>(UpdateTypeUpdateDirectorySetupRequest);
