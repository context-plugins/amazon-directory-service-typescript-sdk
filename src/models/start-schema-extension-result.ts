import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type StartSchemaExtensionResult = {
  /** The identifier of the schema extension that will be applied. */
  schemaExtensionId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const startSchemaExtensionResultSchema: Schema<StartSchemaExtensionResult> =
  s.object<StartSchemaExtensionResult>(
    {
      schemaExtensionId: s.optional(s.string()),
      _keysMap: {
        schemaExtensionId: "SchemaExtensionId",
      },
    },
    { additionalProperties: s.json() },
  );
