import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { selectiveAuthSchema, type SelectiveAuth } from "./selective-auth.js";
import { trustDirectionSchema, type TrustDirection } from "./trust-direction.js";
import { trustTypeSchema, type TrustType } from "./trust-type.js";

export type CreateTrustRequest = {
  /**
   * The Directory ID of the Managed Microsoft AD directory for which to establish the trust
   * relationship.
   */
  directoryId: string;
  /**
   * The Fully Qualified Domain Name (FQDN) of the external domain for which to create the trust
   * relationship.
   */
  remoteDomainName: string;
  /**
   * The trust password. The trust password must be the same password that was used when creating
   * the trust relationship on the external domain.
   */
  trustPassword: string;
  /** The direction of the trust relationship. */
  trustDirection: TrustDirection;
  /** The trust relationship type. Forest is the default. */
  trustType?: TrustType;
  /** The IP addresses of the remote DNS server associated with RemoteDomainName. */
  conditionalForwarderIpAddrs?: string[];
  /** The IPv6 addresses of the remote DNS server associated with RemoteDomainName. */
  conditionalForwarderIpv6Addrs?: string[];
  /** Optional parameter to enable selective authentication for the trust. */
  selectiveAuth?: SelectiveAuth;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createTrustRequestSchema: Schema<CreateTrustRequest> = s.object<CreateTrustRequest>(
  {
    directoryId: s.string(),
    remoteDomainName: s.string(),
    trustPassword: s.string(),
    trustDirection: trustDirectionSchema,
    trustType: s.optional(s.lazy(() => trustTypeSchema)),
    conditionalForwarderIpAddrs: s.optional(s.array(s.string())),
    conditionalForwarderIpv6Addrs: s.optional(s.array(s.string())),
    selectiveAuth: s.optional(s.lazy(() => selectiveAuthSchema)),
    _keysMap: {
      directoryId: "DirectoryId",
      remoteDomainName: "RemoteDomainName",
      trustPassword: "TrustPassword",
      trustDirection: "TrustDirection",
      trustType: "TrustType",
      conditionalForwarderIpAddrs: "ConditionalForwarderIpAddrs",
      conditionalForwarderIpv6Addrs: "ConditionalForwarderIpv6Addrs",
      selectiveAuth: "SelectiveAuth",
    },
  },
  { additionalProperties: s.json() },
);
