import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  typeDescribeLdapsSettingsRequestSchema,
  type TypeDescribeLdapsSettingsRequest,
} from "./type-describe-ldaps-settings-request.js";

export type DescribeLdapsSettingsRequest = {
  /** The identifier of the directory. */
  directoryId: string;
  /** The type of LDAP security to enable. Currently only the value Client is supported. */
  type?: TypeDescribeLdapsSettingsRequest;
  /** The type of next token used for pagination. */
  nextToken?: string;
  /** Specifies the number of items that should be displayed on one page. */
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeLdapsSettingsRequestSchema: Schema<DescribeLdapsSettingsRequest> =
  s.object<DescribeLdapsSettingsRequest>(
    {
      directoryId: s.string(),
      type: s.optional(s.lazy(() => typeDescribeLdapsSettingsRequestSchema)),
      nextToken: s.optional(s.string()),
      limit: s.optional(s.int()),
      _keysMap: {
        directoryId: "DirectoryId",
        type: "Type",
        nextToken: "NextToken",
        limit: "Limit",
      },
    },
    { additionalProperties: s.json() },
  );
