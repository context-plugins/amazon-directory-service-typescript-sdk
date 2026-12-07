import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusDescribeSettingsRequestSchema,
  type StatusDescribeSettingsRequest,
} from "./status-describe-settings-request.js";

export type DescribeSettingsRequest = {
  /** The identifier of the directory for which to retrieve information. */
  directoryId: string;
  /** The status of the directory settings for which to retrieve information. */
  status?: StatusDescribeSettingsRequest;
  /**
   * The DescribeSettingsResult.NextToken value from a previous call to DescribeSettings. Pass null
   * if this is the first call.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSettingsRequestSchema: Schema<DescribeSettingsRequest> =
  s.object<DescribeSettingsRequest>(
    {
      directoryId: s.string(),
      status: s.optional(s.lazy(() => statusDescribeSettingsRequestSchema)),
      nextToken: s.optional(s.string()),
      _keysMap: {
        directoryId: "DirectoryId",
        status: "Status",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
