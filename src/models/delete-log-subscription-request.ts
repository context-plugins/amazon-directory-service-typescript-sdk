import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteLogSubscriptionRequest = {
  /** Identifier of the directory whose log subscription you want to delete. */
  directoryId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteLogSubscriptionRequestSchema: Schema<DeleteLogSubscriptionRequest> =
  s.object<DeleteLogSubscriptionRequest>(
    {
      directoryId: s.string(),
      _keysMap: {
        directoryId: "DirectoryId",
      },
    },
    { additionalProperties: s.json() },
  );
