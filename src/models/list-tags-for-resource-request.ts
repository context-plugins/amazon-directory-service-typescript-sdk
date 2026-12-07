import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListTagsForResourceRequest = {
  /** Identifier (ID) of the directory for which you want to retrieve tags. */
  resourceId: string;
  /** Reserved for future use. */
  nextToken?: string;
  /** Reserved for future use. */
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTagsForResourceRequestSchema: Schema<ListTagsForResourceRequest> =
  s.object<ListTagsForResourceRequest>(
    {
      resourceId: s.string(),
      nextToken: s.optional(s.string()),
      limit: s.optional(s.int()),
      _keysMap: {
        resourceId: "ResourceId",
        nextToken: "NextToken",
        limit: "Limit",
      },
    },
    { additionalProperties: s.json() },
  );
