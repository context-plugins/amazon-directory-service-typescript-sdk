import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { logSubscriptionSchema, type LogSubscription } from "./log-subscription.js";

export type ListLogSubscriptionsResult = {
  /** A list of active LogSubscription objects for calling the Amazon Web Services account. */
  logSubscriptions?: LogSubscription[];
  /** The token for the next set of items to return. */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listLogSubscriptionsResultSchema: Schema<ListLogSubscriptionsResult> =
  s.object<ListLogSubscriptionsResult>(
    {
      logSubscriptions: s.optional(s.array(s.lazy(() => logSubscriptionSchema))),
      nextToken: s.optional(s.string()),
      _keysMap: {
        logSubscriptions: "LogSubscriptions",
        nextToken: "NextToken",
      },
    },
    { additionalProperties: s.json() },
  );
