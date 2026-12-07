import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exactly one member is set. */
export type AttributeValue = {
  /** Indicates that the attribute type value is a string. For example: "S": "S Group" */
  s?: string;
  /** Indicates that the attribute type value is a number. For example: "N": "16" */
  n?: number;
  /** Indicates that the attribute type value is a boolean. For example: "BOOL": true */
  bool?: boolean;
  /**
   * Indicates that the attribute type value is a string set. For example: "SS":
   * ["sample_service_class/host.sample.com:1234/sample_service_name_1",
   * "sample_service_class/host.sample.com:1234/sample_service_name_2"]
   */
  ss?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributeValueSchema: Schema<AttributeValue> = s.object<AttributeValue>(
  {
    s: s.optional(s.string()),
    n: s.optional(s.int()),
    bool: s.optional(s.boolean()),
    ss: s.optional(s.array(s.string())),
    _keysMap: {
      s: "S",
      n: "N",
      bool: "BOOL",
      ss: "SS",
    },
  },
  { additionalProperties: s.json() },
);
