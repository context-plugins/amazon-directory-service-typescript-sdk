import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  directorySizeUpdateSettingsSchema,
  type DirectorySizeUpdateSettings,
} from "./directory-size-update-settings.js";
import { networkUpdateSettingsSchema, type NetworkUpdateSettings } from "./network-update-settings.js";
import { osUpdateSettingsSchema, type OsUpdateSettings } from "./os-update-settings.js";
import {
  updateTypeUpdateDirectorySetupRequestSchema,
  type UpdateTypeUpdateDirectorySetupRequest,
} from "./update-type-update-directory-setup-request.js";

export type UpdateDirectorySetupRequest = {
  /** The identifier of the directory to update. */
  directoryId: string;
  /** The type of update to perform on the directory. */
  updateType: UpdateTypeUpdateDirectorySetupRequest;
  osUpdateSettings?: OsUpdateSettings;
  directorySizeUpdateSettings?: DirectorySizeUpdateSettings;
  networkUpdateSettings?: NetworkUpdateSettings;
  /** Specifies whether to create a directory snapshot before performing the update. */
  createSnapshotBeforeUpdate?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateDirectorySetupRequestSchema: Schema<UpdateDirectorySetupRequest> =
  s.object<UpdateDirectorySetupRequest>(
    {
      directoryId: s.string(),
      updateType: updateTypeUpdateDirectorySetupRequestSchema,
      osUpdateSettings: s.optional(s.lazy(() => osUpdateSettingsSchema)),
      directorySizeUpdateSettings: s.optional(s.lazy(() => directorySizeUpdateSettingsSchema)),
      networkUpdateSettings: s.optional(s.lazy(() => networkUpdateSettingsSchema)),
      createSnapshotBeforeUpdate: s.optional(s.boolean()),
      _keysMap: {
        directoryId: "DirectoryId",
        updateType: "UpdateType",
        osUpdateSettings: "OSUpdateSettings",
        directorySizeUpdateSettings: "DirectorySizeUpdateSettings",
        networkUpdateSettings: "NetworkUpdateSettings",
        createSnapshotBeforeUpdate: "CreateSnapshotBeforeUpdate",
      },
    },
    { additionalProperties: s.json() },
  );
