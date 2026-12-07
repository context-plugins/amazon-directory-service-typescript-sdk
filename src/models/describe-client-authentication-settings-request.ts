import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeDescribeClientAuthenticationSettingsRequestSchema,
  type TypeDescribeClientAuthenticationSettingsRequest,
} from "./type-describe-client-authentication-settings-request.js";

export type DescribeClientAuthenticationSettingsRequest = {
  /** The identifier of the directory for which to retrieve information. */
  directoryId: string;
  /**
   * The type of client authentication for which to retrieve information. If no type is specified, a
   * list of all client authentication types that are supported for the specified directory is
   * retrieved.
   */
  type?: TypeDescribeClientAuthenticationSettingsRequest;
  /**
   * The DescribeClientAuthenticationSettingsResult.NextToken value from a previous call to
   * DescribeClientAuthenticationSettings. Pass null if this is the first call.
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

export const describeClientAuthenticationSettingsRequestSchema: Schema<DescribeClientAuthenticationSettingsRequest> =
  s.object<DescribeClientAuthenticationSettingsRequest>(
    {
      directoryId: s.string(),
      type: s.optional(s.lazy(() => typeDescribeClientAuthenticationSettingsRequestSchema)),
      nextToken: s.optional(s.string()),
      limit: s.optional(s.int()),
      _keysMap: {
        directoryId: "DirectoryId",
        type: "Type",
        nextToken: "NextToken",
        limit: "Limit",
      },
    },
    { additionalProperties: s.json() },
  );
