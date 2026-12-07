import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegisterEventTopicRequest = {
  /** The Directory ID that will publish status messages to the Amazon SNS topic. */
  directoryId: string;
  /**
   * The Amazon SNS topic name to which the directory will publish status messages. This Amazon SNS
   * topic must be in the same region as the specified Directory ID.
   */
  topicName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const registerEventTopicRequestSchema: Schema<RegisterEventTopicRequest> =
  s.object<RegisterEventTopicRequest>(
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
