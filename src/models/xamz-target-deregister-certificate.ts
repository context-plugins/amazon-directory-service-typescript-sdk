import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetDeregisterCertificate = {
  DirectoryService20150416DeregisterCertificate: "DirectoryService_20150416.DeregisterCertificate",
} as const;
export type XAmzTargetDeregisterCertificate =
  | (typeof XAmzTargetDeregisterCertificate)[keyof typeof XAmzTargetDeregisterCertificate]
  | (string & {});

export const xAmzTargetDeregisterCertificateSchema: EnumSchema<XAmzTargetDeregisterCertificate> =
  s.enumOf<XAmzTargetDeregisterCertificate>(XAmzTargetDeregisterCertificate);
