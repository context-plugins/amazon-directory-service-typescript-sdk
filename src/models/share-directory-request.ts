import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  shareMethodShareDirectoryRequestSchema,
  type ShareMethodShareDirectoryRequest,
} from "./share-method-share-directory-request.js";
import { shareTargetSchema, type ShareTarget } from "./share-target.js";

export type ShareDirectoryRequest = {
  /**
   * Identifier of the Managed Microsoft AD directory that you want to share with other Amazon Web
   * Services accounts.
   */
  directoryId: string;
  /**
   * A directory share request that is sent by the directory owner to the directory consumer. The
   * request includes a typed message to help the directory consumer administrator determine whether
   * to approve or reject the share invitation.
   */
  shareNotes?: string;
  shareTarget: ShareTarget;
  /**
   * The method used when sharing a directory to determine whether the directory should be shared
   * within your Amazon Web Services organization (ORGANIZATIONS) or with any Amazon Web Services
   * account by sending a directory sharing request (HANDSHAKE).
   */
  shareMethod: ShareMethodShareDirectoryRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const shareDirectoryRequestSchema: Schema<ShareDirectoryRequest> = s.object<ShareDirectoryRequest>(
  {
    directoryId: s.string(),
    shareNotes: s.optional(s.string()),
    shareTarget: shareTargetSchema,
    shareMethod: shareMethodShareDirectoryRequestSchema,
    _keysMap: {
      directoryId: "DirectoryId",
      shareNotes: "ShareNotes",
      shareTarget: "ShareTarget",
      shareMethod: "ShareMethod",
    },
  },
  { additionalProperties: s.json() },
);
