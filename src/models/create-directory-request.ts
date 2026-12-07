import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { directoryVpcSettingsSchema, type DirectoryVpcSettings } from "./directory-vpc-settings.js";
import {
  networkTypeCreateDirectoryRequestSchema,
  type NetworkTypeCreateDirectoryRequest,
} from "./network-type-create-directory-request.js";
import { sizeSchema, type Size } from "./size.js";
import { tagSchema, type Tag } from "./tag.js";

export type CreateDirectoryRequest = {
  /** The fully qualified name for the directory, such as corp.example.com. */
  name: string;
  /** The NetBIOS name of the directory, such as CORP. */
  shortName?: string;
  /**
   * The password for the directory administrator. The directory creation process creates a
   * directory administrator account with the user name Administrator and this password. If you need
   * to change the password for the administrator account, you can use the ResetUserPassword API
   * call. The regex pattern for this string is made up of the following conditions: Length
   * (?=^.{8,64}$) – Must be between 8 and 64 characters AND any 3 of the following password
   * complexity rules required by Active Directory: Numbers and upper case and lowercase
   * (?=.*\d)(?=.*[A-Z])(?=.*[a-z]) Numbers and special characters and
   */
  password: string;
  /** A description for the directory. */
  description?: string;
  /** The size of the directory. */
  size: Size;
  vpcSettings?: DirectoryVpcSettings;
  /** The tags to be assigned to the Simple AD directory. */
  tags?: Tag[];
  /** The network type for your directory. Simple AD supports IPv4 and Dual-stack only. */
  networkType?: NetworkTypeCreateDirectoryRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const createDirectoryRequestSchema: Schema<CreateDirectoryRequest> = s.object<CreateDirectoryRequest>(
  {
    name: s.string(),
    shortName: s.optional(s.string()),
    password: s.string(),
    description: s.optional(s.string()),
    size: sizeSchema,
    vpcSettings: s.optional(s.lazy(() => directoryVpcSettingsSchema)),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    networkType: s.optional(s.lazy(() => networkTypeCreateDirectoryRequestSchema)),
    _keysMap: {
      name: "Name",
      shortName: "ShortName",
      password: "Password",
      description: "Description",
      size: "Size",
      vpcSettings: "VpcSettings",
      tags: "Tags",
      networkType: "NetworkType",
    },
  },
  { additionalProperties: s.json() },
);
