import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipRouteSchema, type IpRoute } from "./ip-route.js";

export type AddIpRoutesRequest = {
  /** Identifier (ID) of the directory to which to add the address block. */
  directoryId: string;
  /**
   * IP address blocks, using CIDR format, of the traffic to route. This is often the IP address
   * block of the DNS server used for your self-managed domain.
   */
  ipRoutes: IpRoute[];
  /**
   * If set to true, updates the inbound and outbound rules of the security group that has the
   * description: "Amazon Web Services created security group for directory ID directory
   * controllers." Following are the new rules: Inbound: Type: Custom UDP Rule, Protocol: UDP,
   * Range: 88, Source: Managed Microsoft AD VPC IPv4 CIDR Type: Custom UDP Rule, Protocol: UDP,
   * Range: 123, Source: Managed Microsoft AD VPC IPv4 CIDR Type: Custom UDP Rule, Protocol: UDP,
   * Range: 138, Source: Managed Microsoft AD VPC IPv4 CIDR Type: Custom UDP Rule, Protocol: UDP,
   * Range: 389, Source: Managed Microsoft AD VPC IPv4 CIDR Typ
   */
  updateSecurityGroupForDirectoryControllers?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const addIpRoutesRequestSchema: Schema<AddIpRoutesRequest> = s.object<AddIpRoutesRequest>(
  {
    directoryId: s.string(),
    ipRoutes: s.array(s.lazy(() => ipRouteSchema)),
    updateSecurityGroupForDirectoryControllers: s.optional(s.boolean()),
    _keysMap: {
      directoryId: "DirectoryId",
      ipRoutes: "IpRoutes",
      updateSecurityGroupForDirectoryControllers: "UpdateSecurityGroupForDirectoryControllers",
    },
  },
  { additionalProperties: s.json() },
);
