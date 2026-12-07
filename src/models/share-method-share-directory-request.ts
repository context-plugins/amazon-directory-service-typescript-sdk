import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The method used when sharing a directory to determine whether the directory should be shared
 * within your Amazon Web Services organization (ORGANIZATIONS) or with any Amazon Web Services
 * account by sending a directory sharing request (HANDSHAKE).
 */
export const ShareMethodShareDirectoryRequest = {
  Organizations: "ORGANIZATIONS",
  Handshake: "HANDSHAKE",
} as const;
export type ShareMethodShareDirectoryRequest =
  | (typeof ShareMethodShareDirectoryRequest)[keyof typeof ShareMethodShareDirectoryRequest]
  | (string & {});

export const shareMethodShareDirectoryRequestSchema: EnumSchema<ShareMethodShareDirectoryRequest> =
  s.enumOf<ShareMethodShareDirectoryRequest>(ShareMethodShareDirectoryRequest);
