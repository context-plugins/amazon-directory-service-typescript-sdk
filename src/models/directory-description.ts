import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  directoryConnectSettingsDescriptionSchema,
  type DirectoryConnectSettingsDescription,
} from "./directory-connect-settings-description.js";
import {
  directoryVpcSettingsDescriptionSchema,
  type DirectoryVpcSettingsDescription,
} from "./directory-vpc-settings-description.js";
import {
  editionDirectoryDescriptionSchema,
  type EditionDirectoryDescription,
} from "./edition-directory-description.js";
import {
  hybridSettingsDescriptionSchema,
  type HybridSettingsDescription,
} from "./hybrid-settings-description.js";
import {
  networkTypeDirectoryDescriptionSchema,
  type NetworkTypeDirectoryDescription,
} from "./network-type-directory-description.js";
import { osVersionSchema, type OsVersion } from "./os-version.js";
import {
  ownerDirectoryDescriptionSchema,
  type OwnerDirectoryDescription,
} from "./owner-directory-description.js";
import { radiusSettingsSchema, type RadiusSettings } from "./radius-settings.js";
import { radiusStatusSchema, type RadiusStatus } from "./radius-status.js";
import { regionsInfoSchema, type RegionsInfo } from "./regions-info.js";
import { shareMethodSchema, type ShareMethod } from "./share-method.js";
import { shareStatusSchema, type ShareStatus } from "./share-status.js";
import {
  sizeDirectoryDescriptionSchema,
  type SizeDirectoryDescription,
} from "./size-directory-description.js";
import { stageSchema, type Stage } from "./stage.js";
import {
  typeDirectoryDescriptionSchema,
  type TypeDirectoryDescription,
} from "./type-directory-description.js";

