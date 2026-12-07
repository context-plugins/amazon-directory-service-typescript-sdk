import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListIpRoutesRequest = {
  /** Identifier (ID) of the directory for which you want to retrieve the IP addresses. */
  directoryId: string;
  /**
   * The ListIpRoutes.NextToken value from a previous call to ListIpRoutes. Pass null if this is the
   * first call.
   */
  nextToken?: string;
  /**
   * Maximum number of items to return. If this value is zero, the maximum number of items is
   * specified by the limitations of the operation.
   */
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listIpRoutesRequestSchema: Schema<ListIpRoutesRequest> = s.object<ListIpRoutesRequest>(
  {
    directoryId: s.string(),
    nextToken: s.optional(s.string()),
    limit: s.optional(s.int()),
    _keysMap: {
      directoryId: "DirectoryId",
      nextToken: "NextToken",
      limit: "Limit",
    },
  },
  { additionalProperties: s.json() },
);
