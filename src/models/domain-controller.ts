import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusDomainControllerSchema, type StatusDomainController } from "./status-domain-controller.js";

export type DomainController = {
  /** Identifier of the directory where the domain controller resides. */
  directoryId?: string;
  /** Identifies a specific domain controller in the directory. */
  domainControllerId?: string;
  /** The IP address of the domain controller. */
  dnsIpAddr?: string;
  /** The IPv6 address of the domain controller. */
  dnsIpv6Addr?: string;
  /** The identifier of the VPC that contains the domain controller. */
  vpcId?: string;
  /** Identifier of the subnet in the VPC that contains the domain controller. */
  subnetId?: string;
  /** The Availability Zone where the domain controller is located. */
  availabilityZone?: string;
  /** The status of the domain controller. */
  status?: StatusDomainController;
  /** A description of the domain controller state. */
  statusReason?: string;
  /** Specifies when the domain controller was created. */
  launchTime?: Date;
  /** The date and time that the status was last updated. */
  statusLastUpdatedDateTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const domainControllerSchema: Schema<DomainController> = s.object<DomainController>(
  {
    directoryId: s.optional(s.string()),
    domainControllerId: s.optional(s.string()),
    dnsIpAddr: s.optional(s.string()),
    dnsIpv6Addr: s.optional(s.string()),
    vpcId: s.optional(s.string()),
    subnetId: s.optional(s.string()),
    availabilityZone: s.optional(s.string()),
    status: s.optional(s.lazy(() => statusDomainControllerSchema)),
    statusReason: s.optional(s.string()),
    launchTime: s.optional(s.dateTime()),
    statusLastUpdatedDateTime: s.optional(s.dateTime()),
    _keysMap: {
      directoryId: "DirectoryId",
      domainControllerId: "DomainControllerId",
      dnsIpAddr: "DnsIpAddr",
      dnsIpv6Addr: "DnsIpv6Addr",
      vpcId: "VpcId",
      subnetId: "SubnetId",
      availabilityZone: "AvailabilityZone",
      status: "Status",
      statusReason: "StatusReason",
      launchTime: "LaunchTime",
      statusLastUpdatedDateTime: "StatusLastUpdatedDateTime",
    },
  },
  { additionalProperties: s.json() },
);
