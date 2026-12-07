import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetAddTagsToResource = {
  DirectoryService20150416AddTagsToResource: "DirectoryService_20150416.AddTagsToResource",
} as const;
export type XAmzTargetAddTagsToResource =
  | (typeof XAmzTargetAddTagsToResource)[keyof typeof XAmzTargetAddTagsToResource]
  | (string & {});

export const xAmzTargetAddTagsToResourceSchema: EnumSchema<XAmzTargetAddTagsToResource> =
  s.enumOf<XAmzTargetAddTagsToResource>(XAmzTargetAddTagsToResource);
