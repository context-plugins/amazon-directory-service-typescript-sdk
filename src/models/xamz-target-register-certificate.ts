import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XAmzTargetRegisterCertificate = {
  DirectoryService20150416RegisterCertificate: "DirectoryService_20150416.RegisterCertificate",
} as const;
export type XAmzTargetRegisterCertificate =
  | (typeof XAmzTargetRegisterCertificate)[keyof typeof XAmzTargetRegisterCertificate]
  | (string & {});

export const xAmzTargetRegisterCertificateSchema: EnumSchema<XAmzTargetRegisterCertificate> =
  s.enumOf<XAmzTargetRegisterCertificate>(XAmzTargetRegisterCertificate);
