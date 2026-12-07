import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListCertificatesRequest = {
  /** The identifier of the directory. */
  directoryId: string;
  /**
   * A token for requesting another page of certificates if the NextToken response element indicates
   * that more certificates are available. Use the value of the returned NextToken element in your
   * request until the token comes back as null. Pass null if this is the first call.
   */
  nextToken?: string;
  /** The number of items that should show up on one page */
  limit?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCertificatesRequestSchema: Schema<ListCertificatesRequest> =
  s.object<ListCertificatesRequest>(
    {
      directoryId: s.string(),
      nextToken: s.optional(s.string()),
      limit: s.optional(s.int()),
      _keysMap: {
        directoryId: "DirectoryId",
        nextToken: "NextToken",
        limit: "Limit",
      },
    },
    { additionalProperties: s.json() },
  );
