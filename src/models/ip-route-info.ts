import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ipRouteStatusMsgSchema, type IpRouteStatusMsg } from "./ip-route-status-msg.js";

export type IpRouteInfo = {
  /** Identifier (ID) of the directory associated with the IP addresses. */
  directoryId?: string;
  /** IP address block in the IpRoute. */
  cidrIp?: string;
  /** IPv6 address block in the IpRoute. */
  cidrIpv6?: string;
  /** The status of the IP address block. */
  ipRouteStatusMsg?: IpRouteStatusMsg;
  /** The date and time the address block was added to the directory. */
  addedDateTime?: Date;
  /** The reason for the IpRouteStatusMsg. */
  ipRouteStatusReason?: string;
  /** Description of the IpRouteInfo. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ipRouteInfoSchema: Schema<IpRouteInfo> = s.object<IpRouteInfo>(
  {
    directoryId: s.optional(s.string()),
    cidrIp: s.optional(s.string()),
    cidrIpv6: s.optional(s.string()),
    ipRouteStatusMsg: s.optional(s.lazy(() => ipRouteStatusMsgSchema)),
    addedDateTime: s.optional(s.dateTime()),
    ipRouteStatusReason: s.optional(s.string()),
    description: s.optional(s.string()),
    _keysMap: {
      directoryId: "DirectoryId",
      cidrIp: "CidrIp",
      cidrIpv6: "CidrIpv6",
      ipRouteStatusMsg: "IpRouteStatusMsg",
      addedDateTime: "AddedDateTime",
      ipRouteStatusReason: "IpRouteStatusReason",
      description: "Description",
    },
  },
  { additionalProperties: s.json() },
);
