<!-- Generated file — do not edit; regenerated with the SDK. -->

# AwsDirectoryService — operations

Accessor: `client.awsDirectoryService` · Source: `src/resources/aws-directory-service.ts` · 67 operations · Request and error types: namespace `AwsDirectoryService`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-directory-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### acceptSharedDirectory

- **Signature**: `acceptSharedDirectory(request: AwsDirectoryService.AcceptSharedDirectoryRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.AcceptSharedDirectoryError>`
- **Wire**: `POST /#AcceptSharedDirectory`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.AcceptSharedDirectoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.AcceptSharedDirectoryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsDirectoryServiceAwsDirectoryServiceApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsDirectoryServiceAwsDirectoryServiceApi` | `xAmzTargetAwsDirectoryServiceAwsDirectoryServiceApiSchema` | `src/models/xamz-target-aws-directory-service-aws-directory-service-api.ts` |

### addIpRoutes

- **Signature**: `addIpRoutes(request: AwsDirectoryService.AddIpRoutesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.AddIpRoutesError>`
- **Wire**: `POST /#AddIpRoutes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.AddIpRoutesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.AddIpRoutesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAddIpRoutes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAddIpRoutes` | `xAmzTargetAddIpRoutesSchema` | `src/models/xamz-target-add-ip-routes.ts` |

### addRegion

- **Signature**: `addRegion(request: AwsDirectoryService.AddRegionRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.AddRegionError>`
- **Wire**: `POST /#AddRegion`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.AddRegionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.AddRegionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAddRegion` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAddRegion` | `xAmzTargetAddRegionSchema` | `src/models/xamz-target-add-region.ts` |

### addTagsToResource

- **Signature**: `addTagsToResource(request: AwsDirectoryService.AddTagsToResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.AddTagsToResourceError>`
- **Wire**: `POST /#AddTagsToResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.AddTagsToResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.AddTagsToResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAddTagsToResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAddTagsToResource` | `xAmzTargetAddTagsToResourceSchema` | `src/models/xamz-target-add-tags-to-resource.ts` |

### cancelSchemaExtension

- **Signature**: `cancelSchemaExtension(request: AwsDirectoryService.CancelSchemaExtensionRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.CancelSchemaExtensionError>`
- **Wire**: `POST /#CancelSchemaExtension`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.CancelSchemaExtensionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.CancelSchemaExtensionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCancelSchemaExtension` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCancelSchemaExtension` | `xAmzTargetCancelSchemaExtensionSchema` | `src/models/xamz-target-cancel-schema-extension.ts` |

### connectDirectory

- **Signature**: `connectDirectory(request: AwsDirectoryService.ConnectDirectoryRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.ConnectDirectoryError>`
- **Wire**: `POST /#ConnectDirectory`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.ConnectDirectoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.ConnectDirectoryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetConnectDirectory` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetConnectDirectory` | `xAmzTargetConnectDirectorySchema` | `src/models/xamz-target-connect-directory.ts` |

### createAlias

- **Signature**: `createAlias(request: AwsDirectoryService.CreateAliasRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.CreateAliasError>`
- **Wire**: `POST /#CreateAlias`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.CreateAliasError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.CreateAliasRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateAlias` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateAlias` | `xAmzTargetCreateAliasSchema` | `src/models/xamz-target-create-alias.ts` |

### createComputer

- **Signature**: `createComputer(request: AwsDirectoryService.CreateComputerRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.CreateComputerError>`
- **Wire**: `POST /#CreateComputer`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.CreateComputerError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.CreateComputerRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateComputer` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateComputer` | `xAmzTargetCreateComputerSchema` | `src/models/xamz-target-create-computer.ts` |

### createConditionalForwarder

- **Signature**: `createConditionalForwarder(request: AwsDirectoryService.CreateConditionalForwarderRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.CreateConditionalForwarderError>`
- **Wire**: `POST /#CreateConditionalForwarder`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.CreateConditionalForwarderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.CreateConditionalForwarderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateConditionalForwarder` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateConditionalForwarder` | `xAmzTargetCreateConditionalForwarderSchema` | `src/models/xamz-target-create-conditional-forwarder.ts` |

### createDirectory

- **Signature**: `createDirectory(request: AwsDirectoryService.CreateDirectoryRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.CreateDirectoryError>`
- **Wire**: `POST /#CreateDirectory`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.CreateDirectoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.CreateDirectoryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateDirectory` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateDirectory` | `xAmzTargetCreateDirectorySchema` | `src/models/xamz-target-create-directory.ts` |

### createLogSubscription

- **Signature**: `createLogSubscription(request: AwsDirectoryService.CreateLogSubscriptionRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.CreateLogSubscriptionError>`
- **Wire**: `POST /#CreateLogSubscription`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.CreateLogSubscriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.CreateLogSubscriptionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateLogSubscription` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateLogSubscription` | `xAmzTargetCreateLogSubscriptionSchema` | `src/models/xamz-target-create-log-subscription.ts` |

### createMicrosoftAd

- **Signature**: `createMicrosoftAd(request: AwsDirectoryService.CreateMicrosoftAdRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.CreateMicrosoftAdError>`
- **Wire**: `POST /#CreateMicrosoftAD`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.CreateMicrosoftAdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.CreateMicrosoftAdRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateMicrosoftAd` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateMicrosoftAd` | `xAmzTargetCreateMicrosoftAdSchema` | `src/models/xamz-target-create-microsoft-ad.ts` |

### createSnapshot

- **Signature**: `createSnapshot(request: AwsDirectoryService.CreateSnapshotRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.CreateSnapshotError>`
- **Wire**: `POST /#CreateSnapshot`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.CreateSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.CreateSnapshotRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateSnapshot` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateSnapshot` | `xAmzTargetCreateSnapshotSchema` | `src/models/xamz-target-create-snapshot.ts` |

### createTrust

- **Signature**: `createTrust(request: AwsDirectoryService.CreateTrustRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.CreateTrustError>`
- **Wire**: `POST /#CreateTrust`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.CreateTrustError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.CreateTrustRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateTrust` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateTrust` | `xAmzTargetCreateTrustSchema` | `src/models/xamz-target-create-trust.ts` |

### deleteConditionalForwarder

- **Signature**: `deleteConditionalForwarder(request: AwsDirectoryService.DeleteConditionalForwarderRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.DeleteConditionalForwarderError>`
- **Wire**: `POST /#DeleteConditionalForwarder`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.DeleteConditionalForwarderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.DeleteConditionalForwarderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteConditionalForwarder` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteConditionalForwarder` | `xAmzTargetDeleteConditionalForwarderSchema` | `src/models/xamz-target-delete-conditional-forwarder.ts` |

### deleteDirectory

- **Signature**: `deleteDirectory(request: AwsDirectoryService.DeleteDirectoryRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.DeleteDirectoryError>`
- **Wire**: `POST /#DeleteDirectory`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.DeleteDirectoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.DeleteDirectoryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteDirectory` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteDirectory` | `xAmzTargetDeleteDirectorySchema` | `src/models/xamz-target-delete-directory.ts` |

### deleteLogSubscription

- **Signature**: `deleteLogSubscription(request: AwsDirectoryService.DeleteLogSubscriptionRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.DeleteLogSubscriptionError>`
- **Wire**: `POST /#DeleteLogSubscription`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.DeleteLogSubscriptionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.DeleteLogSubscriptionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteLogSubscription` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteLogSubscription` | `xAmzTargetDeleteLogSubscriptionSchema` | `src/models/xamz-target-delete-log-subscription.ts` |

### deleteSnapshot

- **Signature**: `deleteSnapshot(request: AwsDirectoryService.DeleteSnapshotRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.DeleteSnapshotError>`
- **Wire**: `POST /#DeleteSnapshot`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.DeleteSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.DeleteSnapshotRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteSnapshot` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteSnapshot` | `xAmzTargetDeleteSnapshotSchema` | `src/models/xamz-target-delete-snapshot.ts` |

### deleteTrust

- **Signature**: `deleteTrust(request: AwsDirectoryService.DeleteTrustRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.DeleteTrustError>`
- **Wire**: `POST /#DeleteTrust`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.DeleteTrustError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.DeleteTrustRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteTrust` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteTrust` | `xAmzTargetDeleteTrustSchema` | `src/models/xamz-target-delete-trust.ts` |

### deregisterCertificate

- **Signature**: `deregisterCertificate(request: AwsDirectoryService.DeregisterCertificateRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.DeregisterCertificateError>`
- **Wire**: `POST /#DeregisterCertificate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.DeregisterCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.DeregisterCertificateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeregisterCertificate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeregisterCertificate` | `xAmzTargetDeregisterCertificateSchema` | `src/models/xamz-target-deregister-certificate.ts` |

### deregisterEventTopic

- **Signature**: `deregisterEventTopic(request: AwsDirectoryService.DeregisterEventTopicRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.DeregisterEventTopicError>`
- **Wire**: `POST /#DeregisterEventTopic`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.DeregisterEventTopicError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.DeregisterEventTopicRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeregisterEventTopic` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeregisterEventTopic` | `xAmzTargetDeregisterEventTopicSchema` | `src/models/xamz-target-deregister-event-topic.ts` |

### describeCertificate

- **Signature**: `describeCertificate(request: AwsDirectoryService.DescribeCertificateRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.DescribeCertificateError>`
- **Wire**: `POST /#DescribeCertificate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.DescribeCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.DescribeCertificateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeCertificate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeCertificate` | `xAmzTargetDescribeCertificateSchema` | `src/models/xamz-target-describe-certificate.ts` |

### describeClientAuthenticationSettings

- **Signature**: `describeClientAuthenticationSettings(request: AwsDirectoryService.DescribeClientAuthenticationSettingsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.DescribeClientAuthenticationSettingsError>`
- **Wire**: `POST /#DescribeClientAuthenticationSettings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.DescribeClientAuthenticationSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.DescribeClientAuthenticationSettingsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeClientAuthenticationSettings` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeClientAuthenticationSettings` | `xAmzTargetDescribeClientAuthenticationSettingsSchema` | `src/models/xamz-target-describe-client-authentication-settings.ts` |

### describeConditionalForwarders

- **Signature**: `describeConditionalForwarders(request: AwsDirectoryService.DescribeConditionalForwardersRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.DescribeConditionalForwardersError>`
- **Wire**: `POST /#DescribeConditionalForwarders`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.DescribeConditionalForwardersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.DescribeConditionalForwardersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeConditionalForwarders` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeConditionalForwarders` | `xAmzTargetDescribeConditionalForwardersSchema` | `src/models/xamz-target-describe-conditional-forwarders.ts` |

### describeDirectories

- **Signature**: `describeDirectories(request: AwsDirectoryService.DescribeDirectoriesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.DescribeDirectoriesError>`
- **Wire**: `POST /#DescribeDirectories`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.DescribeDirectoriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.DescribeDirectoriesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeDirectories` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeDirectories` | `xAmzTargetDescribeDirectoriesSchema` | `src/models/xamz-target-describe-directories.ts` |

### describeDomainControllers

- **Signature**: `describeDomainControllers(request: AwsDirectoryService.DescribeDomainControllersRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.DescribeDomainControllersError>`
- **Wire**: `POST /#DescribeDomainControllers`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.DescribeDomainControllersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.DescribeDomainControllersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeDomainControllers` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeDomainControllers` | `xAmzTargetDescribeDomainControllersSchema` | `src/models/xamz-target-describe-domain-controllers.ts` |

### describeEventTopics

- **Signature**: `describeEventTopics(request: AwsDirectoryService.DescribeEventTopicsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.DescribeEventTopicsError>`
- **Wire**: `POST /#DescribeEventTopics`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.DescribeEventTopicsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.DescribeEventTopicsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeEventTopics` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeEventTopics` | `xAmzTargetDescribeEventTopicsSchema` | `src/models/xamz-target-describe-event-topics.ts` |

### describeLdapsSettings

- **Signature**: `describeLdapsSettings(request: AwsDirectoryService.DescribeLdapsSettingsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.DescribeLdapsSettingsError>`
- **Wire**: `POST /#DescribeLDAPSSettings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.DescribeLdapsSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.DescribeLdapsSettingsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeLdapsSettings` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeLdapsSettings` | `xAmzTargetDescribeLdapsSettingsSchema` | `src/models/xamz-target-describe-ldaps-settings.ts` |

### describeRegions

- **Signature**: `describeRegions(request: AwsDirectoryService.DescribeRegionsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.DescribeRegionsError>`
- **Wire**: `POST /#DescribeRegions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.DescribeRegionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.DescribeRegionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeRegions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeRegions` | `xAmzTargetDescribeRegionsSchema` | `src/models/xamz-target-describe-regions.ts` |

### describeSettings

- **Signature**: `describeSettings(request: AwsDirectoryService.DescribeSettingsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.DescribeSettingsError>`
- **Wire**: `POST /#DescribeSettings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.DescribeSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.DescribeSettingsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeSettings` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeSettings` | `xAmzTargetDescribeSettingsSchema` | `src/models/xamz-target-describe-settings.ts` |

### describeSharedDirectories

- **Signature**: `describeSharedDirectories(request: AwsDirectoryService.DescribeSharedDirectoriesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.DescribeSharedDirectoriesError>`
- **Wire**: `POST /#DescribeSharedDirectories`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.DescribeSharedDirectoriesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.DescribeSharedDirectoriesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeSharedDirectories` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeSharedDirectories` | `xAmzTargetDescribeSharedDirectoriesSchema` | `src/models/xamz-target-describe-shared-directories.ts` |

### describeSnapshots

- **Signature**: `describeSnapshots(request: AwsDirectoryService.DescribeSnapshotsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.DescribeSnapshotsError>`
- **Wire**: `POST /#DescribeSnapshots`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.DescribeSnapshotsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.DescribeSnapshotsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeSnapshots` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeSnapshots` | `xAmzTargetDescribeSnapshotsSchema` | `src/models/xamz-target-describe-snapshots.ts` |

### describeTrusts

- **Signature**: `describeTrusts(request: AwsDirectoryService.DescribeTrustsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.DescribeTrustsError>`
- **Wire**: `POST /#DescribeTrusts`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.DescribeTrustsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.DescribeTrustsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeTrusts` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeTrusts` | `xAmzTargetDescribeTrustsSchema` | `src/models/xamz-target-describe-trusts.ts` |

### describeUpdateDirectory

- **Signature**: `describeUpdateDirectory(request: AwsDirectoryService.DescribeUpdateDirectoryRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.DescribeUpdateDirectoryError>`
- **Wire**: `POST /#DescribeUpdateDirectory`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.DescribeUpdateDirectoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.DescribeUpdateDirectoryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeUpdateDirectory` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeUpdateDirectory` | `xAmzTargetDescribeUpdateDirectorySchema` | `src/models/xamz-target-describe-update-directory.ts` |

### disableClientAuthentication

- **Signature**: `disableClientAuthentication(request: AwsDirectoryService.DisableClientAuthenticationRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.DisableClientAuthenticationError>`
- **Wire**: `POST /#DisableClientAuthentication`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.DisableClientAuthenticationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.DisableClientAuthenticationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisableClientAuthentication` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisableClientAuthentication` | `xAmzTargetDisableClientAuthenticationSchema` | `src/models/xamz-target-disable-client-authentication.ts` |

### disableLdaps

- **Signature**: `disableLdaps(request: AwsDirectoryService.DisableLdapsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.DisableLdapsError>`
- **Wire**: `POST /#DisableLDAPS`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.DisableLdapsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.DisableLdapsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisableLdaps` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisableLdaps` | `xAmzTargetDisableLdapsSchema` | `src/models/xamz-target-disable-ldaps.ts` |

### disableRadius

- **Signature**: `disableRadius(request: AwsDirectoryService.DisableRadiusRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.DisableRadiusError>`
- **Wire**: `POST /#DisableRadius`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.DisableRadiusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.DisableRadiusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisableRadius` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisableRadius` | `xAmzTargetDisableRadiusSchema` | `src/models/xamz-target-disable-radius.ts` |

### disableSso

- **Signature**: `disableSso(request: AwsDirectoryService.DisableSsoRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.DisableSsoError>`
- **Wire**: `POST /#DisableSso`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.DisableSsoError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.DisableSsoRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisableSso` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisableSso` | `xAmzTargetDisableSsoSchema` | `src/models/xamz-target-disable-sso.ts` |

### enableClientAuthentication

- **Signature**: `enableClientAuthentication(request: AwsDirectoryService.EnableClientAuthenticationRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.EnableClientAuthenticationError>`
- **Wire**: `POST /#EnableClientAuthentication`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.EnableClientAuthenticationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.EnableClientAuthenticationRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetEnableClientAuthentication` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetEnableClientAuthentication` | `xAmzTargetEnableClientAuthenticationSchema` | `src/models/xamz-target-enable-client-authentication.ts` |

### enableLdaps

- **Signature**: `enableLdaps(request: AwsDirectoryService.EnableLdapsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.EnableLdapsError>`
- **Wire**: `POST /#EnableLDAPS`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.EnableLdapsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.EnableLdapsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetEnableLdaps` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetEnableLdaps` | `xAmzTargetEnableLdapsSchema` | `src/models/xamz-target-enable-ldaps.ts` |

### enableRadius

- **Signature**: `enableRadius(request: AwsDirectoryService.EnableRadiusRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.EnableRadiusError>`
- **Wire**: `POST /#EnableRadius`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.EnableRadiusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.EnableRadiusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetEnableRadius` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetEnableRadius` | `xAmzTargetEnableRadiusSchema` | `src/models/xamz-target-enable-radius.ts` |

### enableSso

- **Signature**: `enableSso(request: AwsDirectoryService.EnableSsoRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.EnableSsoError>`
- **Wire**: `POST /#EnableSso`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.EnableSsoError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.EnableSsoRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetEnableSso` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetEnableSso` | `xAmzTargetEnableSsoSchema` | `src/models/xamz-target-enable-sso.ts` |

### getDirectoryLimits

- **Signature**: `getDirectoryLimits(request: AwsDirectoryService.GetDirectoryLimitsRequest, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.GetDirectoryLimitsError>`
- **Wire**: `POST /#GetDirectoryLimits`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.GetDirectoryLimitsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.GetDirectoryLimitsRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetDirectoryLimits` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetDirectoryLimits` | `xAmzTargetGetDirectoryLimitsSchema` | `src/models/xamz-target-get-directory-limits.ts` |

### getSnapshotLimits

- **Signature**: `getSnapshotLimits(request: AwsDirectoryService.GetSnapshotLimitsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.GetSnapshotLimitsError>`
- **Wire**: `POST /#GetSnapshotLimits`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.GetSnapshotLimitsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.GetSnapshotLimitsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetSnapshotLimits` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetSnapshotLimits` | `xAmzTargetGetSnapshotLimitsSchema` | `src/models/xamz-target-get-snapshot-limits.ts` |

### listCertificates

- **Signature**: `listCertificates(request: AwsDirectoryService.ListCertificatesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.ListCertificatesError>`
- **Wire**: `POST /#ListCertificates`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.ListCertificatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.ListCertificatesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListCertificates` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListCertificates` | `xAmzTargetListCertificatesSchema` | `src/models/xamz-target-list-certificates.ts` |

### listIpRoutes

- **Signature**: `listIpRoutes(request: AwsDirectoryService.ListIpRoutesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.ListIpRoutesError>`
- **Wire**: `POST /#ListIpRoutes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.ListIpRoutesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.ListIpRoutesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListIpRoutes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListIpRoutes` | `xAmzTargetListIpRoutesSchema` | `src/models/xamz-target-list-ip-routes.ts` |

### listLogSubscriptions

- **Signature**: `listLogSubscriptions(request: AwsDirectoryService.ListLogSubscriptionsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.ListLogSubscriptionsError>`
- **Wire**: `POST /#ListLogSubscriptions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.ListLogSubscriptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.ListLogSubscriptionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListLogSubscriptions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListLogSubscriptions` | `xAmzTargetListLogSubscriptionsSchema` | `src/models/xamz-target-list-log-subscriptions.ts` |

### listSchemaExtensions

- **Signature**: `listSchemaExtensions(request: AwsDirectoryService.ListSchemaExtensionsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.ListSchemaExtensionsError>`
- **Wire**: `POST /#ListSchemaExtensions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.ListSchemaExtensionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.ListSchemaExtensionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListSchemaExtensions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListSchemaExtensions` | `xAmzTargetListSchemaExtensionsSchema` | `src/models/xamz-target-list-schema-extensions.ts` |

### listTagsForResource

- **Signature**: `listTagsForResource(request: AwsDirectoryService.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.ListTagsForResourceError>`
- **Wire**: `POST /#ListTagsForResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.ListTagsForResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.ListTagsForResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListTagsForResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListTagsForResource` | `xAmzTargetListTagsForResourceSchema` | `src/models/xamz-target-list-tags-for-resource.ts` |

### registerCertificate

- **Signature**: `registerCertificate(request: AwsDirectoryService.RegisterCertificateRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.RegisterCertificateError>`
- **Wire**: `POST /#RegisterCertificate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.RegisterCertificateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.RegisterCertificateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRegisterCertificate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRegisterCertificate` | `xAmzTargetRegisterCertificateSchema` | `src/models/xamz-target-register-certificate.ts` |

### registerEventTopic

- **Signature**: `registerEventTopic(request: AwsDirectoryService.RegisterEventTopicRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.RegisterEventTopicError>`
- **Wire**: `POST /#RegisterEventTopic`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.RegisterEventTopicError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.RegisterEventTopicRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRegisterEventTopic` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRegisterEventTopic` | `xAmzTargetRegisterEventTopicSchema` | `src/models/xamz-target-register-event-topic.ts` |

### rejectSharedDirectory

- **Signature**: `rejectSharedDirectory(request: AwsDirectoryService.RejectSharedDirectoryRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.RejectSharedDirectoryError>`
- **Wire**: `POST /#RejectSharedDirectory`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.RejectSharedDirectoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.RejectSharedDirectoryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRejectSharedDirectory` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRejectSharedDirectory` | `xAmzTargetRejectSharedDirectorySchema` | `src/models/xamz-target-reject-shared-directory.ts` |

### removeIpRoutes

- **Signature**: `removeIpRoutes(request: AwsDirectoryService.RemoveIpRoutesRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.RemoveIpRoutesError>`
- **Wire**: `POST /#RemoveIpRoutes`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.RemoveIpRoutesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.RemoveIpRoutesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRemoveIpRoutes` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRemoveIpRoutes` | `xAmzTargetRemoveIpRoutesSchema` | `src/models/xamz-target-remove-ip-routes.ts` |

### removeRegion

- **Signature**: `removeRegion(request: AwsDirectoryService.RemoveRegionRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.RemoveRegionError>`
- **Wire**: `POST /#RemoveRegion`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.RemoveRegionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.RemoveRegionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRemoveRegion` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRemoveRegion` | `xAmzTargetRemoveRegionSchema` | `src/models/xamz-target-remove-region.ts` |

### removeTagsFromResource

- **Signature**: `removeTagsFromResource(request: AwsDirectoryService.RemoveTagsFromResourceRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.RemoveTagsFromResourceError>`
- **Wire**: `POST /#RemoveTagsFromResource`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.RemoveTagsFromResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.RemoveTagsFromResourceRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRemoveTagsFromResource` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRemoveTagsFromResource` | `xAmzTargetRemoveTagsFromResourceSchema` | `src/models/xamz-target-remove-tags-from-resource.ts` |

### resetUserPassword

- **Signature**: `resetUserPassword(request: AwsDirectoryService.ResetUserPasswordRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.ResetUserPasswordError>`
- **Wire**: `POST /#ResetUserPassword`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.ResetUserPasswordError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.ResetUserPasswordRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetResetUserPassword` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetResetUserPassword` | `xAmzTargetResetUserPasswordSchema` | `src/models/xamz-target-reset-user-password.ts` |

### restoreFromSnapshot

- **Signature**: `restoreFromSnapshot(request: AwsDirectoryService.RestoreFromSnapshotRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.RestoreFromSnapshotError>`
- **Wire**: `POST /#RestoreFromSnapshot`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.RestoreFromSnapshotError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.RestoreFromSnapshotRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRestoreFromSnapshot` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRestoreFromSnapshot` | `xAmzTargetRestoreFromSnapshotSchema` | `src/models/xamz-target-restore-from-snapshot.ts` |

### shareDirectory

- **Signature**: `shareDirectory(request: AwsDirectoryService.ShareDirectoryRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.ShareDirectoryError>`
- **Wire**: `POST /#ShareDirectory`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.ShareDirectoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.ShareDirectoryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetShareDirectory` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetShareDirectory` | `xAmzTargetShareDirectorySchema` | `src/models/xamz-target-share-directory.ts` |

### startSchemaExtension

- **Signature**: `startSchemaExtension(request: AwsDirectoryService.StartSchemaExtensionRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.StartSchemaExtensionError>`
- **Wire**: `POST /#StartSchemaExtension`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.StartSchemaExtensionError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.StartSchemaExtensionRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartSchemaExtension` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartSchemaExtension` | `xAmzTargetStartSchemaExtensionSchema` | `src/models/xamz-target-start-schema-extension.ts` |

### unshareDirectory

- **Signature**: `unshareDirectory(request: AwsDirectoryService.UnshareDirectoryRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.UnshareDirectoryError>`
- **Wire**: `POST /#UnshareDirectory`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.UnshareDirectoryError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.UnshareDirectoryRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUnshareDirectory` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUnshareDirectory` | `xAmzTargetUnshareDirectorySchema` | `src/models/xamz-target-unshare-directory.ts` |

### updateConditionalForwarder

- **Signature**: `updateConditionalForwarder(request: AwsDirectoryService.UpdateConditionalForwarderRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.UpdateConditionalForwarderError>`
- **Wire**: `POST /#UpdateConditionalForwarder`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.UpdateConditionalForwarderError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.UpdateConditionalForwarderRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateConditionalForwarder` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateConditionalForwarder` | `xAmzTargetUpdateConditionalForwarderSchema` | `src/models/xamz-target-update-conditional-forwarder.ts` |

### updateDirectorySetup

- **Signature**: `updateDirectorySetup(request: AwsDirectoryService.UpdateDirectorySetupRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.UpdateDirectorySetupError>`
- **Wire**: `POST /#UpdateDirectorySetup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.UpdateDirectorySetupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.UpdateDirectorySetupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateDirectorySetup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateDirectorySetup` | `xAmzTargetUpdateDirectorySetupSchema` | `src/models/xamz-target-update-directory-setup.ts` |

### updateNumberOfDomainControllers

- **Signature**: `updateNumberOfDomainControllers(request: AwsDirectoryService.UpdateNumberOfDomainControllersRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.UpdateNumberOfDomainControllersError>`
- **Wire**: `POST /#UpdateNumberOfDomainControllers`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.UpdateNumberOfDomainControllersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.UpdateNumberOfDomainControllersRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateNumberOfDomainControllers` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateNumberOfDomainControllers` | `xAmzTargetUpdateNumberOfDomainControllersSchema` | `src/models/xamz-target-update-number-of-domain-controllers.ts` |

### updateRadius

- **Signature**: `updateRadius(request: AwsDirectoryService.UpdateRadiusRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.UpdateRadiusError>`
- **Wire**: `POST /#UpdateRadius`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.UpdateRadiusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.UpdateRadiusRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateRadius` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateRadius` | `xAmzTargetUpdateRadiusSchema` | `src/models/xamz-target-update-radius.ts` |

### updateSettings

- **Signature**: `updateSettings(request: AwsDirectoryService.UpdateSettingsRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.UpdateSettingsError>`
- **Wire**: `POST /#UpdateSettings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.UpdateSettingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.UpdateSettingsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateSettings` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateSettings` | `xAmzTargetUpdateSettingsSchema` | `src/models/xamz-target-update-settings.ts` |

### updateTrust

- **Signature**: `updateTrust(request: AwsDirectoryService.UpdateTrustRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.UpdateTrustError>`
- **Wire**: `POST /#UpdateTrust`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.UpdateTrustError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.UpdateTrustRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateTrust` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateTrust` | `xAmzTargetUpdateTrustSchema` | `src/models/xamz-target-update-trust.ts` |

### verifyTrust

- **Signature**: `verifyTrust(request: AwsDirectoryService.VerifyTrustRequestParams, options?: RequestOptions): ApiPromise<undefined, AwsDirectoryService.VerifyTrustError>`
- **Wire**: `POST /#VerifyTrust`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AwsDirectoryService.VerifyTrustError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AwsDirectoryService.VerifyTrustRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetVerifyTrust` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetVerifyTrust` | `xAmzTargetVerifyTrustSchema` | `src/models/xamz-target-verify-trust.ts` |

