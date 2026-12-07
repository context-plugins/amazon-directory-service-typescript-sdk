import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The method used when sharing a directory to determine whether the directory should be shared
 * within your Amazon Web Services organization (ORGANIZATIONS) or with any Amazon Web Services
 * account by sending a shared directory request (HANDSHAKE).
 */
export const ShareMethod = {
  Organizations: "ORGANIZATIONS",
  Handshake: "HANDSHAKE",
} as const;
export type ShareMethod = (typeof ShareMethod)[keyof typeof ShareMethod] | (string & {});

export const shareMethodSchema: EnumSchema<ShareMethod> = s.enumOf<ShareMethod>(ShareMethod);
