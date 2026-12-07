import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { replicationScopeSchema, type ReplicationScope } from "./replication-scope.js";

export type ConditionalForwarder = {
  /**
   * The fully qualified domain name (FQDN) of the remote domains pointed to by the conditional
   * forwarder.
   */
  remoteDomainName?: string;
  /**
   * The IP addresses of the remote DNS server associated with RemoteDomainName. This is the IP
   * address of the DNS server that your conditional forwarder points to.
   */
  dnsIpAddrs?: string[];
  /**
   * The IPv6 addresses of the remote DNS server associated with RemoteDomainName. This is the IPv6
   * address of the DNS server that your conditional forwarder points to.
   */
  dnsIpv6Addrs?: string[];
  /**
   * The replication scope of the conditional forwarder. The only allowed value is Domain, which
   * will replicate the conditional forwarder to all of the domain controllers for your Amazon Web
   * Services directory.
   */
  replicationScope?: ReplicationScope;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const conditionalForwarderSchema: Schema<ConditionalForwarder> = s.object<ConditionalForwarder>(
  {
    remoteDomainName: s.optional(s.string()),
    dnsIpAddrs: s.optional(s.array(s.string())),
    dnsIpv6Addrs: s.optional(s.array(s.string())),
    replicationScope: s.optional(s.lazy(() => replicationScopeSchema)),
    _keysMap: {
      remoteDomainName: "RemoteDomainName",
      dnsIpAddrs: "DnsIpAddrs",
      dnsIpv6Addrs: "DnsIpv6Addrs",
      replicationScope: "ReplicationScope",
    },
  },
  { additionalProperties: s.json() },
);
