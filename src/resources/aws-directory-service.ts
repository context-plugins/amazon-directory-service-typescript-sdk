import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetAddIpRoutesSchema,
  type XAmzTargetAddIpRoutes,
} from "../models/xamz-target-add-ip-routes.js";
import { xAmzTargetAddRegionSchema, type XAmzTargetAddRegion } from "../models/xamz-target-add-region.js";
import {
  xAmzTargetAddTagsToResourceSchema,
  type XAmzTargetAddTagsToResource,
} from "../models/xamz-target-add-tags-to-resource.js";
import {
  xAmzTargetAwsDirectoryServiceAwsDirectoryServiceApiSchema,
  type XAmzTargetAwsDirectoryServiceAwsDirectoryServiceApi,
} from "../models/xamz-target-aws-directory-service-aws-directory-service-api.js";
import {
  xAmzTargetCancelSchemaExtensionSchema,
  type XAmzTargetCancelSchemaExtension,
} from "../models/xamz-target-cancel-schema-extension.js";
import {
  xAmzTargetConnectDirectorySchema,
  type XAmzTargetConnectDirectory,
} from "../models/xamz-target-connect-directory.js";
import {
  xAmzTargetCreateAliasSchema,
  type XAmzTargetCreateAlias,
} from "../models/xamz-target-create-alias.js";
import {
  xAmzTargetCreateComputerSchema,
  type XAmzTargetCreateComputer,
} from "../models/xamz-target-create-computer.js";
import {
  xAmzTargetCreateConditionalForwarderSchema,
  type XAmzTargetCreateConditionalForwarder,
} from "../models/xamz-target-create-conditional-forwarder.js";
import {
  xAmzTargetCreateDirectorySchema,
  type XAmzTargetCreateDirectory,
} from "../models/xamz-target-create-directory.js";
import {
  xAmzTargetCreateLogSubscriptionSchema,
  type XAmzTargetCreateLogSubscription,
} from "../models/xamz-target-create-log-subscription.js";
import {
  xAmzTargetCreateMicrosoftAdSchema,
  type XAmzTargetCreateMicrosoftAd,
} from "../models/xamz-target-create-microsoft-ad.js";
import {
  xAmzTargetCreateSnapshotSchema,
  type XAmzTargetCreateSnapshot,
} from "../models/xamz-target-create-snapshot.js";
import {
  xAmzTargetCreateTrustSchema,
  type XAmzTargetCreateTrust,
} from "../models/xamz-target-create-trust.js";
import {
  xAmzTargetDeleteConditionalForwarderSchema,
  type XAmzTargetDeleteConditionalForwarder,
} from "../models/xamz-target-delete-conditional-forwarder.js";
import {
  xAmzTargetDeleteDirectorySchema,
  type XAmzTargetDeleteDirectory,
} from "../models/xamz-target-delete-directory.js";
import {
  xAmzTargetDeleteLogSubscriptionSchema,
  type XAmzTargetDeleteLogSubscription,
} from "../models/xamz-target-delete-log-subscription.js";
import {
  xAmzTargetDeleteSnapshotSchema,
  type XAmzTargetDeleteSnapshot,
} from "../models/xamz-target-delete-snapshot.js";
import {
  xAmzTargetDeleteTrustSchema,
  type XAmzTargetDeleteTrust,
} from "../models/xamz-target-delete-trust.js";
import {
  xAmzTargetDeregisterCertificateSchema,
  type XAmzTargetDeregisterCertificate,
} from "../models/xamz-target-deregister-certificate.js";
import {
  xAmzTargetDeregisterEventTopicSchema,
  type XAmzTargetDeregisterEventTopic,
} from "../models/xamz-target-deregister-event-topic.js";
import {
  xAmzTargetDescribeCertificateSchema,
  type XAmzTargetDescribeCertificate,
} from "../models/xamz-target-describe-certificate.js";
import {
  xAmzTargetDescribeClientAuthenticationSettingsSchema,
  type XAmzTargetDescribeClientAuthenticationSettings,
} from "../models/xamz-target-describe-client-authentication-settings.js";
import {
  xAmzTargetDescribeConditionalForwardersSchema,
  type XAmzTargetDescribeConditionalForwarders,
} from "../models/xamz-target-describe-conditional-forwarders.js";
import {
  xAmzTargetDescribeDirectoriesSchema,
  type XAmzTargetDescribeDirectories,
} from "../models/xamz-target-describe-directories.js";
import {
  xAmzTargetDescribeDomainControllersSchema,
  type XAmzTargetDescribeDomainControllers,
} from "../models/xamz-target-describe-domain-controllers.js";
import {
  xAmzTargetDescribeEventTopicsSchema,
  type XAmzTargetDescribeEventTopics,
} from "../models/xamz-target-describe-event-topics.js";
import {
  xAmzTargetDescribeLdapsSettingsSchema,
  type XAmzTargetDescribeLdapsSettings,
} from "../models/xamz-target-describe-ldaps-settings.js";
import {
  xAmzTargetDescribeRegionsSchema,
  type XAmzTargetDescribeRegions,
} from "../models/xamz-target-describe-regions.js";
import {
  xAmzTargetDescribeSettingsSchema,
  type XAmzTargetDescribeSettings,
} from "../models/xamz-target-describe-settings.js";
import {
  xAmzTargetDescribeSharedDirectoriesSchema,
  type XAmzTargetDescribeSharedDirectories,
} from "../models/xamz-target-describe-shared-directories.js";
import {
  xAmzTargetDescribeSnapshotsSchema,
  type XAmzTargetDescribeSnapshots,
} from "../models/xamz-target-describe-snapshots.js";
import {
  xAmzTargetDescribeTrustsSchema,
  type XAmzTargetDescribeTrusts,
} from "../models/xamz-target-describe-trusts.js";
import {
  xAmzTargetDescribeUpdateDirectorySchema,
  type XAmzTargetDescribeUpdateDirectory,
} from "../models/xamz-target-describe-update-directory.js";
import {
  xAmzTargetDisableClientAuthenticationSchema,
  type XAmzTargetDisableClientAuthentication,
} from "../models/xamz-target-disable-client-authentication.js";
import {
  xAmzTargetDisableLdapsSchema,
  type XAmzTargetDisableLdaps,
} from "../models/xamz-target-disable-ldaps.js";
import {
  xAmzTargetDisableRadiusSchema,
  type XAmzTargetDisableRadius,
} from "../models/xamz-target-disable-radius.js";
import { xAmzTargetDisableSsoSchema, type XAmzTargetDisableSso } from "../models/xamz-target-disable-sso.js";
import {
  xAmzTargetEnableClientAuthenticationSchema,
  type XAmzTargetEnableClientAuthentication,
} from "../models/xamz-target-enable-client-authentication.js";
import {
  xAmzTargetEnableLdapsSchema,
  type XAmzTargetEnableLdaps,
} from "../models/xamz-target-enable-ldaps.js";
import {
  xAmzTargetEnableRadiusSchema,
  type XAmzTargetEnableRadius,
} from "../models/xamz-target-enable-radius.js";
import { xAmzTargetEnableSsoSchema, type XAmzTargetEnableSso } from "../models/xamz-target-enable-sso.js";
import {
  xAmzTargetGetDirectoryLimitsSchema,
  type XAmzTargetGetDirectoryLimits,
} from "../models/xamz-target-get-directory-limits.js";
import {
  xAmzTargetGetSnapshotLimitsSchema,
  type XAmzTargetGetSnapshotLimits,
} from "../models/xamz-target-get-snapshot-limits.js";
import {
  xAmzTargetListCertificatesSchema,
  type XAmzTargetListCertificates,
} from "../models/xamz-target-list-certificates.js";
import {
  xAmzTargetListIpRoutesSchema,
  type XAmzTargetListIpRoutes,
} from "../models/xamz-target-list-ip-routes.js";
import {
  xAmzTargetListLogSubscriptionsSchema,
  type XAmzTargetListLogSubscriptions,
} from "../models/xamz-target-list-log-subscriptions.js";
import {
  xAmzTargetListSchemaExtensionsSchema,
  type XAmzTargetListSchemaExtensions,
} from "../models/xamz-target-list-schema-extensions.js";
import {
  xAmzTargetListTagsForResourceSchema,
  type XAmzTargetListTagsForResource,
} from "../models/xamz-target-list-tags-for-resource.js";
import {
  xAmzTargetRegisterCertificateSchema,
  type XAmzTargetRegisterCertificate,
} from "../models/xamz-target-register-certificate.js";
import {
  xAmzTargetRegisterEventTopicSchema,
  type XAmzTargetRegisterEventTopic,
} from "../models/xamz-target-register-event-topic.js";
import {
  xAmzTargetRejectSharedDirectorySchema,
  type XAmzTargetRejectSharedDirectory,
} from "../models/xamz-target-reject-shared-directory.js";
import {
  xAmzTargetRemoveIpRoutesSchema,
  type XAmzTargetRemoveIpRoutes,
} from "../models/xamz-target-remove-ip-routes.js";
import {
  xAmzTargetRemoveRegionSchema,
  type XAmzTargetRemoveRegion,
} from "../models/xamz-target-remove-region.js";
import {
  xAmzTargetRemoveTagsFromResourceSchema,
  type XAmzTargetRemoveTagsFromResource,
} from "../models/xamz-target-remove-tags-from-resource.js";
import {
  xAmzTargetResetUserPasswordSchema,
  type XAmzTargetResetUserPassword,
} from "../models/xamz-target-reset-user-password.js";
import {
  xAmzTargetRestoreFromSnapshotSchema,
  type XAmzTargetRestoreFromSnapshot,
} from "../models/xamz-target-restore-from-snapshot.js";
import {
  xAmzTargetShareDirectorySchema,
  type XAmzTargetShareDirectory,
} from "../models/xamz-target-share-directory.js";
import {
  xAmzTargetStartSchemaExtensionSchema,
  type XAmzTargetStartSchemaExtension,
} from "../models/xamz-target-start-schema-extension.js";
import {
  xAmzTargetUnshareDirectorySchema,
  type XAmzTargetUnshareDirectory,
} from "../models/xamz-target-unshare-directory.js";
import {
  xAmzTargetUpdateConditionalForwarderSchema,
  type XAmzTargetUpdateConditionalForwarder,
} from "../models/xamz-target-update-conditional-forwarder.js";
import {
  xAmzTargetUpdateDirectorySetupSchema,
  type XAmzTargetUpdateDirectorySetup,
} from "../models/xamz-target-update-directory-setup.js";
import {
  xAmzTargetUpdateNumberOfDomainControllersSchema,
  type XAmzTargetUpdateNumberOfDomainControllers,
} from "../models/xamz-target-update-number-of-domain-controllers.js";
import {
  xAmzTargetUpdateRadiusSchema,
  type XAmzTargetUpdateRadius,
} from "../models/xamz-target-update-radius.js";
import {
  xAmzTargetUpdateSettingsSchema,
  type XAmzTargetUpdateSettings,
} from "../models/xamz-target-update-settings.js";
import {
  xAmzTargetUpdateTrustSchema,
  type XAmzTargetUpdateTrust,
} from "../models/xamz-target-update-trust.js";
import {
  xAmzTargetVerifyTrustSchema,
  type XAmzTargetVerifyTrust,
} from "../models/xamz-target-verify-trust.js";
import type { Servers } from "../servers.js";

