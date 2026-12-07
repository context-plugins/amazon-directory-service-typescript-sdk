<!-- Generated file — do not edit; regenerated with the SDK. -->

# DirectoryDataAccess — operations

Accessor: `client.directoryDataAccess` · Source: `src/resources/directory-data-access.ts` · 3 operations · Request and error types: namespace `DirectoryDataAccess`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-directory-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeDirectoryDataAccess

- **Signature**: `describeDirectoryDataAccess(request: DirectoryDataAccess.DescribeDirectoryDataAccessRequestParams, options?: RequestOptions): ApiPromise<undefined, DirectoryDataAccess.DescribeDirectoryDataAccessError>`
- **Wire**: `POST /#DescribeDirectoryDataAccess`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `DirectoryDataAccess.DescribeDirectoryDataAccessError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DirectoryDataAccess.DescribeDirectoryDataAccessRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsDirectoryServiceDirectoryDataAccessApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsDirectoryServiceDirectoryDataAccessApi` | `xAmzTargetAwsDirectoryServiceDirectoryDataAccessApiSchema` | `src/models/xamz-target-aws-directory-service-directory-data-access-api.ts` |

### disableDirectoryDataAccess

- **Signature**: `disableDirectoryDataAccess(request: DirectoryDataAccess.DisableDirectoryDataAccessRequestParams, options?: RequestOptions): ApiPromise<undefined, DirectoryDataAccess.DisableDirectoryDataAccessError>`
- **Wire**: `POST /#DisableDirectoryDataAccess`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `DirectoryDataAccess.DisableDirectoryDataAccessError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DirectoryDataAccess.DisableDirectoryDataAccessRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisableDirectoryDataAccess` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisableDirectoryDataAccess` | `xAmzTargetDisableDirectoryDataAccessSchema` | `src/models/xamz-target-disable-directory-data-access.ts` |

### enableDirectoryDataAccess

- **Signature**: `enableDirectoryDataAccess(request: DirectoryDataAccess.EnableDirectoryDataAccessRequestParams, options?: RequestOptions): ApiPromise<undefined, DirectoryDataAccess.EnableDirectoryDataAccessError>`
- **Wire**: `POST /#EnableDirectoryDataAccess`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `DirectoryDataAccess.EnableDirectoryDataAccessError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `DirectoryDataAccess.EnableDirectoryDataAccessRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetEnableDirectoryDataAccess` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetEnableDirectoryDataAccess` | `xAmzTargetEnableDirectoryDataAccessSchema` | `src/models/xamz-target-enable-directory-data-access.ts` |

