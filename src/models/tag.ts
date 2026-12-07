import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Tag = {
  /**
   * Required name of the tag. The string value can be Unicode characters and cannot be prefixed
   * with "aws:". The string can contain only the set of Unicode letters, digits, white-space, '_',
   * '.', '/', '=', '+', '-', ':', '@'(Java regex: "^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-]*)$").
   */
  key: string;
  /**
   * The optional value of the tag. The string value can be Unicode characters. The string can
   * contain only the set of Unicode letters, digits, white-space, '_', '.', '/', '=', '+', '-',
   * ':', '@' (Java regex: "^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-]*)$").
   */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tagSchema: Schema<Tag> = s.object<Tag>(
  {
    key: s.string(),
    value: s.string(),
    _keysMap: {
      key: "Key",
      value: "Value",
    },
  },
  { additionalProperties: s.json() },
);
