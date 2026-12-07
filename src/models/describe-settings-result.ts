import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { settingEntrySchema, type SettingEntry } from "./setting-entry.js";

export type DescribeSettingsResult = {
  /** The identifier of the directory. */
  directoryId?: string;
  /**
   * The list of SettingEntry objects that were retrieved. It is possible that this list contains
   * less than the number of items specified in the Limit member of the request. This occurs if
   * there are less than the requested number of items left to retrieve, or if the limitations of
   * the operation have been exceeded.
   */
  settingEntries?: SettingEntry[];
  /**
   * If not null, token that indicates that more results are available. Pass this value for the
   * NextToken parameter in a subsequent call to DescribeSettings to retrieve the next set of items.
   */
  nextToken?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const describeSettingsResultSchema: Schema<DescribeSettingsResult> = s.object<DescribeSettingsResult>(
  {
    directoryId: s.optional(s.string()),
    settingEntries: s.optional(s.array(s.lazy(() => settingEntrySchema))),
    nextToken: s.optional(s.string()),
    _keysMap: {
      directoryId: "DirectoryId",
      settingEntries: "SettingEntries",
      nextToken: "NextToken",
    },
  },
  { additionalProperties: s.json() },
);