export class AwsDirectoryService {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Accept Shared Directory
   *
   * @remarks
   * Accepts a directory sharing request that was sent from the directory owner account.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.AcceptSharedDirectoryError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  acceptSharedDirectory(
    request: AwsDirectoryService.AcceptSharedDirectoryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.AcceptSharedDirectoryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AcceptSharedDirectory"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAwsDirectoryServiceAwsDirectoryServiceApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.AcceptSharedDirectoryError,
      },
      options,
    );
  }

  /**
   * Add Ip Routes
   *
   * @remarks
   * If the DNS server for your self-managed domain uses a publicly addressable IP address, you must
   * add a CIDR address block to correctly route traffic to and from your Microsoft AD on Amazon Web
   * Services. AddIpRoutes adds this address block. You can also use AddIpRoutes to facilitate
   * routing traffic that uses public IP ranges from your Microsoft AD on Amazon Web Services to a
   * peer VPC. Before you call AddIpRoutes, ensure that all of the required permissions have been
   * explicitly granted through a policy. For details about what permissions are required to run the
   * AddIpRoutes operation, see Directory Service API Permissions: Actions, Resources, and
   * Conditions Reference.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.AddIpRoutesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  addIpRoutes(
    request: AwsDirectoryService.AddIpRoutesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.AddIpRoutesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AddIpRoutes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAddIpRoutesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.AddIpRoutesError,
      },
      options,
    );
  }

  /**
   * Add Region
   *
   * @remarks
   * Adds two domain controllers in the specified Region for the specified directory.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.AddRegionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  addRegion(
    request: AwsDirectoryService.AddRegionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.AddRegionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AddRegion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAddRegionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.AddRegionError,
      },
      options,
    );
  }

  /**
   * Add Tags To Resource
   *
   * @remarks
   * Adds or overwrites one or more tags for the specified directory. Each directory can have a
   * maximum of 50 tags. Each tag consists of a key and optional value. Tag keys must be unique to
   * each resource.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.AddTagsToResourceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  addTagsToResource(
    request: AwsDirectoryService.AddTagsToResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.AddTagsToResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#AddTagsToResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetAddTagsToResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.AddTagsToResourceError,
      },
      options,
    );
  }

  /**
   * Cancel Schema Extension
   *
   * @remarks
   * Cancels an in-progress schema extension to a Microsoft AD directory. Once a schema extension
   * has started replicating to all domain controllers, the task can no longer be canceled. A schema
   * extension can be canceled during any of the following states; Initializing, CreatingSnapshot,
   * and UpdatingSchema.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.CancelSchemaExtensionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelSchemaExtension(
    request: AwsDirectoryService.CancelSchemaExtensionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.CancelSchemaExtensionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CancelSchemaExtension"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCancelSchemaExtensionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.CancelSchemaExtensionError,
      },
      options,
    );
  }

  /**
   * Connect Directory
   *
   * @remarks
   * Creates an AD Connector to connect to a self-managed directory. Before you call
   * ConnectDirectory, ensure that all of the required permissions have been explicitly granted
   * through a policy. For details about what permissions are required to run the ConnectDirectory
   * operation, see Directory Service API Permissions: Actions, Resources, and Conditions Reference.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.ConnectDirectoryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  connectDirectory(
    request: AwsDirectoryService.ConnectDirectoryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.ConnectDirectoryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ConnectDirectory"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetConnectDirectorySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.ConnectDirectoryError,
      },
      options,
    );
  }

  /**
   * Create Alias
   *
   * @remarks
   * Creates an alias for a directory and assigns the alias to the directory. The alias is used to
   * construct the access URL for the directory, such as http://.awsapps.com. After an alias has
   * been created, it cannot be deleted or reused, so this operation should only be used when
   * absolutely necessary.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.CreateAliasError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createAlias(
    request: AwsDirectoryService.CreateAliasRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.CreateAliasError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateAlias"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateAliasSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.CreateAliasError,
      },
      options,
    );
  }

  /**
   * Create Computer
   *
   * @remarks
   * Creates an Active Directory computer object in the specified directory.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.CreateComputerError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createComputer(
    request: AwsDirectoryService.CreateComputerRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.CreateComputerError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateComputer"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateComputerSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.CreateComputerError,
      },
      options,
    );
  }

  /**
   * Create Conditional Forwarder
   *
   * @remarks
   * Creates a conditional forwarder associated with your Amazon Web Services directory. Conditional
   * forwarders are required in order to set up a trust relationship with another domain. The
   * conditional forwarder points to the trusted domain.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.CreateConditionalForwarderError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createConditionalForwarder(
    request: AwsDirectoryService.CreateConditionalForwarderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.CreateConditionalForwarderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateConditionalForwarder"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateConditionalForwarderSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.CreateConditionalForwarderError,
      },
      options,
    );
  }

  /**
   * Create Directory
   *
   * @remarks
   * Creates a Simple AD directory. For more information, see Simple Active Directory in the
   * Directory Service Admin Guide. Before you call CreateDirectory, ensure that all of the required
   * permissions have been explicitly granted through a policy. For details about what permissions
   * are required to run the CreateDirectory operation, see Directory Service API Permissions:
   * Actions, Resources, and Conditions Reference.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.CreateDirectoryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createDirectory(
    request: AwsDirectoryService.CreateDirectoryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.CreateDirectoryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateDirectory"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateDirectorySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.CreateDirectoryError,
      },
      options,
    );
  }

  /**
   * Create Log Subscription
   *
   * @remarks
   * Creates a subscription to forward real-time Directory Service domain controller security logs
   * to the specified Amazon CloudWatch log group in your Amazon Web Services account.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.CreateLogSubscriptionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createLogSubscription(
    request: AwsDirectoryService.CreateLogSubscriptionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.CreateLogSubscriptionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateLogSubscription"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateLogSubscriptionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.CreateLogSubscriptionError,
      },
      options,
    );
  }

  /**
   * Create Microsoft AD
   *
   * @remarks
   * Creates a Microsoft AD directory in the Amazon Web Services Cloud. For more information, see
   * Managed Microsoft AD in the Directory Service Admin Guide. Before you call CreateMicrosoftAD,
   * ensure that all of the required permissions have been explicitly granted through a policy. For
   * details about what permissions are required to run the CreateMicrosoftAD operation, see
   * Directory Service API Permissions: Actions, Resources, and Conditions Reference.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.CreateMicrosoftAdError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createMicrosoftAd(
    request: AwsDirectoryService.CreateMicrosoftAdRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.CreateMicrosoftAdError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateMicrosoftAD"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateMicrosoftAdSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.CreateMicrosoftAdError,
      },
      options,
    );
  }

  /**
   * Create Snapshot
   *
   * @remarks
   * Creates a snapshot of a Simple AD or Microsoft AD directory in the Amazon Web Services cloud.
   * You cannot take snapshots of AD Connector directories.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.CreateSnapshotError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createSnapshot(
    request: AwsDirectoryService.CreateSnapshotRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.CreateSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateSnapshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateSnapshotSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.CreateSnapshotError,
      },
      options,
    );
  }

  /**
   * Create Trust
   *
   * @remarks
   * Directory Service for Microsoft Active Directory allows you to configure trust relationships.
   * For example, you can establish a trust between your Managed Microsoft AD directory, and your
   * existing self-managed Microsoft Active Directory. This would allow you to provide users and
   * groups access to resources in either domain, with a single set of credentials. This action
   * initiates the creation of the Amazon Web Services side of a trust relationship between an
   * Managed Microsoft AD directory and an external domain. You can create either a forest trust or
   * an external trust.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.CreateTrustError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createTrust(
    request: AwsDirectoryService.CreateTrustRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.CreateTrustError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#CreateTrust"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateTrustSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.CreateTrustError,
      },
      options,
    );
  }

  /**
   * Delete Conditional Forwarder
   *
   * @remarks
   * Deletes a conditional forwarder that has been set up for your Amazon Web Services directory.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.DeleteConditionalForwarderError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteConditionalForwarder(
    request: AwsDirectoryService.DeleteConditionalForwarderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.DeleteConditionalForwarderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteConditionalForwarder"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteConditionalForwarderSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.DeleteConditionalForwarderError,
      },
      options,
    );
  }

  /**
   * Delete Directory
   *
   * @remarks
   * Deletes an Directory Service directory. Before you call DeleteDirectory, ensure that all of the
   * required permissions have been explicitly granted through a policy. For details about what
   * permissions are required to run the DeleteDirectory operation, see Directory Service API
   * Permissions: Actions, Resources, and Conditions Reference.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.DeleteDirectoryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDirectory(
    request: AwsDirectoryService.DeleteDirectoryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.DeleteDirectoryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteDirectory"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteDirectorySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.DeleteDirectoryError,
      },
      options,
    );
  }

  /**
   * Delete Log Subscription
   *
   * @remarks
   * Deletes the specified log subscription.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.DeleteLogSubscriptionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteLogSubscription(
    request: AwsDirectoryService.DeleteLogSubscriptionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.DeleteLogSubscriptionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteLogSubscription"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteLogSubscriptionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.DeleteLogSubscriptionError,
      },
      options,
    );
  }

  /**
   * Delete Snapshot
   *
   * @remarks
   * Deletes a directory snapshot.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.DeleteSnapshotError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteSnapshot(
    request: AwsDirectoryService.DeleteSnapshotRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.DeleteSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteSnapshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteSnapshotSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.DeleteSnapshotError,
      },
      options,
    );
  }

  /**
   * Delete Trust
   *
   * @remarks
   * Deletes an existing trust relationship between your Managed Microsoft AD directory and an
   * external domain.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.DeleteTrustError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteTrust(
    request: AwsDirectoryService.DeleteTrustRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.DeleteTrustError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeleteTrust"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeleteTrustSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.DeleteTrustError,
      },
      options,
    );
  }

  /**
   * Deregister Certificate
   *
   * @remarks
   * Deletes from the system the certificate that was registered for secure LDAP or client
   * certificate authentication.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.DeregisterCertificateError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deregisterCertificate(
    request: AwsDirectoryService.DeregisterCertificateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.DeregisterCertificateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeregisterCertificate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeregisterCertificateSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.DeregisterCertificateError,
      },
      options,
    );
  }

  /**
   * Deregister Event Topic
   *
   * @remarks
   * Removes the specified directory as a publisher to the specified Amazon SNS topic.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.DeregisterEventTopicError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deregisterEventTopic(
    request: AwsDirectoryService.DeregisterEventTopicRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.DeregisterEventTopicError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DeregisterEventTopic"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDeregisterEventTopicSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.DeregisterEventTopicError,
      },
      options,
    );
  }

  /**
   * Describe Certificate
   *
   * @remarks
   * Displays information about the certificate registered for secure LDAP or client certificate
   * authentication.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.DescribeCertificateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeCertificate(
    request: AwsDirectoryService.DescribeCertificateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.DescribeCertificateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeCertificate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeCertificateSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.DescribeCertificateError,
      },
      options,
    );
  }

  /**
   * Describe Client Authentication Settings
   *
   * @remarks
   * Retrieves information about the type of client authentication for the specified directory, if
   * the type is specified. If no type is specified, information about all client authentication
   * types that are supported for the specified directory is retrieved. Currently, only SmartCard is
   * supported.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.DescribeClientAuthenticationSettingsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeClientAuthenticationSettings(
    request: AwsDirectoryService.DescribeClientAuthenticationSettingsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.DescribeClientAuthenticationSettingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeClientAuthenticationSettings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeClientAuthenticationSettingsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.DescribeClientAuthenticationSettingsError,
      },
      options,
    );
  }

  /**
   * Describe Conditional Forwarders
   *
   * @remarks
   * Obtains information about the conditional forwarders for this account. If no input parameters
   * are provided for RemoteDomainNames, this request describes all conditional forwarders for the
   * specified directory ID.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.DescribeConditionalForwardersError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeConditionalForwarders(
    request: AwsDirectoryService.DescribeConditionalForwardersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.DescribeConditionalForwardersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeConditionalForwarders"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeConditionalForwardersSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.DescribeConditionalForwardersError,
      },
      options,
    );
  }

  /**
   * Describe Directories
   *
   * @remarks
   * Obtains information about the directories that belong to this account. You can retrieve
   * information about specific directories by passing the directory identifiers in the DirectoryIds
   * parameter. Otherwise, all directories that belong to the current account are returned. This
   * operation supports pagination with the use of the NextToken request and response parameters. If
   * more results are available, the DescribeDirectoriesResult.NextToken member contains a token
   * that you pass in the next call to DescribeDirectories to retrieve the next set of items. You
   * can also specify a maximum number of return results with the Limit parameter.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.DescribeDirectoriesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDirectories(
    request: AwsDirectoryService.DescribeDirectoriesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.DescribeDirectoriesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeDirectories"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeDirectoriesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.DescribeDirectoriesError,
      },
      options,
    );
  }

  /**
   * Describe Domain Controllers
   *
   * @remarks
   * Provides information about any domain controllers in your directory.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.DescribeDomainControllersError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeDomainControllers(
    request: AwsDirectoryService.DescribeDomainControllersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.DescribeDomainControllersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeDomainControllers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeDomainControllersSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.DescribeDomainControllersError,
      },
      options,
    );
  }

  /**
   * Describe Event Topics
   *
   * @remarks
   * Obtains information about which Amazon SNS topics receive status messages from the specified
   * directory. If no input parameters are provided, such as DirectoryId or TopicName, this request
   * describes all of the associations in the account.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.DescribeEventTopicsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeEventTopics(
    request: AwsDirectoryService.DescribeEventTopicsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.DescribeEventTopicsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeEventTopics"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeEventTopicsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.DescribeEventTopicsError,
      },
      options,
    );
  }

  /**
   * Describe LDAPSSettings
   *
   * @remarks
   * Describes the status of LDAP security for the specified directory.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.DescribeLdapsSettingsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeLdapsSettings(
    request: AwsDirectoryService.DescribeLdapsSettingsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.DescribeLdapsSettingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeLDAPSSettings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeLdapsSettingsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.DescribeLdapsSettingsError,
      },
      options,
    );
  }

  /**
   * Describe Regions
   *
   * @remarks
   * Provides information about the Regions that are configured for multi-Region replication.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.DescribeRegionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeRegions(
    request: AwsDirectoryService.DescribeRegionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.DescribeRegionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeRegions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeRegionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.DescribeRegionsError,
      },
      options,
    );
  }

  /**
   * Describe Settings
   *
   * @remarks
   * Retrieves information about the configurable settings for the specified directory.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.DescribeSettingsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeSettings(
    request: AwsDirectoryService.DescribeSettingsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.DescribeSettingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeSettings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeSettingsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.DescribeSettingsError,
      },
      options,
    );
  }

  /**
   * Describe Shared Directories
   *
   * @remarks
   * Returns the shared directories in your account.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.DescribeSharedDirectoriesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeSharedDirectories(
    request: AwsDirectoryService.DescribeSharedDirectoriesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.DescribeSharedDirectoriesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeSharedDirectories"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeSharedDirectoriesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.DescribeSharedDirectoriesError,
      },
      options,
    );
  }

  /**
   * Describe Snapshots
   *
   * @remarks
   * Obtains information about the directory snapshots that belong to this account. This operation
   * supports pagination with the use of the NextToken request and response parameters. If more
   * results are available, the DescribeSnapshots.NextToken member contains a token that you pass in
   * the next call to DescribeSnapshots to retrieve the next set of items. You can also specify a
   * maximum number of return results with the Limit parameter.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.DescribeSnapshotsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeSnapshots(
    request: AwsDirectoryService.DescribeSnapshotsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.DescribeSnapshotsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeSnapshots"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeSnapshotsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.DescribeSnapshotsError,
      },
      options,
    );
  }

  /**
   * Describe Trusts
   *
   * @remarks
   * Obtains information about the trust relationships for this account. If no input parameters are
   * provided, such as DirectoryId or TrustIds, this request describes all the trust relationships
   * belonging to the account.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.DescribeTrustsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeTrusts(
    request: AwsDirectoryService.DescribeTrustsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.DescribeTrustsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeTrusts"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeTrustsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.DescribeTrustsError,
      },
      options,
    );
  }

  /**
   * Describe Update Directory
   *
   * @remarks
   * Describes the updates of a directory for a particular update type.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.DescribeUpdateDirectoryError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeUpdateDirectory(
    request: AwsDirectoryService.DescribeUpdateDirectoryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.DescribeUpdateDirectoryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DescribeUpdateDirectory"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeUpdateDirectorySchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.DescribeUpdateDirectoryError,
      },
      options,
    );
  }

  /**
   * Disable Client Authentication
   *
   * @remarks
   * Disables alternative client authentication methods for the specified directory.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.DisableClientAuthenticationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disableClientAuthentication(
    request: AwsDirectoryService.DisableClientAuthenticationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.DisableClientAuthenticationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DisableClientAuthentication"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDisableClientAuthenticationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.DisableClientAuthenticationError,
      },
      options,
    );
  }

  /**
   * Disable LDAPS
   *
   * @remarks
   * Deactivates LDAP secure calls for the specified directory.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.DisableLdapsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disableLdaps(
    request: AwsDirectoryService.DisableLdapsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.DisableLdapsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DisableLDAPS"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDisableLdapsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.DisableLdapsError,
      },
      options,
    );
  }

  /**
   * Disable Radius
   *
   * @remarks
   * Disables multi-factor authentication (MFA) with the Remote Authentication Dial In User Service
   * (RADIUS) server for an AD Connector or Microsoft AD directory.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.DisableRadiusError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disableRadius(
    request: AwsDirectoryService.DisableRadiusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.DisableRadiusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DisableRadius"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDisableRadiusSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.DisableRadiusError,
      },
      options,
    );
  }

  /**
   * Disable Sso
   *
   * @remarks
   * Disables single-sign on for a directory.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.DisableSsoError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disableSso(
    request: AwsDirectoryService.DisableSsoRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.DisableSsoError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#DisableSso"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDisableSsoSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.DisableSsoError,
      },
      options,
    );
  }

  /**
   * Enable Client Authentication
   *
   * @remarks
   * Enables alternative client authentication methods for the specified directory.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.EnableClientAuthenticationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  enableClientAuthentication(
    request: AwsDirectoryService.EnableClientAuthenticationRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.EnableClientAuthenticationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#EnableClientAuthentication"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetEnableClientAuthenticationSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.EnableClientAuthenticationError,
      },
      options,
    );
  }

  /**
   * Enable LDAPS
   *
   * @remarks
   * Activates the switch for the specific directory to always use LDAP secure calls.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.EnableLdapsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  enableLdaps(
    request: AwsDirectoryService.EnableLdapsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.EnableLdapsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#EnableLDAPS"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetEnableLdapsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.EnableLdapsError,
      },
      options,
    );
  }

  /**
   * Enable Radius
   *
   * @remarks
   * Enables multi-factor authentication (MFA) with the Remote Authentication Dial In User Service
   * (RADIUS) server for an AD Connector or Microsoft AD directory.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.EnableRadiusError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  enableRadius(
    request: AwsDirectoryService.EnableRadiusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.EnableRadiusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#EnableRadius"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetEnableRadiusSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.EnableRadiusError,
      },
      options,
    );
  }

  /**
   * Enable Sso
   *
   * @remarks
   * Enables single sign-on for a directory. Single sign-on allows users in your directory to access
   * certain Amazon Web Services services from a computer joined to the directory without having to
   * enter their credentials separately.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.EnableSsoError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  enableSso(
    request: AwsDirectoryService.EnableSsoRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.EnableSsoError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#EnableSso"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetEnableSsoSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.EnableSsoError,
      },
      options,
    );
  }

  /**
   * Get Directory Limits
   *
   * @remarks
   * Obtains directory limit information for the current Region.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.GetDirectoryLimitsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDirectoryLimits(
    request: AwsDirectoryService.GetDirectoryLimitsRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.GetDirectoryLimitsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetDirectoryLimits"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetDirectoryLimitsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.GetDirectoryLimitsError,
      },
      options,
    );
  }

  /**
   * Get Snapshot Limits
   *
   * @remarks
   * Obtains the manual snapshot limits for a directory.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.GetSnapshotLimitsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getSnapshotLimits(
    request: AwsDirectoryService.GetSnapshotLimitsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.GetSnapshotLimitsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#GetSnapshotLimits"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetSnapshotLimitsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.GetSnapshotLimitsError,
      },
      options,
    );
  }

  /**
   * List Certificates
   *
   * @remarks
   * For the specified directory, lists all the certificates registered for a secure LDAP or client
   * certificate authentication.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.ListCertificatesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listCertificates(
    request: AwsDirectoryService.ListCertificatesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.ListCertificatesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListCertificates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListCertificatesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.ListCertificatesError,
      },
      options,
    );
  }

  /**
   * List Ip Routes
   *
   * @remarks
   * Lists the address blocks that you have added to a directory.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.ListIpRoutesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listIpRoutes(
    request: AwsDirectoryService.ListIpRoutesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.ListIpRoutesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListIpRoutes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListIpRoutesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.ListIpRoutesError,
      },
      options,
    );
  }

  /**
   * List Log Subscriptions
   *
   * @remarks
   * Lists the active log subscriptions for the Amazon Web Services account.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.ListLogSubscriptionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listLogSubscriptions(
    request: AwsDirectoryService.ListLogSubscriptionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.ListLogSubscriptionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListLogSubscriptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListLogSubscriptionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.ListLogSubscriptionsError,
      },
      options,
    );
  }

  /**
   * List Schema Extensions
   *
   * @remarks
   * Lists all schema extensions applied to a Microsoft AD Directory.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.ListSchemaExtensionsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listSchemaExtensions(
    request: AwsDirectoryService.ListSchemaExtensionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.ListSchemaExtensionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListSchemaExtensions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListSchemaExtensionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.ListSchemaExtensionsError,
      },
      options,
    );
  }

  /**
   * List Tags For Resource
   *
   * @remarks
   * Lists all tags on a directory.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.ListTagsForResourceError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listTagsForResource(
    request: AwsDirectoryService.ListTagsForResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.ListTagsForResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ListTagsForResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListTagsForResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.ListTagsForResourceError,
      },
      options,
    );
  }

  /**
   * Register Certificate
   *
   * @remarks
   * Registers a certificate for a secure LDAP or client certificate authentication.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.RegisterCertificateError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  registerCertificate(
    request: AwsDirectoryService.RegisterCertificateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.RegisterCertificateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RegisterCertificate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRegisterCertificateSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.RegisterCertificateError,
      },
      options,
    );
  }

  /**
   * Register Event Topic
   *
   * @remarks
   * Associates a directory with an Amazon SNS topic. This establishes the directory as a publisher
   * to the specified Amazon SNS topic. You can then receive email or text (SMS) messages when the
   * status of your directory changes. You get notified if your directory goes from an Active status
   * to an Impaired or Inoperable status. You also receive a notification when the directory returns
   * to an Active status.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.RegisterEventTopicError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  registerEventTopic(
    request: AwsDirectoryService.RegisterEventTopicRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.RegisterEventTopicError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RegisterEventTopic"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRegisterEventTopicSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.RegisterEventTopicError,
      },
      options,
    );
  }

  /**
   * Reject Shared Directory
   *
   * @remarks
   * Rejects a directory sharing request that was sent from the directory owner account.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.RejectSharedDirectoryError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  rejectSharedDirectory(
    request: AwsDirectoryService.RejectSharedDirectoryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.RejectSharedDirectoryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RejectSharedDirectory"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRejectSharedDirectorySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.RejectSharedDirectoryError,
      },
      options,
    );
  }

  /**
   * Remove Ip Routes
   *
   * @remarks
   * Removes IP address blocks from a directory.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.RemoveIpRoutesError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  removeIpRoutes(
    request: AwsDirectoryService.RemoveIpRoutesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.RemoveIpRoutesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RemoveIpRoutes"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRemoveIpRoutesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.RemoveIpRoutesError,
      },
      options,
    );
  }

  /**
   * Remove Region
   *
   * @remarks
   * Stops all replication and removes the domain controllers from the specified Region. You cannot
   * remove the primary Region with this operation. Instead, use the DeleteDirectory API.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.RemoveRegionError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  removeRegion(
    request: AwsDirectoryService.RemoveRegionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.RemoveRegionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RemoveRegion"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRemoveRegionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.RemoveRegionError,
      },
      options,
    );
  }

  /**
   * Remove Tags From Resource
   *
   * @remarks
   * Removes tags from a directory.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.RemoveTagsFromResourceError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  removeTagsFromResource(
    request: AwsDirectoryService.RemoveTagsFromResourceRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.RemoveTagsFromResourceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RemoveTagsFromResource"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRemoveTagsFromResourceSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.RemoveTagsFromResourceError,
      },
      options,
    );
  }

  /**
   * Reset User Password
   *
   * @remarks
   * Resets the password for any user in your Managed Microsoft AD or Simple AD directory. Disabled
   * users will become enabled and can be authenticated following the API call. You can reset the
   * password for any user in your directory with the following exceptions: For Simple AD, you
   * cannot reset the password for any user that is a member of either the Domain Admins or
   * Enterprise Admins group except for the administrator user. For Managed Microsoft AD, you can
   * only reset the password for a user that is in an OU based off of the NetBIOS name that you
   * typed when you created your directory. For example, you cannot reset the password for a user in
   * the Amazon Web Services Reserved OU. For more information about the OU structure for an Managed
   * Microsoft AD directory, see What Gets Created in the Directory Service Administration Guide.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.ResetUserPasswordError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  resetUserPassword(
    request: AwsDirectoryService.ResetUserPasswordRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.ResetUserPasswordError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ResetUserPassword"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetResetUserPasswordSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.ResetUserPasswordError,
      },
      options,
    );
  }

  /**
   * Restore From Snapshot
   *
   * @remarks
   * Restores a directory using an existing directory snapshot. When you restore a directory from a
   * snapshot, any changes made to the directory after the snapshot date are overwritten. This
   * action returns as soon as the restore operation is initiated. You can monitor the progress of
   * the restore operation by calling the DescribeDirectories operation with the directory
   * identifier. When the DirectoryDescription.Stage value changes to Active, the restore operation
   * is complete.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.RestoreFromSnapshotError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  restoreFromSnapshot(
    request: AwsDirectoryService.RestoreFromSnapshotRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.RestoreFromSnapshotError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#RestoreFromSnapshot"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetRestoreFromSnapshotSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.RestoreFromSnapshotError,
      },
      options,
    );
  }

  /**
   * Share Directory
   *
   * @remarks
   * Shares a specified directory (DirectoryId) in your Amazon Web Services account (directory
   * owner) with another Amazon Web Services account (directory consumer). With this operation you
   * can use your directory from any Amazon Web Services account and from any Amazon VPC within an
   * Amazon Web Services Region. When you share your Managed Microsoft AD directory, Directory
   * Service creates a shared directory in the directory consumer account. This shared directory
   * contains the metadata to provide access to the directory within the directory owner account.
   * The shared directory is visible in all VPCs in the directory consumer account. The ShareMethod
   * parameter determines whether the specified directory can be shared between Amazon Web Services
   * accounts inside the same Amazon Web Services organization (ORGANIZATIONS). It also determines
   * whether you can share the directory with any other Amazon Web Services account either inside or
   * outside of the organization (HANDSHAKE). The ShareNotes parameter is only used when HANDSHAKE
   * is called, which sends a directory sharing request to the directory consumer.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.ShareDirectoryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  shareDirectory(
    request: AwsDirectoryService.ShareDirectoryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.ShareDirectoryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#ShareDirectory"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetShareDirectorySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.ShareDirectoryError,
      },
      options,
    );
  }

  /**
   * Start Schema Extension
   *
   * @remarks
   * Applies a schema extension to a Microsoft AD directory.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.StartSchemaExtensionError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startSchemaExtension(
    request: AwsDirectoryService.StartSchemaExtensionRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.StartSchemaExtensionError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#StartSchemaExtension"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartSchemaExtensionSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.StartSchemaExtensionError,
      },
      options,
    );
  }

  /**
   * Unshare Directory
   *
   * @remarks
   * Stops the directory sharing between the directory owner and consumer accounts.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.UnshareDirectoryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  unshareDirectory(
    request: AwsDirectoryService.UnshareDirectoryRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.UnshareDirectoryError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UnshareDirectory"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUnshareDirectorySchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.UnshareDirectoryError,
      },
      options,
    );
  }

  /**
   * Update Conditional Forwarder
   *
   * @remarks
   * Updates a conditional forwarder that has been set up for your Amazon Web Services directory.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.UpdateConditionalForwarderError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateConditionalForwarder(
    request: AwsDirectoryService.UpdateConditionalForwarderRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.UpdateConditionalForwarderError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateConditionalForwarder"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateConditionalForwarderSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.UpdateConditionalForwarderError,
      },
      options,
    );
  }

  /**
   * Update Directory Setup
   *
   * @remarks
   * Updates directory configuration for the specified update type.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.UpdateDirectorySetupError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateDirectorySetup(
    request: AwsDirectoryService.UpdateDirectorySetupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.UpdateDirectorySetupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateDirectorySetup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateDirectorySetupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.UpdateDirectorySetupError,
      },
      options,
    );
  }

  /**
   * Update Number Of Domain Controllers
   *
   * @remarks
   * Adds or removes domain controllers to or from the directory. Based on the difference between
   * current value and new value (provided through this API call), domain controllers will be added
   * or removed. It may take up to 45 minutes for any new domain controllers to become fully active
   * once the requested number of domain controllers is updated. During this time, you cannot make
   * another update request.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.UpdateNumberOfDomainControllersError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateNumberOfDomainControllers(
    request: AwsDirectoryService.UpdateNumberOfDomainControllersRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.UpdateNumberOfDomainControllersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateNumberOfDomainControllers"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetUpdateNumberOfDomainControllersSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.UpdateNumberOfDomainControllersError,
      },
      options,
    );
  }

  /**
   * Update Radius
   *
   * @remarks
   * Updates the Remote Authentication Dial In User Service (RADIUS) server information for an AD
   * Connector or Microsoft AD directory.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.UpdateRadiusError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateRadius(
    request: AwsDirectoryService.UpdateRadiusRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.UpdateRadiusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateRadius"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateRadiusSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.UpdateRadiusError,
      },
      options,
    );
  }

  /**
   * Update Settings
   *
   * @remarks
   * Updates the configurable settings for the specified directory.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.UpdateSettingsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateSettings(
    request: AwsDirectoryService.UpdateSettingsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.UpdateSettingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateSettings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateSettingsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.UpdateSettingsError,
      },
      options,
    );
  }

  /**
   * Update Trust
   *
   * @remarks
   * Updates the trust that has been set up between your Managed Microsoft AD directory and an
   * self-managed Active Directory.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.UpdateTrustError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateTrust(
    request: AwsDirectoryService.UpdateTrustRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.UpdateTrustError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#UpdateTrust"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUpdateTrustSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.UpdateTrustError,
      },
      options,
    );
  }

  /**
   * Verify Trust
   *
   * @remarks
   * Directory Service for Microsoft Active Directory allows you to configure and verify trust
   * relationships. This action verifies a trust relationship between your Managed Microsoft AD
   * directory and an external domain.
   *
   * @returns Success
   *
   * @throws {@link AwsDirectoryService.VerifyTrustError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonDirectoryServiceError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  verifyTrust(
    request: AwsDirectoryService.VerifyTrustRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AwsDirectoryService.VerifyTrustError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/#VerifyTrust"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetVerifyTrustSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AwsDirectoryService.VerifyTrustError,
      },
      options,
    );
  }
}

export namespace AwsDirectoryService {
  export type AcceptSharedDirectoryRequestParams = {
    xAmzTarget: XAmzTargetAwsDirectoryServiceAwsDirectoryServiceApi;
  };

  export class AcceptSharedDirectoryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AcceptSharedDirectoryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AddIpRoutesRequestParams = {
    xAmzTarget: XAmzTargetAddIpRoutes;
  };

  export class AddIpRoutesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AddIpRoutesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AddRegionRequestParams = {
    xAmzTarget: XAmzTargetAddRegion;
  };

  export class AddRegionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AddRegionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type AddTagsToResourceRequestParams = {
    xAmzTarget: XAmzTargetAddTagsToResource;
  };

  export class AddTagsToResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<AddTagsToResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CancelSchemaExtensionRequestParams = {
    xAmzTarget: XAmzTargetCancelSchemaExtension;
  };

  export class CancelSchemaExtensionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CancelSchemaExtensionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ConnectDirectoryRequestParams = {
    xAmzTarget: XAmzTargetConnectDirectory;
  };

  export class ConnectDirectoryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ConnectDirectoryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateAliasRequestParams = {
    xAmzTarget: XAmzTargetCreateAlias;
  };

  export class CreateAliasError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateAliasError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateComputerRequestParams = {
    xAmzTarget: XAmzTargetCreateComputer;
  };

  export class CreateComputerError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateComputerError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateConditionalForwarderRequestParams = {
    xAmzTarget: XAmzTargetCreateConditionalForwarder;
  };

  export class CreateConditionalForwarderError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateConditionalForwarderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateDirectoryRequestParams = {
    xAmzTarget: XAmzTargetCreateDirectory;
  };

  export class CreateDirectoryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateDirectoryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateLogSubscriptionRequestParams = {
    xAmzTarget: XAmzTargetCreateLogSubscription;
  };

  export class CreateLogSubscriptionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateLogSubscriptionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateMicrosoftAdRequestParams = {
    xAmzTarget: XAmzTargetCreateMicrosoftAd;
  };

  export class CreateMicrosoftAdError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateMicrosoftAdError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateSnapshotRequestParams = {
    xAmzTarget: XAmzTargetCreateSnapshot;
  };

  export class CreateSnapshotError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateSnapshotError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type CreateTrustRequestParams = {
    xAmzTarget: XAmzTargetCreateTrust;
  };

  export class CreateTrustError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<CreateTrustError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteConditionalForwarderRequestParams = {
    xAmzTarget: XAmzTargetDeleteConditionalForwarder;
  };

  export class DeleteConditionalForwarderError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteConditionalForwarderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteDirectoryRequestParams = {
    xAmzTarget: XAmzTargetDeleteDirectory;
  };

  export class DeleteDirectoryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDirectoryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteLogSubscriptionRequestParams = {
    xAmzTarget: XAmzTargetDeleteLogSubscription;
  };

  export class DeleteLogSubscriptionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteLogSubscriptionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteSnapshotRequestParams = {
    xAmzTarget: XAmzTargetDeleteSnapshot;
  };

  export class DeleteSnapshotError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteSnapshotError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeleteTrustRequestParams = {
    xAmzTarget: XAmzTargetDeleteTrust;
  };

  export class DeleteTrustError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeleteTrustError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeregisterCertificateRequestParams = {
    xAmzTarget: XAmzTargetDeregisterCertificate;
  };

  export class DeregisterCertificateError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeregisterCertificateError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DeregisterEventTopicRequestParams = {
    xAmzTarget: XAmzTargetDeregisterEventTopic;
  };

  export class DeregisterEventTopicError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DeregisterEventTopicError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeCertificateRequestParams = {
    xAmzTarget: XAmzTargetDescribeCertificate;
  };

  export class DescribeCertificateError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeCertificateError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeClientAuthenticationSettingsRequestParams = {
    xAmzTarget: XAmzTargetDescribeClientAuthenticationSettings;
  };

  export class DescribeClientAuthenticationSettingsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeClientAuthenticationSettingsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeConditionalForwardersRequestParams = {
    xAmzTarget: XAmzTargetDescribeConditionalForwarders;
  };

  export class DescribeConditionalForwardersError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeConditionalForwardersError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDirectoriesRequestParams = {
    xAmzTarget: XAmzTargetDescribeDirectories;
  };

  export class DescribeDirectoriesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDirectoriesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeDomainControllersRequestParams = {
    xAmzTarget: XAmzTargetDescribeDomainControllers;
  };

  export class DescribeDomainControllersError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeDomainControllersError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeEventTopicsRequestParams = {
    xAmzTarget: XAmzTargetDescribeEventTopics;
  };

  export class DescribeEventTopicsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeEventTopicsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeLdapsSettingsRequestParams = {
    xAmzTarget: XAmzTargetDescribeLdapsSettings;
  };

  export class DescribeLdapsSettingsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeLdapsSettingsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeRegionsRequestParams = {
    xAmzTarget: XAmzTargetDescribeRegions;
  };

  export class DescribeRegionsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeRegionsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeSettingsRequestParams = {
    xAmzTarget: XAmzTargetDescribeSettings;
  };

  export class DescribeSettingsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeSettingsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeSharedDirectoriesRequestParams = {
    xAmzTarget: XAmzTargetDescribeSharedDirectories;
  };

  export class DescribeSharedDirectoriesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeSharedDirectoriesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeSnapshotsRequestParams = {
    xAmzTarget: XAmzTargetDescribeSnapshots;
  };

  export class DescribeSnapshotsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeSnapshotsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeTrustsRequestParams = {
    xAmzTarget: XAmzTargetDescribeTrusts;
  };

  export class DescribeTrustsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeTrustsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeUpdateDirectoryRequestParams = {
    xAmzTarget: XAmzTargetDescribeUpdateDirectory;
  };

  export class DescribeUpdateDirectoryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeUpdateDirectoryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DisableClientAuthenticationRequestParams = {
    xAmzTarget: XAmzTargetDisableClientAuthentication;
  };

  export class DisableClientAuthenticationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DisableClientAuthenticationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DisableLdapsRequestParams = {
    xAmzTarget: XAmzTargetDisableLdaps;
  };

  export class DisableLdapsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DisableLdapsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DisableRadiusRequestParams = {
    xAmzTarget: XAmzTargetDisableRadius;
  };

  export class DisableRadiusError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DisableRadiusError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DisableSsoRequestParams = {
    xAmzTarget: XAmzTargetDisableSso;
  };

  export class DisableSsoError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DisableSsoError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type EnableClientAuthenticationRequestParams = {
    xAmzTarget: XAmzTargetEnableClientAuthentication;
  };

  export class EnableClientAuthenticationError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<EnableClientAuthenticationError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type EnableLdapsRequestParams = {
    xAmzTarget: XAmzTargetEnableLdaps;
  };

  export class EnableLdapsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<EnableLdapsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type EnableRadiusRequestParams = {
    xAmzTarget: XAmzTargetEnableRadius;
  };

  export class EnableRadiusError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<EnableRadiusError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type EnableSsoRequestParams = {
    xAmzTarget: XAmzTargetEnableSso;
  };

  export class EnableSsoError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<EnableSsoError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetDirectoryLimitsRequest = {
    xAmzTarget: XAmzTargetGetDirectoryLimits;
  };

  export class GetDirectoryLimitsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetDirectoryLimitsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type GetSnapshotLimitsRequestParams = {
    xAmzTarget: XAmzTargetGetSnapshotLimits;
  };

  export class GetSnapshotLimitsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<GetSnapshotLimitsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListCertificatesRequestParams = {
    xAmzTarget: XAmzTargetListCertificates;
  };

  export class ListCertificatesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListCertificatesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListIpRoutesRequestParams = {
    xAmzTarget: XAmzTargetListIpRoutes;
  };

  export class ListIpRoutesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListIpRoutesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListLogSubscriptionsRequestParams = {
    xAmzTarget: XAmzTargetListLogSubscriptions;
  };

  export class ListLogSubscriptionsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListLogSubscriptionsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListSchemaExtensionsRequestParams = {
    xAmzTarget: XAmzTargetListSchemaExtensions;
  };

  export class ListSchemaExtensionsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListSchemaExtensionsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ListTagsForResourceRequestParams = {
    xAmzTarget: XAmzTargetListTagsForResource;
  };

  export class ListTagsForResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ListTagsForResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type RegisterCertificateRequestParams = {
    xAmzTarget: XAmzTargetRegisterCertificate;
  };

  export class RegisterCertificateError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RegisterCertificateError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type RegisterEventTopicRequestParams = {
    xAmzTarget: XAmzTargetRegisterEventTopic;
  };

  export class RegisterEventTopicError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RegisterEventTopicError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type RejectSharedDirectoryRequestParams = {
    xAmzTarget: XAmzTargetRejectSharedDirectory;
  };

  export class RejectSharedDirectoryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RejectSharedDirectoryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type RemoveIpRoutesRequestParams = {
    xAmzTarget: XAmzTargetRemoveIpRoutes;
  };

  export class RemoveIpRoutesError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RemoveIpRoutesError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type RemoveRegionRequestParams = {
    xAmzTarget: XAmzTargetRemoveRegion;
  };

  export class RemoveRegionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RemoveRegionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type RemoveTagsFromResourceRequestParams = {
    xAmzTarget: XAmzTargetRemoveTagsFromResource;
  };

  export class RemoveTagsFromResourceError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RemoveTagsFromResourceError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ResetUserPasswordRequestParams = {
    xAmzTarget: XAmzTargetResetUserPassword;
  };

  export class ResetUserPasswordError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ResetUserPasswordError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type RestoreFromSnapshotRequestParams = {
    xAmzTarget: XAmzTargetRestoreFromSnapshot;
  };

  export class RestoreFromSnapshotError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<RestoreFromSnapshotError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type ShareDirectoryRequestParams = {
    xAmzTarget: XAmzTargetShareDirectory;
  };

  export class ShareDirectoryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<ShareDirectoryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type StartSchemaExtensionRequestParams = {
    xAmzTarget: XAmzTargetStartSchemaExtension;
  };

  export class StartSchemaExtensionError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<StartSchemaExtensionError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UnshareDirectoryRequestParams = {
    xAmzTarget: XAmzTargetUnshareDirectory;
  };

  export class UnshareDirectoryError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UnshareDirectoryError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateConditionalForwarderRequestParams = {
    xAmzTarget: XAmzTargetUpdateConditionalForwarder;
  };

  export class UpdateConditionalForwarderError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateConditionalForwarderError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateDirectorySetupRequestParams = {
    xAmzTarget: XAmzTargetUpdateDirectorySetup;
  };

  export class UpdateDirectorySetupError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDirectorySetupError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateNumberOfDomainControllersRequestParams = {
    xAmzTarget: XAmzTargetUpdateNumberOfDomainControllers;
  };

  export class UpdateNumberOfDomainControllersError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateNumberOfDomainControllersError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateRadiusRequestParams = {
    xAmzTarget: XAmzTargetUpdateRadius;
  };

  export class UpdateRadiusError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateRadiusError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateSettingsRequestParams = {
    xAmzTarget: XAmzTargetUpdateSettings;
  };

  export class UpdateSettingsError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateSettingsError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type UpdateTrustRequestParams = {
    xAmzTarget: XAmzTargetUpdateTrust;
  };

  export class UpdateTrustError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<UpdateTrustError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type VerifyTrustRequestParams = {
    xAmzTarget: XAmzTargetVerifyTrust;
  };

  export class VerifyTrustError extends ApiError {
    declare readonly payload: Declared<"error400", undefined> | Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<VerifyTrustError> = [
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }
}
