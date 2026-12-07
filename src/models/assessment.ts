import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Assessment = {
  /** The unique identifier of the directory assessment. */
  assessmentId?: string;
  /** The identifier of the directory associated with this assessment. */
  directoryId?: string;
  /** The fully qualified domain name (FQDN) of the Active Directory domain being assessed. */
  dnsName?: string;
  /** The date and time when the assessment was initiated. */
  startTime?: Date;
  /** The date and time when the assessment status was last updated. */
  lastUpdateDateTime?: Date;
  /**
   * The current status of the assessment. Valid values include SUCCESS, FAILED, PENDING, and
   * IN_PROGRESS.
   */
  status?: string;
  /** A detailed status code providing additional information about the assessment state. */
  statusCode?: string;
  /**
   * A human-readable description of the current assessment status, including any error details or
   * progress information.
   */
  statusReason?: string;
  /**
   * The IP addresses of the DNS servers or domain controllers in your self-managed AD environment.
   */
  customerDnsIps?: string[];
  /** Contains Amazon VPC information for the StartADAssessment operation. */
  vpcId?: string;
  /** A list of subnet identifiers in the Amazon VPC in which the hybrid directory is created. */
  subnetIds?: string[];
  /** The security groups identifiers attached to the network interfaces. */
  securityGroupIds?: string[];
  /** The identifiers of the self-managed AD instances used to perform the assessment. */
  selfManagedInstanceIds?: string[];
  /** The type of assessment report generated. Valid values are CUSTOMER and SYSTEM. */
  reportType?: string;
  /** The version of the assessment framework used to evaluate your self-managed AD environment. */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentSchema: Schema<Assessment> = s.object<Assessment>(
  {
    assessmentId: s.optional(s.string()),
    directoryId: s.optional(s.string()),
    dnsName: s.optional(s.string()),
    startTime: s.optional(s.dateTime()),
    lastUpdateDateTime: s.optional(s.dateTime()),
    status: s.optional(s.string()),
    statusCode: s.optional(s.string()),
    statusReason: s.optional(s.string()),
    customerDnsIps: s.optional(s.array(s.string())),
    vpcId: s.optional(s.string()),
    subnetIds: s.optional(s.array(s.string())),
    securityGroupIds: s.optional(s.array(s.string())),
    selfManagedInstanceIds: s.optional(s.array(s.string())),
    reportType: s.optional(s.string()),
    version: s.optional(s.string()),
    _keysMap: {
      assessmentId: "AssessmentId",
      directoryId: "DirectoryId",
      dnsName: "DnsName",
      startTime: "StartTime",
      lastUpdateDateTime: "LastUpdateDateTime",
      status: "Status",
      statusCode: "StatusCode",
      statusReason: "StatusReason",
      customerDnsIps: "CustomerDnsIps",
      vpcId: "VpcId",
      subnetIds: "SubnetIds",
      securityGroupIds: "SecurityGroupIds",
      selfManagedInstanceIds: "SelfManagedInstanceIds",
      reportType: "ReportType",
      version: "Version",
    },
  },
  { additionalProperties: s.json() },
);
