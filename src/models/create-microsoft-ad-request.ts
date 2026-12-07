import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { directoryVpcSettingsSchema, type DirectoryVpcSettings } from "./directory-vpc-settings.js";
import { editionSchema, type Edition } from "./edition.js";
import {
  networkTypeCreateMicrosoftAdRequestSchema,
  type NetworkTypeCreateMicrosoftAdRequest,
} from "./network-type-create-microsoft-ad-request.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateMicrosoftAdRequest = {
  /**
   * The fully qualified domain name for the Managed Microsoft AD directory, such as
   * corp.example.com. This name will resolve inside your VPC only. It does not need to be publicly
   * resolvable.
   */
  name: string;
  /**
   * The NetBIOS name for your domain, such as CORP. If you don't specify a NetBIOS name, it will
   * default to the first part of your directory DNS. For example, CORP for the directory DNS
   * corp.example.com.
   */
  shortName?: string;
  /**
   * The password for the default administrative user named Admin. If you need to change the
   * password for the administrator account, you can use the ResetUserPassword API call.
   */
  password: string;
  /**
   * A description for the directory. This label will appear on the Amazon Web Services console
   * Directory Details page after the directory is created.
   */
  description?: string;
  vpcSettings: DirectoryVpcSettings;
  /**
   * Managed Microsoft AD is available in two editions: Standard and Enterprise. Enterprise is the
   * default.
   */
  edition?: Edition;
  /** The tags to be assigned to the Managed Microsoft AD directory. */
  tags?: Tag[];
  /**
   * The network type for your domain. The default value is IPv4 or IPv6 based on the provided
   * subnet capabilities.
   */
  networkType?: NetworkTypeCreateMicrosoftAdRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createMicrosoftAdRequestSchema: Schema<CreateMicrosoftAdRequest> =
  s.object<CreateMicrosoftAdRequest>(
    {
      name: s.string(),
      shortName: s.optional(s.string()),
      password: s.string(),
      description: s.optional(s.string()),
      vpcSettings: directoryVpcSettingsSchema,
      edition: s.optional(s.lazy(() => editionSchema)),
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      networkType: s.optional(s.lazy(() => networkTypeCreateMicrosoftAdRequestSchema)),
      _keysMap: {
        name: "Name",
        shortName: "ShortName",
        password: "Password",
        description: "Description",
        vpcSettings: "VpcSettings",
        edition: "Edition",
        tags: "Tags",
        networkType: "NetworkType",
      },
    },
    { additionalProperties: s.json() },
  );
