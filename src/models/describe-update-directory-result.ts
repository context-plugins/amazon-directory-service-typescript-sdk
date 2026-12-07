import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { updateInfoEntrySchema, type UpdateInfoEntry } from "./update-info-entry.js";

export type DescribeUpdateDirectoryResult = {
  /** The list of update activities on a directory for the requested update type. */
  updateActivities?: UpdateInfoEntry[];
  /** If not null, more results are available. Pass this value for the NextToken parameter. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeUpdateDirectoryResultSchema: Schema<DescribeUpdateDirectoryResult> =
  s.object<DescribeUpdateDirectoryResult>(
    {
      updateActivities: s.optional(s.array(s.lazy(() => updateInfoEntrySchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        updateActivities: "UpdateActivities",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
