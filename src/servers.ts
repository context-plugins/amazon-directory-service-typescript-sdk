import type { ClientOptions } from "./client-options.js";
import type { ServerBase, UrlTemplate } from "./core/api-request.js";
import { resolveBaseUrl } from "./core/url.js";
import * as s from "./core/validation/index.js";

export type Servers = {
  default: (subPath: string) => UrlTemplate;
  defaultAwsDirectoryServiceGroupmembershipsApi: (subPath: string) => UrlTemplate;
};

const serverSchemas = {
  default: {
    baseUrl: s.of(s.defaulted(s.string(), "https://ds.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
  defaultAwsDirectoryServiceGroupmembershipsApi: {
    baseUrl: s.of(s.defaulted(s.string(), "https://ds-data.{region}.amazonaws.com")),
    region: s.of(s.defaulted(s.string(), "us-east-1")),
  },
};

export function buildServers(options: ClientOptions): Servers {
  const base = {
    default: resolveBaseUrl(defaultServer(options)),
    defaultAwsDirectoryServiceGroupmembershipsApi: resolveBaseUrl(
      defaultAwsDirectoryServiceGroupmembershipsApiServer(options),
    ),
  };
  return {
    default: (subPath) => ({ baseUrl: base.default, subPath }),
    defaultAwsDirectoryServiceGroupmembershipsApi: (subPath) => ({
      baseUrl: base.defaultAwsDirectoryServiceGroupmembershipsApi,
      subPath,
    }),
  };
}

function defaultServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.default.baseUrl.decode(options.serverOptions?.default?.baseUrl),
    variables: { region: serverSchemas.default.region.decode(options.serverOptions?.default?.region) },
  };
}

function defaultAwsDirectoryServiceGroupmembershipsApiServer(options: ClientOptions): ServerBase {
  return {
    baseUrl: serverSchemas.defaultAwsDirectoryServiceGroupmembershipsApi.baseUrl.decode(
      options.serverOptions?.defaultAwsDirectoryServiceGroupmembershipsApi?.baseUrl,
    ),
    variables: {
      region: serverSchemas.defaultAwsDirectoryServiceGroupmembershipsApi.region.decode(
        options.serverOptions?.defaultAwsDirectoryServiceGroupmembershipsApi?.region,
      ),
    },
  };
}
