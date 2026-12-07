import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { unshareTargetSchema, type UnshareTarget } from "./unshare-target.js";

export type UnshareDirectoryRequest = {
  /** The identifier of the Managed Microsoft AD directory that you want to stop sharing. */
  directoryId: string;
  unshareTarget: UnshareTarget;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const unshareDirectoryRequestSchema: Schema<UnshareDirectoryRequest> =
  s.object<UnshareDirectoryRequest>(
    {
      directoryId: s.string(),
      unshareTarget: unshareTargetSchema,
      _keysMap: {
        directoryId: "DirectoryId",
        unshareTarget: "UnshareTarget",
      },
    },
    { additionalProperties: s.json() },
  );
