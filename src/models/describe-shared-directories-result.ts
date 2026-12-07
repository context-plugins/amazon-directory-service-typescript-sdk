import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sharedDirectorySchema, type SharedDirectory } from "./shared-directory.js";

export type DescribeSharedDirectoriesResult = {
  /** A list of all shared directories in your account. */
  sharedDirectories?: SharedDirectory[];
  /**
   * If not null, token that indicates that more results are available. Pass this value for the
   * NextToken parameter in a subsequent call to DescribeSharedDirectories to retrieve the next set
   * of items.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSharedDirectoriesResultSchema: Schema<DescribeSharedDirectoriesResult> =
  s.object<DescribeSharedDirectoriesResult>(
    {
      sharedDirectories: s.optional(s.array(s.lazy(() => sharedDirectorySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        sharedDirectories: "SharedDirectories",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
