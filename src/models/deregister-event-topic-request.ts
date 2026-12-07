import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeregisterEventTopicRequest = {
  /**
   * The Directory ID to remove as a publisher. This directory will no longer send messages to the
   * specified Amazon SNS topic.
   */
  directoryId: string;
  /** The name of the Amazon SNS topic from which to remove the directory as a publisher. */
  topicName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deregisterEventTopicRequestSchema: Schema<DeregisterEventTopicRequest> =
  s.object<DeregisterEventTopicRequest>(
    {
      directoryId: s.string(),
      topicName: s.string(),
      _keysMap: {
        directoryId: "DirectoryId",
        topicName: "TopicName",
      },
    },
    { additionalProperties: s.json() },
  );
