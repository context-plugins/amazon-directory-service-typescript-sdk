import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tagSchema, type Tag } from "./tag.js";

export type ListTagsForResourceResult = {
  /** List of tags returned by the ListTagsForResource operation. */
  tags?: Tag[];
  /** Reserved for future use. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listTagsForResourceResultSchema: Schema<ListTagsForResourceResult> =
  s.object<ListTagsForResourceResult>(
    {
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        tags: "Tags",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
