import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { AdAssessment } from "./resources/ad-assessment.js";
import { AwsDirectoryService } from "./resources/aws-directory-service.js";
import { CaEnrollmentPolicy } from "./resources/ca-enrollment-policy.js";
import { DirectoryDataAccess } from "./resources/directory-data-access.js";
import { Groupmemberships } from "./resources/groupmemberships.js";
import { Groups } from "./resources/groups.js";
import { Operations } from "./resources/operations.js";
import { Users } from "./resources/users.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS Directory Service. 4 operation(s).
 */
export class AmazonDirectoryServiceClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #adAssessment?: AdAssessment;
  #awsDirectoryService?: AwsDirectoryService;
  #caEnrollmentPolicy?: CaEnrollmentPolicy;
  #directoryDataAccess?: DirectoryDataAccess;
  #groupmemberships?: Groupmemberships;
  #groups?: Groups;
  #operations?: Operations;
  #users?: Users;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_DIRECTORY_SERVICE_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonDirectoryServiceClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get adAssessment(): AdAssessment {
    return (this.#adAssessment ??= new AdAssessment(this.#rawClient, this.#servers, this.#auth));
  }

  get awsDirectoryService(): AwsDirectoryService {
    return (this.#awsDirectoryService ??= new AwsDirectoryService(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get caEnrollmentPolicy(): CaEnrollmentPolicy {
    return (this.#caEnrollmentPolicy ??= new CaEnrollmentPolicy(this.#rawClient, this.#servers, this.#auth));
  }

  get directoryDataAccess(): DirectoryDataAccess {
    return (this.#directoryDataAccess ??= new DirectoryDataAccess(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get groupmemberships(): Groupmemberships {
    return (this.#groupmemberships ??= new Groupmemberships(this.#rawClient, this.#servers, this.#auth));
  }

  get groups(): Groups {
    return (this.#groups ??= new Groups(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get users(): Users {
    return (this.#users ??= new Users(this.#rawClient, this.#servers, this.#auth));
  }
}
