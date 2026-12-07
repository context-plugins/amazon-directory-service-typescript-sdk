import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ShareTarget = {
  /** Identifier of the directory consumer account. */
  id: string;
  /** Type of identifier to be used in the Id field. @default "ACCOUNT" */
  type?: "ACCOUNT";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const shareTargetSchema: Schema<ShareTarget> = s.object<ShareTarget>(
  {
    id: s.string(),
    type: s.defaulted(s.literal("ACCOUNT"), "ACCOUNT"),
    _keysMap: {
      id: "Id",
      type: "Type",
    },
  },
  { additionalProperties: s.json() },
);
