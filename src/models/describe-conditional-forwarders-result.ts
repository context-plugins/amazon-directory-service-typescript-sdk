import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { conditionalForwarderSchema, type ConditionalForwarder } from "./conditional-forwarder.js";

export type DescribeConditionalForwardersResult = {
  /** The list of conditional forwarders that have been created. */
  conditionalForwarders?: ConditionalForwarder[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConditionalForwardersResultSchema: Schema<DescribeConditionalForwardersResult> =
  s.object<DescribeConditionalForwardersResult>(
    {
      conditionalForwarders: s.optional(s.array(s.lazy(() => conditionalForwarderSchema))),
      _keysMap: {
        conditionalForwarders: "ConditionalForwarders",
      },
    },
    { additionalProperties: s.json() },
  );
