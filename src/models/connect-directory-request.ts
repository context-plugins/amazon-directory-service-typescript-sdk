import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  directoryConnectSettingsSchema,
  type DirectoryConnectSettings,
} from "./directory-connect-settings.js";
import { networkTypeSchema, type NetworkType } from "./network-type.js";
import { sizeSchema, type Size } from "./size.js";
import { tagSchema, type Tag } from "./tag.js";

export type ConnectDirectoryRequest = {
  /** The fully qualified name of your self-managed directory, such as corp.example.com. */
  name: string;
  /** The NetBIOS name of your self-managed directory, such as CORP. */
  shortName?: string;
  /** The password for your self-managed user account. */
  password: string;
  /** A description for the directory. */
  description?: string;
  /** The size of the directory. */
  size: Size;
  connectSettings: DirectoryConnectSettings;
  /** The tags to be assigned to AD Connector. */
  tags?: Tag[];
  /**
   * The network type for your directory. The default value is IPv4 or IPv6 based on the provided
   * subnet capabilities.
   */
  networkType?: NetworkType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectDirectoryRequestSchema: Schema<ConnectDirectoryRequest> =
  s.object<ConnectDirectoryRequest>(
    {
      name: s.string(),
      shortName: s.optional(s.string()),
      password: s.string(),
      description: s.optional(s.string()),
      size: sizeSchema,
      connectSettings: directoryConnectSettingsSchema,
      tags: s.optional(s.array(s.lazy(() => tagSchema))),
      networkType: s.optional(s.lazy(() => networkTypeSchema)),
      _keysMap: {
        name: "Name",
        shortName: "ShortName",
        password: "Password",
        description: "Description",
        size: "Size",
        connectSettings: "ConnectSettings",
        tags: "Tags",
        networkType: "NetworkType",
      },
    },
    { additionalProperties: s.json() },
  );
