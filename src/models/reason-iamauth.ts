import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Reason the request was unauthorized. */
export const ReasonIamauth = {
  IamAuth: "IAM_AUTH",
  DirectoryAuth: "DIRECTORY_AUTH",
  DataDisabled: "DATA_DISABLED",
} as const;
export type ReasonIamauth = (typeof ReasonIamauth)[keyof typeof ReasonIamauth] | (string & {});

export const reasonIamauthSchema: EnumSchema<ReasonIamauth> = s.enumOf<ReasonIamauth>(ReasonIamauth);
