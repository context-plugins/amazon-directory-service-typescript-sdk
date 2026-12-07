import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveIpRoutesRequest = {
  /** Identifier (ID) of the directory from which you want to remove the IP addresses. */
  directoryId: string;
  /** IP address blocks that you want to remove. */
  cidrIps?: string[];
  /** IPv6 address blocks that you want to remove. */
  cidrIpv6S?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeIpRoutesRequestSchema: Schema<RemoveIpRoutesRequest> = s.object<RemoveIpRoutesRequest>(
  {
    directoryId: s.string(),
    cidrIps: s.optional(s.array(s.string())),
    cidrIpv6S: s.optional(s.array(s.string())),
    _keysMap: {
      directoryId: "DirectoryId",
      cidrIps: "CidrIps",
      cidrIpv6S: "CidrIpv6s",
    },
  },
  { additionalProperties: s.json() },
);
