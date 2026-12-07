<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 7 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-directory-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createHybridAd

- **Signature**: `createHybridAd(request: Operations.CreateHybridAdRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.CreateHybridAdError>`
- **Wire**: `POST /#CreateHybridAD`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `Operations.CreateHybridAdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateHybridAdRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateHybridAd` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateHybridAd` | `xAmzTargetCreateHybridAdSchema` | `src/models/xamz-target-create-hybrid-ad.ts` |

### describeHybridAdUpdate

- **Signature**: `describeHybridAdUpdate(request: Operations.DescribeHybridAdUpdateRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeHybridAdUpdateError>`
- **Wire**: `POST /#DescribeHybridADUpdate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `Operations.DescribeHybridAdUpdateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeHybridAdUpdateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeHybridAdUpdate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeHybridAdUpdate` | `xAmzTargetDescribeHybridAdUpdateSchema` | `src/models/xamz-target-describe-hybrid-ad-update.ts` |

### restoreFromSnapshot2

- **Signature**: `restoreFromSnapshot2(request: Operations.RestoreFromSnapshot2Request, options?: RequestOptions): ApiPromise<undefined, Operations.RestoreFromSnapshot2Error>`
- **Wire**: `POST /#RestoreFromSnapshot`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `Operations.RestoreFromSnapshot2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RestoreFromSnapshot2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRestoreFromSnapshot` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRestoreFromSnapshot` | `xAmzTargetRestoreFromSnapshotSchema` | `src/models/xamz-target-restore-from-snapshot.ts` |

### shareDirectory2

- **Signature**: `shareDirectory2(request: Operations.ShareDirectory2Request, options?: RequestOptions): ApiPromise<undefined, Operations.ShareDirectory2Error>`
- **Wire**: `POST /#ShareDirectory`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `Operations.ShareDirectory2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ShareDirectory2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetShareDirectory` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetShareDirectory` | `xAmzTargetShareDirectorySchema` | `src/models/xamz-target-share-directory.ts` |

### unshareDirectory2

- **Signature**: `unshareDirectory2(request: Operations.UnshareDirectory2Request, options?: RequestOptions): ApiPromise<undefined, Operations.UnshareDirectory2Error>`
- **Wire**: `POST /#UnshareDirectory`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `Operations.UnshareDirectory2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UnshareDirectory2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUnshareDirectory` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUnshareDirectory` | `xAmzTargetUnshareDirectorySchema` | `src/models/xamz-target-unshare-directory.ts` |

### updateHybridAd

- **Signature**: `updateHybridAd(request: Operations.UpdateHybridAdRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UpdateHybridAdError>`
- **Wire**: `POST /#UpdateHybridAD`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `Operations.UpdateHybridAdError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateHybridAdRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateHybridAd` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateHybridAd` | `xAmzTargetUpdateHybridAdSchema` | `src/models/xamz-target-update-hybrid-ad.ts` |

### verifyTrust2

- **Signature**: `verifyTrust2(request: Operations.VerifyTrust2Request, options?: RequestOptions): ApiPromise<undefined, Operations.VerifyTrust2Error>`
- **Wire**: `POST /#VerifyTrust`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `Operations.VerifyTrust2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.VerifyTrust2Request` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetVerifyTrust` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetVerifyTrust` | `xAmzTargetVerifyTrustSchema` | `src/models/xamz-target-verify-trust.ts` |

