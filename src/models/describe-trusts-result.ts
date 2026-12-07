import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { trustSchema, type Trust } from "./trust.js";

export type DescribeTrustsResult = {
  /**
   * The list of Trust objects that were retrieved. It is possible that this list contains less than
   * the number of items specified in the Limit member of the request. This occurs if there are less
   * than the requested number of items left to retrieve, or if the limitations of the operation
   * have been exceeded.
   */
  trusts?: Trust[];
  /**
   * If not null, more results are available. Pass this value for the NextToken parameter in a
   * subsequent call to DescribeTrusts to retrieve the next set of items.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTrustsResultSchema: Schema<DescribeTrustsResult> = s.object<DescribeTrustsResult>(
  {
    trusts: s.optional(s.array(s.lazy(() => trustSchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      trusts: "Trusts",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
