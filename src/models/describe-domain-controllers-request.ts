import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeDomainControllersRequest = {
  /** Identifier of the directory for which to retrieve the domain controller information. */
  directoryId: string;
  /** A list of identifiers for the domain controllers whose information will be provided. */
  domainControllerIds?: string[];
  /**
   * The DescribeDomainControllers.NextToken value from a previous call to
   * DescribeDomainControllers. Pass null if this is the first call.
   */
  nextToken?: string;
  /** The maximum number of items to return. */
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDomainControllersRequestSchema: Schema<DescribeDomainControllersRequest> =
  s.object<DescribeDomainControllersRequest>(
    {
      directoryId: s.string(),
      domainControllerIds: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      limit: s.optional(s.int()),
      _keysMap: {
        directoryId: "DirectoryId",
        domainControllerIds: "DomainControllerIds",
        nextToken: "NextToken",
        limit: "Limit",
      },
    },
    { additionalProperties: s.json() },
  );
