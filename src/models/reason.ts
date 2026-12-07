import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Reason the request failed for the specified directory. */
export const Reason = {
  InvalidDirectoryState: "INVALID_DIRECTORY_STATE",
  DirectoryTimeout: "DIRECTORY_TIMEOUT",
  DirectoryResourcesExceeded: "DIRECTORY_RESOURCES_EXCEEDED",
  NoDiskSpace: "NO_DISK_SPACE",
  TrustAuthFailure: "TRUST_AUTH_FAILURE",
} as const;
export type Reason = (typeof Reason)[keyof typeof Reason] | (string & {});

export const reasonSchema: EnumSchema<Reason> = s.enumOf<Reason>(Reason);
