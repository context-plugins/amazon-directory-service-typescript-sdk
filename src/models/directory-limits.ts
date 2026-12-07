import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DirectoryLimits = {
  /** The maximum number of cloud directories allowed in the Region. */
  cloudOnlyDirectoriesLimit?: number;
  /** The current number of cloud directories in the Region. */
  cloudOnlyDirectoriesCurrentCount?: number;
  /** Indicates if the cloud directory limit has been reached. */
  cloudOnlyDirectoriesLimitReached?: boolean;
  /** The maximum number of Managed Microsoft AD directories allowed in the region. */
  cloudOnlyMicrosoftAdLimit?: number;
  /** The current number of Managed Microsoft AD directories in the region. */
  cloudOnlyMicrosoftAdCurrentCount?: number;
  /** Indicates if the Managed Microsoft AD directory limit has been reached. */
  cloudOnlyMicrosoftAdLimitReached?: boolean;
  /** The maximum number of connected directories allowed in the Region. */
  connectedDirectoriesLimit?: number;
  /** The current number of connected directories in the Region. */
  connectedDirectoriesCurrentCount?: number;
  /** Indicates if the connected directory limit has been reached. */
  connectedDirectoriesLimitReached?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const directoryLimitsSchema: Schema<DirectoryLimits> = s.object<DirectoryLimits>(
  {
    cloudOnlyDirectoriesLimit: s.optional(s.int()),
    cloudOnlyDirectoriesCurrentCount: s.optional(s.int()),
    cloudOnlyDirectoriesLimitReached: s.optional(s.boolean()),
    cloudOnlyMicrosoftAdLimit: s.optional(s.int()),
    cloudOnlyMicrosoftAdCurrentCount: s.optional(s.int()),
    cloudOnlyMicrosoftAdLimitReached: s.optional(s.boolean()),
    connectedDirectoriesLimit: s.optional(s.int()),
    connectedDirectoriesCurrentCount: s.optional(s.int()),
    connectedDirectoriesLimitReached: s.optional(s.boolean()),
    _keysMap: {
      cloudOnlyDirectoriesLimit: "CloudOnlyDirectoriesLimit",
      cloudOnlyDirectoriesCurrentCount: "CloudOnlyDirectoriesCurrentCount",
      cloudOnlyDirectoriesLimitReached: "CloudOnlyDirectoriesLimitReached",
      cloudOnlyMicrosoftAdLimit: "CloudOnlyMicrosoftADLimit",
      cloudOnlyMicrosoftAdCurrentCount: "CloudOnlyMicrosoftADCurrentCount",
      cloudOnlyMicrosoftAdLimitReached: "CloudOnlyMicrosoftADLimitReached",
      connectedDirectoriesLimit: "ConnectedDirectoriesLimit",
      connectedDirectoriesCurrentCount: "ConnectedDirectoriesCurrentCount",
      connectedDirectoriesLimitReached: "ConnectedDirectoriesLimitReached",
    },
  },
  { additionalProperties: s.json() },
);
