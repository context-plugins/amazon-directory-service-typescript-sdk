import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateConditionalForwarderRequest = {
  /**
   * The directory ID of the Amazon Web Services directory for which to update the conditional
   * forwarder.
   */
  directoryId: string;
  /**
   * The fully qualified domain name (FQDN) of the remote domain with which you will set up a trust
   * relationship.
   */
  remoteDomainName: string;
  /**
   * The updated IP addresses of the remote DNS server associated with the conditional forwarder.
   */
  dnsIpAddrs?: string[];
  /**
   * The updated IPv6 addresses of the remote DNS server associated with the conditional forwarder.
   */
  dnsIpv6Addrs?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateConditionalForwarderRequestSchema: Schema<UpdateConditionalForwarderRequest> =
  s.object<UpdateConditionalForwarderRequest>(
    {
      directoryId: s.string(),
      remoteDomainName: s.string(),
      dnsIpAddrs: s.optional(s.array(s.string())),
      dnsIpv6Addrs: s.optional(s.array(s.string())),
      _keysMap: {
        directoryId: "DirectoryId",
        remoteDomainName: "RemoteDomainName",
        dnsIpAddrs: "DnsIpAddrs",
        dnsIpv6Addrs: "DnsIpv6Addrs",
      },
    },
    { additionalProperties: s.json() },
  );
