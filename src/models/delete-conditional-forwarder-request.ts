import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DeleteConditionalForwarderRequest = {
  /** The directory ID for which you are deleting the conditional forwarder. */
  directoryId: string;
  /**
   * The fully qualified domain name (FQDN) of the remote domain with which you are deleting the
   * conditional forwarder.
   */
  remoteDomainName: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const deleteConditionalForwarderRequestSchema: Schema<DeleteConditionalForwarderRequest> =
  s.object<DeleteConditionalForwarderRequest>(
    {
      directoryId: s.string(),
      remoteDomainName: s.string(),
      _keysMap: {
        directoryId: "DirectoryId",
        remoteDomainName: "RemoteDomainName",
      },
    },
    { additionalProperties: s.json() },
  );
