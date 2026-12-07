import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DescribeConditionalForwardersRequest = {
  /** The directory ID for which to get the list of associated conditional forwarders. */
  directoryId: string;
  /**
   * The fully qualified domain names (FQDN) of the remote domains for which to get the list of
   * associated conditional forwarders. If this member is null, all conditional forwarders are
   * returned.
   */
  remoteDomainNames?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeConditionalForwardersRequestSchema: Schema<DescribeConditionalForwardersRequest> =
  s.object<DescribeConditionalForwardersRequest>(
    {
      directoryId: s.string(),
      remoteDomainNames: s.optional(s.array(s.string())),
      _keysMap: {
        directoryId: "DirectoryId",
        remoteDomainNames: "RemoteDomainNames",
      },
    },
    { additionalProperties: s.json() },
  );
