import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RegionsInfo = {
  /** The Region where the Managed Microsoft AD directory was originally created. */
  primaryRegion?: string;
  /** Lists the Regions where the directory has been replicated, excluding the primary Region. */
  additionalRegions?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const regionsInfoSchema: Schema<RegionsInfo> = s.object<RegionsInfo>(
  {
    primaryRegion: s.optional(s.string()),
    additionalRegions: s.optional(s.array(s.string())),
    _keysMap: {
      primaryRegion: "PrimaryRegion",
      additionalRegions: "AdditionalRegions",
    },
  },
  { additionalProperties: s.json() },
);
