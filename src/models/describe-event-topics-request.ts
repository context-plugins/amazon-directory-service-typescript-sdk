import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeEventTopicsRequest = {
  /**
   * The Directory ID for which to get the list of associated Amazon SNS topics. If this member is
   * null, associations for all Directory IDs are returned.
   */
  directoryId?: string;
  /**
   * A list of Amazon SNS topic names for which to obtain the information. If this member is null,
   * all associations for the specified Directory ID are returned. An empty list results in an
   * InvalidParameterException being thrown.
   */
  topicNames?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEventTopicsRequestSchema: Schema<DescribeEventTopicsRequest> =
  s.object<DescribeEventTopicsRequest>(
    {
      directoryId: s.optional(s.string()),
      topicNames: s.optional(s.array(s.string())),
      _keysMap: {
        directoryId: "DirectoryId",
        topicNames: "TopicNames",
      },
    },
    { additionalProperties: s.json() },
  );
