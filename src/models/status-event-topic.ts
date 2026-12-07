import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The topic registration status. */
export const StatusEventTopic = {
  Registered: "Registered",
  TopicNotFound: "Topic not found",
  Failed: "Failed",
  Deleted: "Deleted",
} as const;
export type StatusEventTopic = (typeof StatusEventTopic)[keyof typeof StatusEventTopic] | (string & {});

export const statusEventTopicSchema: EnumSchema<StatusEventTopic> =
  s.enumOf<StatusEventTopic>(StatusEventTopic);
