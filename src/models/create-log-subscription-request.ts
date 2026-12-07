import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreateLogSubscriptionRequest = {
  /**
   * Identifier of the directory to which you want to subscribe and receive real-time logs to your
   * specified CloudWatch log group.
   */
  directoryId: string;
  /**
   * The name of the CloudWatch log group where the real-time domain controller logs are forwarded.
   */
  logGroupName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createLogSubscriptionRequestSchema: Schema<CreateLogSubscriptionRequest> =
  s.object<CreateLogSubscriptionRequest>(
    {
      directoryId: s.string(),
      logGroupName: s.string(),
      _keysMap: {
        directoryId: "DirectoryId",
        logGroupName: "LogGroupName",
      },
    },
    { additionalProperties: s.json() },
  );
