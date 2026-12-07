import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { updateTypeSchema, type UpdateType } from "./update-type.js";

export type DescribeUpdateDirectoryRequest = {
  /** The unique identifier of the directory. */
  directoryId: string;
  /** The type of updates you want to describe for the directory. */
  updateType: UpdateType;
  /** The name of the Region. */
  regionName?: string;
  /**
   * The DescribeUpdateDirectoryResult. NextToken value from a previous call to
   * DescribeUpdateDirectory. Pass null if this is the first call.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeUpdateDirectoryRequestSchema: Schema<DescribeUpdateDirectoryRequest> =
  s.object<DescribeUpdateDirectoryRequest>(
    {
      directoryId: s.string(),
      updateType: updateTypeSchema,
      regionName: s.optional(s.string()),
      nextToken: s.optional(s.string()),
      _keysMap: {
        directoryId: "DirectoryId",
        updateType: "UpdateType",
        regionName: "RegionName",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
