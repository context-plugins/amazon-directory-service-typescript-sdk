import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDescribeCertificate = {
  DirectoryService20150416DescribeCertificate: "DirectoryService_20150416.DescribeCertificate",
} as const;
export type XAmzTargetDescribeCertificate =
  | (typeof XAmzTargetDescribeCertificate)[keyof typeof XAmzTargetDescribeCertificate]
  | (string & {});

export const xAmzTargetDescribeCertificateSchema: EnumSchema<XAmzTargetDescribeCertificate> =
  s.enumOf<XAmzTargetDescribeCertificate>(XAmzTargetDescribeCertificate);
