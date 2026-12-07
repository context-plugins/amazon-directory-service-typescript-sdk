import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { eventTopicSchema, type EventTopic } from "./event-topic.js";

export type DescribeEventTopicsResult = {
  /**
   * A list of Amazon SNS topic names that receive status messages from the specified Directory ID.
   */
  eventTopics?: EventTopic[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeEventTopicsResultSchema: Schema<DescribeEventTopicsResult> =
  s.object<DescribeEventTopicsResult>(
    {
      eventTopics: s.optional(s.array(s.lazy(() => eventTopicSchema))),
      _keysMap: {
        eventTopics: "EventTopics",
      },
    },
    { additionalProperties: s.json() },
  );
