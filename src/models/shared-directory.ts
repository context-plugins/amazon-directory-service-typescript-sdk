import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { shareMethodSchema, type ShareMethod } from "./share-method.js";
import { shareStatusSchema, type ShareStatus } from "./share-status.js";

export type SharedDirectory = {
  /**
   * Identifier of the directory owner account, which contains the directory that has been shared to
   * the consumer account.
   */
  ownerAccountId?: string;
  /** Identifier of the directory in the directory owner account. */
  ownerDirectoryId?: string;
  /**
   * The method used when sharing a directory to determine whether the directory should be shared
   * within your Amazon Web Services organization (ORGANIZATIONS) or with any Amazon Web Services
   * account by sending a shared directory request (HANDSHAKE).
   */
  shareMethod?: ShareMethod;
  /**
   * Identifier of the directory consumer account that has access to the shared directory
   * (OwnerDirectoryId) in the directory owner account.
   */
  sharedAccountId?: string;
  /**
   * Identifier of the shared directory in the directory consumer account. This identifier is
   * different for each directory owner account.
   */
  sharedDirectoryId?: string;
  /** Current directory status of the shared Managed Microsoft AD directory. */
  shareStatus?: ShareStatus;
  /**
   * A directory share request that is sent by the directory owner to the directory consumer. The
   * request includes a typed message to help the directory consumer administrator determine whether
   * to approve or reject the share invitation.
   */
  shareNotes?: string;
  /** The date and time that the shared directory was created. */
  createdDateTime?: Date;
  /** The date and time that the shared directory was last updated. */
  lastUpdatedDateTime?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sharedDirectorySchema: Schema<SharedDirectory> = s.object<SharedDirectory>(
  {
    ownerAccountId: s.optional(s.string()),
    ownerDirectoryId: s.optional(s.string()),
    shareMethod: s.optional(s.lazy(() => shareMethodSchema)),
    sharedAccountId: s.optional(s.string()),
    sharedDirectoryId: s.optional(s.string()),
    shareStatus: s.optional(s.lazy(() => shareStatusSchema)),
    shareNotes: s.optional(s.string()),
    createdDateTime: s.optional(s.dateTime()),
    lastUpdatedDateTime: s.optional(s.dateTime()),
    _keysMap: {
      ownerAccountId: "OwnerAccountId",
      ownerDirectoryId: "OwnerDirectoryId",
      shareMethod: "ShareMethod",
      sharedAccountId: "SharedAccountId",
      sharedDirectoryId: "SharedDirectoryId",
      shareStatus: "ShareStatus",
      shareNotes: "ShareNotes",
      createdDateTime: "CreatedDateTime",
      lastUpdatedDateTime: "LastUpdatedDateTime",
    },
  },
  { additionalProperties: s.json() },
);
