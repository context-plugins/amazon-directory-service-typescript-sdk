import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RemoveTagsFromResourceRequest = {
  /** Identifier (ID) of the directory from which to remove the tag. */
  resourceId: string;
  /** The tag key (name) of the tag to be removed. */
  tagKeys: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const removeTagsFromResourceRequestSchema: Schema<RemoveTagsFromResourceRequest> =
  s.object<RemoveTagsFromResourceRequest>(
    {
      resourceId: s.string(),
      tagKeys: s.array(s.string()),
      _keysMap: {
        resourceId: "ResourceId",
        tagKeys: "TagKeys",
      },
    },
    { additionalProperties: s.json() },
  );
