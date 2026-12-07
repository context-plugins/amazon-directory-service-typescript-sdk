import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { authenticationProtocolSchema, type AuthenticationProtocol } from "./authentication-protocol.js";

export type RadiusSettings = {
  /**
   * The fully qualified domain name (FQDN) or IP addresses of the RADIUS server endpoints, or the
   * FQDN or IP addresses of your RADIUS server load balancer.
   */
  radiusServers?: string[];
  /** The IPv6 addresses of the RADIUS server endpoints or RADIUS server load balancer. */
  radiusServersIpv6?: string[];
  /**
   * The port that your RADIUS server is using for communications. Your self-managed network must
   * allow inbound traffic over this port from the Directory Service servers.
   */
  radiusPort?: number;
  /** The amount of time, in seconds, to wait for the RADIUS server to respond. */
  radiusTimeout?: number;
  /**
   * The maximum number of times that communication with the RADIUS server is retried after the
   * initial attempt.
   */
  radiusRetries?: number;
  /** Required for enabling RADIUS on the directory. */
  sharedSecret?: string;
  /** The protocol specified for your RADIUS endpoints. */
  authenticationProtocol?: AuthenticationProtocol;
  /** Not currently used. */
  displayLabel?: string;
  /** Not currently used. */
  useSameUsername?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const radiusSettingsSchema: Schema<RadiusSettings> = s.object<RadiusSettings>(
  {
    radiusServers: s.optional(s.array(s.string())),
    radiusServersIpv6: s.optional(s.array(s.string())),
    radiusPort: s.optional(s.int()),
    radiusTimeout: s.optional(s.int()),
    radiusRetries: s.optional(s.int()),
    sharedSecret: s.optional(s.string()),
    authenticationProtocol: s.optional(s.lazy(() => authenticationProtocolSchema)),
    displayLabel: s.optional(s.string()),
    useSameUsername: s.optional(s.boolean()),
    _keysMap: {
      radiusServers: "RadiusServers",
      radiusServersIpv6: "RadiusServersIpv6",
      radiusPort: "RadiusPort",
      radiusTimeout: "RadiusTimeout",
      radiusRetries: "RadiusRetries",
      sharedSecret: "SharedSecret",
      authenticationProtocol: "AuthenticationProtocol",
      displayLabel: "DisplayLabel",
      useSameUsername: "UseSameUsername",
    },
  },
  { additionalProperties: s.json() },
);
