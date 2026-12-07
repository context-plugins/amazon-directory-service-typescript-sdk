import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { directorySizeSchema, type DirectorySize } from "./directory-size.js";

export type DirectorySizeUpdateSettings = {
  /** The target directory size for the update operation. */
  directorySize?: DirectorySize;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const directorySizeUpdateSettingsSchema: Schema<DirectorySizeUpdateSettings> =
  s.object<DirectorySizeUpdateSettings>(
    {
      directorySize: s.optional(s.lazy(() => directorySizeSchema)),
      _keysMap: {
        directorySize: "DirectorySize",
      },
    },
    { additionalProperties: s.json() },
  );
