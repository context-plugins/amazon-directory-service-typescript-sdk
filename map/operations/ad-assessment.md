<!-- Generated file — do not edit; regenerated with the SDK. -->

# AdAssessment — operations

Accessor: `client.adAssessment` · Source: `src/resources/ad-assessment.ts` · 4 operations · Request and error types: namespace `AdAssessment`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-directory-service`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteAdAssessment

- **Signature**: `deleteAdAssessment(request: AdAssessment.DeleteAdAssessmentRequestParams, options?: RequestOptions): ApiPromise<undefined, AdAssessment.DeleteAdAssessmentError>`
- **Wire**: `POST /#DeleteADAssessment`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AdAssessment.DeleteAdAssessmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AdAssessment.DeleteAdAssessmentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### describeAdAssessment

- **Signature**: `describeAdAssessment(request: AdAssessment.DescribeAdAssessmentRequestParams, options?: RequestOptions): ApiPromise<undefined, AdAssessment.DescribeAdAssessmentError>`
- **Wire**: `POST /#DescribeADAssessment`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AdAssessment.DescribeAdAssessmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AdAssessment.DescribeAdAssessmentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeAdAssessment` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeAdAssessment` | `xAmzTargetDescribeAdAssessmentSchema` | `src/models/xamz-target-describe-ad-assessment.ts` |

### listAdAssessments

- **Signature**: `listAdAssessments(request: AdAssessment.ListAdAssessmentsRequestParams, options?: RequestOptions): ApiPromise<undefined, AdAssessment.ListAdAssessmentsError>`
- **Wire**: `POST /#ListADAssessments`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AdAssessment.ListAdAssessmentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AdAssessment.ListAdAssessmentsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListAdAssessments` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListAdAssessments` | `xAmzTargetListAdAssessmentsSchema` | `src/models/xamz-target-list-ad-assessments.ts` |

### startAdAssessment

- **Signature**: `startAdAssessment(request: AdAssessment.StartAdAssessmentRequestParams, options?: RequestOptions): ApiPromise<undefined, AdAssessment.StartAdAssessmentError>`
- **Wire**: `POST /#StartADAssessment`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonDirectoryServiceError` with `kind: "api"`, an instance of `AdAssessment.StartAdAssessmentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error400"` [400] no body · `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AdAssessment.StartAdAssessmentRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartAdAssessment` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartAdAssessment` | `xAmzTargetStartAdAssessmentSchema` | `src/models/xamz-target-start-ad-assessment.ts` |

