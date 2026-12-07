import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeSharedDirectoriesRequest = {
  /** Returns the identifier of the directory in the directory owner account. */
  ownerDirectoryId: string;
  /** A list of identifiers of all shared directories in your account. */
  sharedDirectoryIds?: string[];
  /**
   * The DescribeSharedDirectoriesResult.NextToken value from a previous call to
   * DescribeSharedDirectories. Pass null if this is the first call.
   */
  nextToken?: string;
  /** The number of shared directories to return in the response object. */
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSharedDirectoriesRequestSchema: Schema<DescribeSharedDirectoriesRequest> =
  s.object<DescribeSharedDirectoriesRequest>(
    {
      ownerDirectoryId: s.string(),
      sharedDirectoryIds: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      limit: s.optional(s.int()),
      _keysMap: {
        ownerDirectoryId: "OwnerDirectoryId",
        sharedDirectoryIds: "SharedDirectoryIds",
        nextToken: "NextToken",
        limit: "Limit",
      },
    },
    { additionalProperties: s.json() },
  );
