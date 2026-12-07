import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { directoryVpcSettingsSchema, type DirectoryVpcSettings } from "./directory-vpc-settings.js";

export type AssessmentConfiguration = {
  /**
   * A list of IP addresses for the DNS servers or domain controllers in your self-managed AD that
   * are tested during the assessment.
   */
  customerDnsIps: string[];
  /** The fully qualified domain name (FQDN) of the self-managed AD domain to assess. */
  dnsName: string;
  vpcSettings: DirectoryVpcSettings;
  /**
   * The identifiers of the self-managed instances with SSM that are used to perform connectivity
   * and validation tests.
   */
  instanceIds: string[];
  /**
   * By default, the service attaches a security group to allow network access to the self-managed
   * nodes in your Amazon VPC. You can optionally supply your own security group that allows network
   * traffic to and from your self-managed domain controllers outside of your Amazon VPC.
   */
  securityGroupIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assessmentConfigurationSchema: Schema<AssessmentConfiguration> =
  s.object<AssessmentConfiguration>(
    {
      customerDnsIps: s.array(s.string()),
      dnsName: s.string(),
      vpcSettings: directoryVpcSettingsSchema,
      instanceIds: s.array(s.string()),
      securityGroupIds: s.optional(s.array(s.string())),
      _keysMap: {
        customerDnsIps: "CustomerDnsIps",
        dnsName: "DnsName",
        vpcSettings: "VpcSettings",
        instanceIds: "InstanceIds",
        securityGroupIds: "SecurityGroupIds",
      },
    },
    { additionalProperties: s.json() },
  );
