import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetListCertificates = {
  DirectoryService20150416ListCertificates: "DirectoryService_20150416.ListCertificates",
} as const;
export type XAmzTargetListCertificates =
  | (typeof XAmzTargetListCertificates)[keyof typeof XAmzTargetListCertificates]
  | (string & {});

export const xAmzTargetListCertificatesSchema: EnumSchema<XAmzTargetListCertificates> =
  s.enumOf<XAmzTargetListCertificates>(XAmzTargetListCertificates);
