import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListSchemaExtensionsRequest = {
  /** The identifier of the directory from which to retrieve the schema extension information. */
  directoryId: string;
  /**
   * The ListSchemaExtensions.NextToken value from a previous call to ListSchemaExtensions. Pass
   * null if this is the first call.
   */
  nextToken?: string;
  /** The maximum number of items to return. */
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSchemaExtensionsRequestSchema: Schema<ListSchemaExtensionsRequest> =
  s.object<ListSchemaExtensionsRequest>(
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
