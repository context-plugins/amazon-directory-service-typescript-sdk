import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeDirectoriesRequest = {
  /**
   * A list of identifiers of the directories for which to obtain the information. If this member is
   * null, all directories that belong to the current account are returned. An empty list results in
   * an InvalidParameterException being thrown.
   */
  directoryIds?: string[];
  /**
   * The DescribeDirectoriesResult.NextToken value from a previous call to DescribeDirectories. Pass
   * null if this is the first call.
   */
  nextToken?: string;
  /**
   * The maximum number of items to return. If this value is zero, the maximum number of items is
   * specified by the limitations of the operation.
   */
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDirectoriesRequestSchema: Schema<DescribeDirectoriesRequest> =
  s.object<DescribeDirectoriesRequest>(
    {
      directoryIds: s.optional(s.array(s.string())),
      nextToken: s.optional(s.string()),
      limit: s.optional(s.int()),
      _keysMap: {
        directoryIds: "DirectoryIds",
        nextToken: "NextToken",
        limit: "Limit",
      },
    },
    { additionalProperties: s.json() },
  );