export type DirectoryDescription = {
  /** The directory identifier. */
  directoryId?: string;
  /** The fully qualified name of the directory. */
  name?: string;
  /** The short name of the directory. */
  shortName?: string;
  /** The directory size. */
  size?: SizeDirectoryDescription;
  /** The edition associated with this directory. */
  edition?: EditionDirectoryDescription;
  /**
   * The alias for the directory. If no alias exists, the alias is the directory identifier, such as
   * d-XXXXXXXXXX.
   */
  alias?: string;
  /**
   * The access URL for the directory, such as http://.awsapps.com. If no alias exists, is the
   * directory identifier, such as d-XXXXXXXXXX.
   */
  accessUrl?: string;
  /** The description for the directory. */
  description?: string;
  /**
   * The IP addresses of the DNS servers for the directory. For a Simple AD or Microsoft AD
   * directory, these are the IP addresses of the Simple AD or Microsoft AD directory servers. For
   * an AD Connector directory, these are the IP addresses of self-managed directory to which the AD
   * Connector is connected.
   */
  dnsIpAddrs?: string[];
  /**
   * The IPv6 addresses of the DNS servers for the directory. For a Simple AD or Microsoft AD
   * directory, these are the IPv6 addresses of the Simple AD or Microsoft AD directory servers. For
   * an AD Connector directory, these are the IPv6 addresses of the DNS servers or domain
   * controllers in your self-managed directory to which the AD Connector is connected.
   */
  dnsIpv6Addrs?: string[];
  /** The current stage of the directory. */
  stage?: Stage;
  /** Current directory status of the shared Managed Microsoft AD directory. */
  shareStatus?: ShareStatus;
  /**
   * The method used when sharing a directory to determine whether the directory should be shared
   * within your Amazon Web Services organization (ORGANIZATIONS) or with any Amazon Web Services
   * account by sending a shared directory request (HANDSHAKE).
   */
  shareMethod?: ShareMethod;
  /**
   * A directory share request that is sent by the directory owner to the directory consumer. The
   * request includes a typed message to help the directory consumer administrator determine whether
   * to approve or reject the share invitation.
   */
  shareNotes?: string;
  /** The date and time when the directory was created. */
  launchTime?: Date;
  /** The date and time when the stage was last updated. */
  stageLastUpdatedDateTime?: Date;
  /** The directory type. */
  type?: TypeDirectoryDescription;
  vpcSettings?: DirectoryVpcSettingsDescription;
  connectSettings?: DirectoryConnectSettingsDescription;
  radiusSettings?: RadiusSettings;
  /** The status of the RADIUS MFA server connection. */
  radiusStatus?: RadiusStatus;
  /** Additional information about the directory stage. */
  stageReason?: string;
  /**
   * Indicates whether single sign-on is enabled for the directory. For more information, see
   * EnableSso and DisableSso.
   */
  ssoEnabled?: boolean;
  /** The desired number of domain controllers in the directory if the directory is Microsoft AD. */
  desiredNumberOfDomainControllers?: number;
  ownerDirectoryDescription?: OwnerDirectoryDescription;
  regionsInfo?: RegionsInfo;
  /** The operating system (OS) version of the directory. */
  osVersion?: OsVersion;
  hybridSettings?: HybridSettingsDescription;
  /** The network type of the directory. */
  networkType?: NetworkTypeDirectoryDescription;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const directoryDescriptionSchema: Schema<DirectoryDescription> = s.object<DirectoryDescription>(
  {
    directoryId: s.optional(s.string()),
    name: s.optional(s.string()),
    shortName: s.optional(s.string()),
    size: s.optional(s.lazy(() => sizeDirectoryDescriptionSchema)),
    edition: s.optional(s.lazy(() => editionDirectoryDescriptionSchema)),
    alias: s.optional(s.string()),
    accessUrl: s.optional(s.string()),
    description: s.optional(s.string()),
    dnsIpAddrs: s.optional(s.array(s.string())),
    dnsIpv6Addrs: s.optional(s.array(s.string())),
    stage: s.optional(s.lazy(() => stageSchema)),
    shareStatus: s.optional(s.lazy(() => shareStatusSchema)),
    shareMethod: s.optional(s.lazy(() => shareMethodSchema)),
    shareNotes: s.optional(s.string()),
    launchTime: s.optional(s.dateTime()),
    stageLastUpdatedDateTime: s.optional(s.dateTime()),
    type: s.optional(s.lazy(() => typeDirectoryDescriptionSchema)),
    vpcSettings: s.optional(s.lazy(() => directoryVpcSettingsDescriptionSchema)),
    connectSettings: s.optional(s.lazy(() => directoryConnectSettingsDescriptionSchema)),
    radiusSettings: s.optional(s.lazy(() => radiusSettingsSchema)),
    radiusStatus: s.optional(s.lazy(() => radiusStatusSchema)),
    stageReason: s.optional(s.string()),
    ssoEnabled: s.optional(s.boolean()),
    desiredNumberOfDomainControllers: s.optional(s.int()),
    ownerDirectoryDescription: s.optional(s.lazy(() => ownerDirectoryDescriptionSchema)),
    regionsInfo: s.optional(s.lazy(() => regionsInfoSchema)),
    osVersion: s.optional(s.lazy(() => osVersionSchema)),
    hybridSettings: s.optional(s.lazy(() => hybridSettingsDescriptionSchema)),
    networkType: s.optional(s.lazy(() => networkTypeDirectoryDescriptionSchema)),
    _keysMap: {
      directoryId: "DirectoryId",
      name: "Name",
      shortName: "ShortName",
      size: "Size",
      edition: "Edition",
      alias: "Alias",
      accessUrl: "AccessUrl",
      description: "Description",
      dnsIpAddrs: "DnsIpAddrs",
      dnsIpv6Addrs: "DnsIpv6Addrs",
      stage: "Stage",
      shareStatus: "ShareStatus",
      shareMethod: "ShareMethod",
      shareNotes: "ShareNotes",
      launchTime: "LaunchTime",
      stageLastUpdatedDateTime: "StageLastUpdatedDateTime",
      type: "Type",
      vpcSettings: "VpcSettings",
      connectSettings: "ConnectSettings",
      radiusSettings: "RadiusSettings",
      radiusStatus: "RadiusStatus",
      stageReason: "StageReason",
      ssoEnabled: "SsoEnabled",
      desiredNumberOfDomainControllers: "DesiredNumberOfDomainControllers",
      ownerDirectoryDescription: "OwnerDirectoryDescription",
      regionsInfo: "RegionsInfo",
      osVersion: "OsVersion",
      hybridSettings: "HybridSettings",
      networkType: "NetworkType",
    },
  },
  { additionalProperties: s.json() },
);
