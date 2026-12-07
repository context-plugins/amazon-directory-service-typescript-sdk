import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  directoryVpcSettingsDescriptionSchema,
  type DirectoryVpcSettingsDescription,
} from "./directory-vpc-settings-description.js";
import {
  networkTypeOwnerDirectoryDescriptionSchema,
  type NetworkTypeOwnerDirectoryDescription,
} from "./network-type-owner-directory-description.js";
import { radiusSettingsSchema, type RadiusSettings } from "./radius-settings.js";
import {
  radiusStatusOwnerDirectoryDescriptionSchema,
  type RadiusStatusOwnerDirectoryDescription,
} from "./radius-status-owner-directory-description.js";

export type OwnerDirectoryDescription = {
  /** Identifier of the Managed Microsoft AD directory in the directory owner account. */
  directoryId?: string;
  /** Identifier of the directory owner account. */
  accountId?: string;
  /** IP address of the directory’s domain controllers. */
  dnsIpAddrs?: string[];
  /** IPv6 addresses of the directory’s domain controllers. */
  dnsIpv6Addrs?: string[];
  vpcSettings?: DirectoryVpcSettingsDescription;
  radiusSettings?: RadiusSettings;
  /** The status of the RADIUS server. */
  radiusStatus?: RadiusStatusOwnerDirectoryDescription;
  /** Network type of the directory in the directory owner account. */
  networkType?: NetworkTypeOwnerDirectoryDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ownerDirectoryDescriptionSchema: Schema<OwnerDirectoryDescription> =
  s.object<OwnerDirectoryDescription>(
    {
      directoryId: s.optional(s.string()),
      accountId: s.optional(s.string()),
      dnsIpAddrs: s.optional(s.array(s.string())),
      dnsIpv6Addrs: s.optional(s.array(s.string())),
      vpcSettings: s.optional(s.lazy(() => directoryVpcSettingsDescriptionSchema)),
      radiusSettings: s.optional(s.lazy(() => radiusSettingsSchema)),
      radiusStatus: s.optional(s.lazy(() => radiusStatusOwnerDirectoryDescriptionSchema)),
      networkType: s.optional(s.lazy(() => networkTypeOwnerDirectoryDescriptionSchema)),
      _keysMap: {
        directoryId: "DirectoryId",
        accountId: "AccountId",
        dnsIpAddrs: "DnsIpAddrs",
        dnsIpv6Addrs: "DnsIpv6Addrs",
        vpcSettings: "VpcSettings",
        radiusSettings: "RadiusSettings",
        radiusStatus: "RadiusStatus",
        networkType: "NetworkType",
      },
    },
    { additionalProperties: s.json() },
  );
