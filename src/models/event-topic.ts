import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusEventTopicSchema, type StatusEventTopic } from "./status-event-topic.js";

export type EventTopic = {
  /**
   * The Directory ID of an Directory Service directory that will publish status messages to an
   * Amazon SNS topic.
   */
  directoryId?: string;
  /** The name of an Amazon SNS topic the receives status messages from the directory. */
  topicName?: string;
  /** The Amazon SNS topic ARN (Amazon Resource Name). */
  topicArn?: string;
  /** The date and time of when you associated your directory with the Amazon SNS topic. */
  createdDateTime?: Date;
  /** The topic registration status. */
  status?: StatusEventTopic;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const eventTopicSchema: Schema<EventTopic> = s.object<EventTopic>(
  {
    directoryId: s.optional(s.string()),
    topicName: s.optional(s.string()),
    topicArn: s.optional(s.string()),
    createdDateTime: s.optional(s.dateTime()),
    status: s.optional(s.lazy(() => statusEventTopicSchema)),
    _keysMap: {
      directoryId: "DirectoryId",
      topicName: "TopicName",
      topicArn: "TopicArn",
      createdDateTime: "CreatedDateTime",
      status: "Status",
    },
  },
  { additionalProperties: s.json() },
);
