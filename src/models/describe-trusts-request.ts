import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeTrustsRequest = {
  /**
   * The Directory ID of the Amazon Web Services directory that is a part of the requested trust
   * relationship.
   */
  directoryId?: string;
  /**
   * A list of identifiers of the trust relationships for which to obtain the information. If this
   * member is null, all trust relationships that belong to the current account are returned. An
   * empty list results in an InvalidParameterException being thrown.
   */
  trustIds?: string[];
  /**
   * The DescribeTrustsResult.NextToken value from a previous call to DescribeTrusts. Pass null if
   * this is the first call.
   */
  nextToken?: string;
  /** The maximum number of objects to return. */
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeTrustsRequestSchema: Schema<DescribeTrustsRequest> = s.object<DescribeTrustsRequest>(
  {
    directoryId: s.optional(s.string()),
    trustIds: s.optional(s.array(s.string())),
    nextToken: s.optional(s.string()),
    limit: s.optional(s.int()),
    _keysMap: {
      directoryId: "DirectoryId",
      trustIds: "TrustIds",
      nextToken: "NextToken",
      limit: "Limit",
    },
  },
  { additionalProperties: s.json() },
);
