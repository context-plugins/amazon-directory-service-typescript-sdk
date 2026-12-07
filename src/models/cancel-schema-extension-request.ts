import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CancelSchemaExtensionRequest = {
  /** The identifier of the directory whose schema extension will be canceled. */
  directoryId: string;
  /** The identifier of the schema extension that will be canceled. */
  schemaExtensionId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cancelSchemaExtensionRequestSchema: Schema<CancelSchemaExtensionRequest> =
  s.object<CancelSchemaExtensionRequest>(
    {
      directoryId: s.string(),
      schemaExtensionId: s.string(),
      _keysMap: {
        directoryId: "DirectoryId",
        schemaExtensionId: "SchemaExtensionId",
      },
    },
    { additionalProperties: s.json() },
  );
