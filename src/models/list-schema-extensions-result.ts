import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { schemaExtensionInfoSchema, type SchemaExtensionInfo } from "./schema-extension-info.js";

export type ListSchemaExtensionsResult = {
  /** Information about the schema extensions applied to the directory. */
  schemaExtensionsInfo?: SchemaExtensionInfo[];
  /**
   * If not null, more results are available. Pass this value for the NextToken parameter in a
   * subsequent call to ListSchemaExtensions to retrieve the next set of items.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listSchemaExtensionsResultSchema: Schema<ListSchemaExtensionsResult> =
  s.object<ListSchemaExtensionsResult>(
    {
      schemaExtensionsInfo: s.optional(s.array(s.lazy(() => schemaExtensionInfoSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        schemaExtensionsInfo: "SchemaExtensionsInfo",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
