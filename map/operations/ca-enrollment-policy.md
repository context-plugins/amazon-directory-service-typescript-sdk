<!-- Generated file — do not edit; regenerated with the SDK. -->

# CaEnrollmentPolicy — operations

Accessor: `client.caEnrollmentPolicy` · Source: `src/resources/ca-enrollment-policy.ts` · 3 operations · Request and error types: namespace `CaEnrollmentPolicy`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-directory-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeCaEnrollmentPolicy

- **Signature**: `describeCaEnrollmentPolicy(request: CaEnrollmentPolicy.DescribeCaEnrollmentPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, CaEnrollmentPolicy.DescribeCaEnrollmentPolicyError>`
- **Wire**: `POST /#DescribeCAEnrollmentPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `CaEnrollmentPolicy.DescribeCaEnrollmentPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CaEnrollmentPolicy.DescribeCaEnrollmentPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAwsDirectoryServiceCaEnrollmentPolicyApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAwsDirectoryServiceCaEnrollmentPolicyApi` | `xAmzTargetAwsDirectoryServiceCaEnrollmentPolicyApiSchema` | `src/models/xamz-target-aws-directory-service-ca-enrollment-policy-api.ts` |

### disableCaEnrollmentPolicy

- **Signature**: `disableCaEnrollmentPolicy(request: CaEnrollmentPolicy.DisableCaEnrollmentPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, CaEnrollmentPolicy.DisableCaEnrollmentPolicyError>`
- **Wire**: `POST /#DisableCAEnrollmentPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `CaEnrollmentPolicy.DisableCaEnrollmentPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CaEnrollmentPolicy.DisableCaEnrollmentPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDisableCaEnrollmentPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDisableCaEnrollmentPolicy` | `xAmzTargetDisableCaEnrollmentPolicySchema` | `src/models/xamz-target-disable-ca-enrollment-policy.ts` |

### enableCaEnrollmentPolicy

- **Signature**: `enableCaEnrollmentPolicy(request: CaEnrollmentPolicy.EnableCaEnrollmentPolicyRequestParams, options?: RequestOptions): ApiPromise<undefined, CaEnrollmentPolicy.EnableCaEnrollmentPolicyError>`
- **Wire**: `POST /#EnableCAEnrollmentPolicy`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `CaEnrollmentPolicy.EnableCaEnrollmentPolicyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `CaEnrollmentPolicy.EnableCaEnrollmentPolicyRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetEnableCaEnrollmentPolicy` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetEnableCaEnrollmentPolicy` | `xAmzTargetEnableCaEnrollmentPolicySchema` | `src/models/xamz-target-enable-ca-enrollment-policy.ts` |

