import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IpRoute = {
  /**
   * IP address block in CIDR format, such as 10.0.0.0/24. This is often the address block of the
   * DNS server used for your self-managed domain. For a single IP address, use a CIDR address block
   * with /32. For example, 10.0.0.0/32.
   */
  cidrIp?: string;
  /**
   * IPv6 address block in CIDR format, such as 2001:db8::/32. This is often the address block of
   * the DNS server used for your self-managed domain. For a single IPv6 address, use a CIDR address
   * block with /128. For example, 2001:db8::1/128.
   */
  cidrIpv6?: string;
  /** Description of the address block. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipRouteSchema: Schema<IpRoute> = s.object<IpRoute>(
  {
    cidrIp: s.optional(s.string()),
    cidrIpv6: s.optional(s.string()),
    description: s.optional(s.string()),
    _keysMap: {
      cidrIp: "CidrIp",
      cidrIpv6: "CidrIpv6",
      description: "Description",
    },
  },
  { additionalProperties: s.json() },
);
