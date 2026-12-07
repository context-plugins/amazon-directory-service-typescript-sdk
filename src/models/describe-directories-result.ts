import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { directoryDescriptionSchema, type DirectoryDescription } from "./directory-description.js";

export type DescribeDirectoriesResult = {
  /**
   * The list of available DirectoryDescription objects that were retrieved. It is possible that
   * this list contains less than the number of items specified in the Limit member of the request.
   * This occurs if there are less than the requested number of items left to retrieve, or if the
   * limitations of the operation have been exceeded.
   */
  directoryDescriptions?: DirectoryDescription[];
  /**
   * If not null, more results are available. Pass this value for the NextToken parameter in a
   * subsequent call to DescribeDirectories to retrieve the next set of items.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeDirectoriesResultSchema: Schema<DescribeDirectoriesResult> =
  s.object<DescribeDirectoriesResult>(
    {
      directoryDescriptions: s.optional(s.array(s.lazy(() => directoryDescriptionSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        directoryDescriptions: "DirectoryDescriptions",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
