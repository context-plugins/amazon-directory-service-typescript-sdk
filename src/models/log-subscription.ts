import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type LogSubscription = {
  /** Identifier (ID) of the directory that you want to associate with the log subscription. */
  directoryId?: string;
  /** The name of the log group. */
  logGroupName?: string;
  /** The date and time that the log subscription was created. */
  subscriptionCreatedDateTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const logSubscriptionSchema: Schema<LogSubscription> = s.object<LogSubscription>(
  {
    directoryId: s.optional(s.string()),
    logGroupName: s.optional(s.string()),
    subscriptionCreatedDateTime: s.optional(s.dateTime()),
    _keysMap: {
      directoryId: "DirectoryId",
      logGroupName: "LogGroupName",
      subscriptionCreatedDateTime: "SubscriptionCreatedDateTime",
    },
  },
  { additionalProperties: s.json() },
);
