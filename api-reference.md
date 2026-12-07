# Reference

> Source: [AmazonDirectoryServiceClient](src/client.ts)

## AdAssessment

> Source: [AdAssessment](src/resources/ad-assessment.ts)

<details>
<summary><code>deleteAdAssessment(request: AdAssessment.DeleteAdAssessmentRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AdAssessment.DeleteAdAssessmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a directory assessment and all associated data. This operation permanently removes the assessment results, validation reports, and configuration information. You cannot delete system-initiated assessments. You can delete customer-created assessments even if they are in progress.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.adAssessment.deleteAdAssessment({
    xAmzTarget: XAmzTarget.DirectoryService20150416DeleteAdAssessment,
  });
} catch (err) {
  // TODO: Handle 'err' of type AdAssessment.DeleteAdAssessmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.adAssessment
  .deleteAdAssessment({ xAmzTarget: XAmzTarget.DirectoryService20150416DeleteAdAssessment })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.adAssessment.deleteAdAssessment(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AdAssessment.DeleteAdAssessmentError](src/resources/ad-assessment.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.adAssessment.deleteAdAssessment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AdAssessment.DeleteAdAssessmentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAdAssessment(request: AdAssessment.DescribeAdAssessmentRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AdAssessment.DescribeAdAssessmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves detailed information about a directory assessment, including its current status, validation results, and configuration details. Use this operation to monitor assessment progress and review results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.adAssessment.describeAdAssessment({
    xAmzTarget: XAmzTargetDescribeAdAssessment.DirectoryService20150416DescribeAdAssessment,
  });
} catch (err) {
  // TODO: Handle 'err' of type AdAssessment.DescribeAdAssessmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.adAssessment
  .describeAdAssessment({
    xAmzTarget: XAmzTargetDescribeAdAssessment.DirectoryService20150416DescribeAdAssessment,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeAdAssessment](src/models/xamz-target-describe-ad-assessment.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.adAssessment.describeAdAssessment(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AdAssessment.DescribeAdAssessmentError](src/resources/ad-assessment.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.adAssessment.describeAdAssessment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AdAssessment.DescribeAdAssessmentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAdAssessments(request: AdAssessment.ListAdAssessmentsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AdAssessment.ListAdAssessmentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a list of directory assessments for the specified directory or all assessments in your account. Use this operation to monitor assessment status and manage multiple assessments.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.adAssessment.listAdAssessments({
    xAmzTarget: XAmzTargetListAdAssessments.DirectoryService20150416ListAdAssessments,
  });
} catch (err) {
  // TODO: Handle 'err' of type AdAssessment.ListAdAssessmentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.adAssessment
  .listAdAssessments({ xAmzTarget: XAmzTargetListAdAssessments.DirectoryService20150416ListAdAssessments })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListAdAssessments](src/models/xamz-target-list-ad-assessments.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.adAssessment.listAdAssessments(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AdAssessment.ListAdAssessmentsError](src/resources/ad-assessment.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.adAssessment.listAdAssessments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AdAssessment.ListAdAssessmentsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startAdAssessment(request: AdAssessment.StartAdAssessmentRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AdAssessment.StartAdAssessmentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Initiates a directory assessment to validate your self-managed AD environment for hybrid domain join. The assessment checks compatibility and connectivity of the self-managed AD environment. A directory assessment is automatically created when you create a hybrid directory. There are two types of assessments: CUSTOMER and SYSTEM. Your Amazon Web Services account has a limit of 100 CUSTOMER directory assessments. The assessment process typically takes 30 minutes or more to complete. The assessment process is asynchronous and you can monitor it with DescribeADAssessment. The InstanceIds must have a one-to-one correspondence with CustomerDnsIps, meaning that if the IP address for instance i-10243410 is 10.24.34.100 and the IP address for instance i-10243420 is 10.24.34.200, then the input arrays must maintain the same order relationship, either [10.24.34.100, 10.24.34.200] paired with [i-10243410, i-10243420] or [10.24.34.200, 10.24.34.100] paired with [i-10243420, i-10243410]. Note: You must provide exactly one DirectoryId or AssessmentConfiguration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.adAssessment.startAdAssessment({
    xAmzTarget: XAmzTargetStartAdAssessment.DirectoryService20150416StartAdAssessment,
  });
} catch (err) {
  // TODO: Handle 'err' of type AdAssessment.StartAdAssessmentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.adAssessment
  .startAdAssessment({ xAmzTarget: XAmzTargetStartAdAssessment.DirectoryService20150416StartAdAssessment })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartAdAssessment](src/models/xamz-target-start-ad-assessment.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.adAssessment.startAdAssessment(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AdAssessment.StartAdAssessmentError](src/resources/ad-assessment.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.adAssessment.startAdAssessment(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AdAssessment.StartAdAssessmentError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AwsDirectoryService

> Source: [AwsDirectoryService](src/resources/aws-directory-service.ts)

<details>
<summary><code>acceptSharedDirectory(request: AwsDirectoryService.AcceptSharedDirectoryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.AcceptSharedDirectoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Accepts a directory sharing request that was sent from the directory owner account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.acceptSharedDirectory({
    xAmzTarget:
      XAmzTargetAwsDirectoryServiceAwsDirectoryServiceApi.DirectoryService20150416AcceptSharedDirectory,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.AcceptSharedDirectoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .acceptSharedDirectory({
    xAmzTarget:
      XAmzTargetAwsDirectoryServiceAwsDirectoryServiceApi.DirectoryService20150416AcceptSharedDirectory,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsDirectoryServiceAwsDirectoryServiceApi](src/models/xamz-target-aws-directory-service-aws-directory-service-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.acceptSharedDirectory(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.AcceptSharedDirectoryError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.acceptSharedDirectory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.AcceptSharedDirectoryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>addIpRoutes(request: AwsDirectoryService.AddIpRoutesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.AddIpRoutesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

If the DNS server for your self-managed domain uses a publicly addressable IP address, you must add a CIDR address block to correctly route traffic to and from your Microsoft AD on Amazon Web Services. AddIpRoutes adds this address block. You can also use AddIpRoutes to facilitate routing traffic that uses public IP ranges from your Microsoft AD on Amazon Web Services to a peer VPC. Before you call AddIpRoutes, ensure that all of the required permissions have been explicitly granted through a policy. For details about what permissions are required to run the AddIpRoutes operation, see Directory Service API Permissions: Actions, Resources, and Conditions Reference.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.addIpRoutes({
    xAmzTarget: XAmzTargetAddIpRoutes.DirectoryService20150416AddIpRoutes,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.AddIpRoutesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .addIpRoutes({ xAmzTarget: XAmzTargetAddIpRoutes.DirectoryService20150416AddIpRoutes })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAddIpRoutes](src/models/xamz-target-add-ip-routes.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.addIpRoutes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.AddIpRoutesError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.addIpRoutes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.AddIpRoutesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>addRegion(request: AwsDirectoryService.AddRegionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.AddRegionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds two domain controllers in the specified Region for the specified directory.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.addRegion({
    xAmzTarget: XAmzTargetAddRegion.DirectoryService20150416AddRegion,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.AddRegionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .addRegion({ xAmzTarget: XAmzTargetAddRegion.DirectoryService20150416AddRegion })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAddRegion](src/models/xamz-target-add-region.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.addRegion(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.AddRegionError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.addRegion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.AddRegionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>addTagsToResource(request: AwsDirectoryService.AddTagsToResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.AddTagsToResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds or overwrites one or more tags for the specified directory. Each directory can have a maximum of 50 tags. Each tag consists of a key and optional value. Tag keys must be unique to each resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.addTagsToResource({
    xAmzTarget: XAmzTargetAddTagsToResource.DirectoryService20150416AddTagsToResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.AddTagsToResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .addTagsToResource({ xAmzTarget: XAmzTargetAddTagsToResource.DirectoryService20150416AddTagsToResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAddTagsToResource](src/models/xamz-target-add-tags-to-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.addTagsToResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.AddTagsToResourceError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.addTagsToResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.AddTagsToResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>cancelSchemaExtension(request: AwsDirectoryService.CancelSchemaExtensionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.CancelSchemaExtensionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels an in-progress schema extension to a Microsoft AD directory. Once a schema extension has started replicating to all domain controllers, the task can no longer be canceled. A schema extension can be canceled during any of the following states; Initializing, CreatingSnapshot, and UpdatingSchema.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.cancelSchemaExtension({
    xAmzTarget: XAmzTargetCancelSchemaExtension.DirectoryService20150416CancelSchemaExtension,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.CancelSchemaExtensionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .cancelSchemaExtension({
    xAmzTarget: XAmzTargetCancelSchemaExtension.DirectoryService20150416CancelSchemaExtension,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCancelSchemaExtension](src/models/xamz-target-cancel-schema-extension.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.cancelSchemaExtension(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.CancelSchemaExtensionError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.cancelSchemaExtension(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.CancelSchemaExtensionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>connectDirectory(request: AwsDirectoryService.ConnectDirectoryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.ConnectDirectoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an AD Connector to connect to a self-managed directory. Before you call ConnectDirectory, ensure that all of the required permissions have been explicitly granted through a policy. For details about what permissions are required to run the ConnectDirectory operation, see Directory Service API Permissions: Actions, Resources, and Conditions Reference.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.connectDirectory({
    xAmzTarget: XAmzTargetConnectDirectory.DirectoryService20150416ConnectDirectory,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.ConnectDirectoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .connectDirectory({ xAmzTarget: XAmzTargetConnectDirectory.DirectoryService20150416ConnectDirectory })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetConnectDirectory](src/models/xamz-target-connect-directory.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.connectDirectory(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.ConnectDirectoryError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.connectDirectory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.ConnectDirectoryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createAlias(request: AwsDirectoryService.CreateAliasRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.CreateAliasError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an alias for a directory and assigns the alias to the directory. The alias is used to construct the access URL for the directory, such as http://.awsapps.com. After an alias has been created, it cannot be deleted or reused, so this operation should only be used when absolutely necessary.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.createAlias({
    xAmzTarget: XAmzTargetCreateAlias.DirectoryService20150416CreateAlias,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.CreateAliasError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .createAlias({ xAmzTarget: XAmzTargetCreateAlias.DirectoryService20150416CreateAlias })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateAlias](src/models/xamz-target-create-alias.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.createAlias(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.CreateAliasError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.createAlias(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.CreateAliasError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createComputer(request: AwsDirectoryService.CreateComputerRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.CreateComputerError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an Active Directory computer object in the specified directory.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.createComputer({
    xAmzTarget: XAmzTargetCreateComputer.DirectoryService20150416CreateComputer,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.CreateComputerError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .createComputer({ xAmzTarget: XAmzTargetCreateComputer.DirectoryService20150416CreateComputer })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateComputer](src/models/xamz-target-create-computer.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.createComputer(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.CreateComputerError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.createComputer(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.CreateComputerError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createConditionalForwarder(request: AwsDirectoryService.CreateConditionalForwarderRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.CreateConditionalForwarderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a conditional forwarder associated with your Amazon Web Services directory. Conditional forwarders are required in order to set up a trust relationship with another domain. The conditional forwarder points to the trusted domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.createConditionalForwarder({
    xAmzTarget: XAmzTargetCreateConditionalForwarder.DirectoryService20150416CreateConditionalForwarder,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.CreateConditionalForwarderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .createConditionalForwarder({
    xAmzTarget: XAmzTargetCreateConditionalForwarder.DirectoryService20150416CreateConditionalForwarder,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateConditionalForwarder](src/models/xamz-target-create-conditional-forwarder.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.createConditionalForwarder(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.CreateConditionalForwarderError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.createConditionalForwarder(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.CreateConditionalForwarderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createDirectory(request: AwsDirectoryService.CreateDirectoryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.CreateDirectoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a Simple AD directory. For more information, see Simple Active Directory in the Directory Service Admin Guide. Before you call CreateDirectory, ensure that all of the required permissions have been explicitly granted through a policy. For details about what permissions are required to run the CreateDirectory operation, see Directory Service API Permissions: Actions, Resources, and Conditions Reference.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.createDirectory({
    xAmzTarget: XAmzTargetCreateDirectory.DirectoryService20150416CreateDirectory,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.CreateDirectoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .createDirectory({ xAmzTarget: XAmzTargetCreateDirectory.DirectoryService20150416CreateDirectory })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateDirectory](src/models/xamz-target-create-directory.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.createDirectory(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.CreateDirectoryError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.createDirectory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.CreateDirectoryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createLogSubscription(request: AwsDirectoryService.CreateLogSubscriptionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.CreateLogSubscriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a subscription to forward real-time Directory Service domain controller security logs to the specified Amazon CloudWatch log group in your Amazon Web Services account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.createLogSubscription({
    xAmzTarget: XAmzTargetCreateLogSubscription.DirectoryService20150416CreateLogSubscription,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.CreateLogSubscriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .createLogSubscription({
    xAmzTarget: XAmzTargetCreateLogSubscription.DirectoryService20150416CreateLogSubscription,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateLogSubscription](src/models/xamz-target-create-log-subscription.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.createLogSubscription(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.CreateLogSubscriptionError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.createLogSubscription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.CreateLogSubscriptionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createMicrosoftAd(request: AwsDirectoryService.CreateMicrosoftAdRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.CreateMicrosoftAdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a Microsoft AD directory in the Amazon Web Services Cloud. For more information, see Managed Microsoft AD in the Directory Service Admin Guide. Before you call CreateMicrosoftAD, ensure that all of the required permissions have been explicitly granted through a policy. For details about what permissions are required to run the CreateMicrosoftAD operation, see Directory Service API Permissions: Actions, Resources, and Conditions Reference.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.createMicrosoftAd({
    xAmzTarget: XAmzTargetCreateMicrosoftAd.DirectoryService20150416CreateMicrosoftAd,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.CreateMicrosoftAdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .createMicrosoftAd({ xAmzTarget: XAmzTargetCreateMicrosoftAd.DirectoryService20150416CreateMicrosoftAd })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateMicrosoftAd](src/models/xamz-target-create-microsoft-ad.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.createMicrosoftAd(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.CreateMicrosoftAdError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.createMicrosoftAd(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.CreateMicrosoftAdError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createSnapshot(request: AwsDirectoryService.CreateSnapshotRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.CreateSnapshotError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a snapshot of a Simple AD or Microsoft AD directory in the Amazon Web Services cloud. You cannot take snapshots of AD Connector directories.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.createSnapshot({
    xAmzTarget: XAmzTargetCreateSnapshot.DirectoryService20150416CreateSnapshot,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.CreateSnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .createSnapshot({ xAmzTarget: XAmzTargetCreateSnapshot.DirectoryService20150416CreateSnapshot })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateSnapshot](src/models/xamz-target-create-snapshot.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.createSnapshot(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.CreateSnapshotError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.createSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.CreateSnapshotError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createTrust(request: AwsDirectoryService.CreateTrustRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.CreateTrustError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Directory Service for Microsoft Active Directory allows you to configure trust relationships. For example, you can establish a trust between your Managed Microsoft AD directory, and your existing self-managed Microsoft Active Directory. This would allow you to provide users and groups access to resources in either domain, with a single set of credentials. This action initiates the creation of the Amazon Web Services side of a trust relationship between an Managed Microsoft AD directory and an external domain. You can create either a forest trust or an external trust.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.createTrust({
    xAmzTarget: XAmzTargetCreateTrust.DirectoryService20150416CreateTrust,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.CreateTrustError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .createTrust({ xAmzTarget: XAmzTargetCreateTrust.DirectoryService20150416CreateTrust })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateTrust](src/models/xamz-target-create-trust.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.createTrust(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.CreateTrustError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.createTrust(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.CreateTrustError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteConditionalForwarder(request: AwsDirectoryService.DeleteConditionalForwarderRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.DeleteConditionalForwarderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a conditional forwarder that has been set up for your Amazon Web Services directory.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.deleteConditionalForwarder({
    xAmzTarget: XAmzTargetDeleteConditionalForwarder.DirectoryService20150416DeleteConditionalForwarder,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.DeleteConditionalForwarderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .deleteConditionalForwarder({
    xAmzTarget: XAmzTargetDeleteConditionalForwarder.DirectoryService20150416DeleteConditionalForwarder,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteConditionalForwarder](src/models/xamz-target-delete-conditional-forwarder.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.deleteConditionalForwarder(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.DeleteConditionalForwarderError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.deleteConditionalForwarder(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.DeleteConditionalForwarderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDirectory(request: AwsDirectoryService.DeleteDirectoryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.DeleteDirectoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an Directory Service directory. Before you call DeleteDirectory, ensure that all of the required permissions have been explicitly granted through a policy. For details about what permissions are required to run the DeleteDirectory operation, see Directory Service API Permissions: Actions, Resources, and Conditions Reference.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.deleteDirectory({
    xAmzTarget: XAmzTargetDeleteDirectory.DirectoryService20150416DeleteDirectory,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.DeleteDirectoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .deleteDirectory({ xAmzTarget: XAmzTargetDeleteDirectory.DirectoryService20150416DeleteDirectory })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteDirectory](src/models/xamz-target-delete-directory.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.deleteDirectory(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.DeleteDirectoryError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.deleteDirectory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.DeleteDirectoryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteLogSubscription(request: AwsDirectoryService.DeleteLogSubscriptionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.DeleteLogSubscriptionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the specified log subscription.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.deleteLogSubscription({
    xAmzTarget: XAmzTargetDeleteLogSubscription.DirectoryService20150416DeleteLogSubscription,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.DeleteLogSubscriptionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .deleteLogSubscription({
    xAmzTarget: XAmzTargetDeleteLogSubscription.DirectoryService20150416DeleteLogSubscription,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteLogSubscription](src/models/xamz-target-delete-log-subscription.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.deleteLogSubscription(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.DeleteLogSubscriptionError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.deleteLogSubscription(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.DeleteLogSubscriptionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteSnapshot(request: AwsDirectoryService.DeleteSnapshotRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.DeleteSnapshotError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a directory snapshot.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.deleteSnapshot({
    xAmzTarget: XAmzTargetDeleteSnapshot.DirectoryService20150416DeleteSnapshot,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.DeleteSnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .deleteSnapshot({ xAmzTarget: XAmzTargetDeleteSnapshot.DirectoryService20150416DeleteSnapshot })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteSnapshot](src/models/xamz-target-delete-snapshot.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.deleteSnapshot(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.DeleteSnapshotError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.deleteSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.DeleteSnapshotError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteTrust(request: AwsDirectoryService.DeleteTrustRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.DeleteTrustError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an existing trust relationship between your Managed Microsoft AD directory and an external domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.deleteTrust({
    xAmzTarget: XAmzTargetDeleteTrust.DirectoryService20150416DeleteTrust,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.DeleteTrustError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .deleteTrust({ xAmzTarget: XAmzTargetDeleteTrust.DirectoryService20150416DeleteTrust })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteTrust](src/models/xamz-target-delete-trust.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.deleteTrust(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.DeleteTrustError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.deleteTrust(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.DeleteTrustError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deregisterCertificate(request: AwsDirectoryService.DeregisterCertificateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.DeregisterCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes from the system the certificate that was registered for secure LDAP or client certificate authentication.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.deregisterCertificate({
    xAmzTarget: XAmzTargetDeregisterCertificate.DirectoryService20150416DeregisterCertificate,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.DeregisterCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .deregisterCertificate({
    xAmzTarget: XAmzTargetDeregisterCertificate.DirectoryService20150416DeregisterCertificate,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeregisterCertificate](src/models/xamz-target-deregister-certificate.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.deregisterCertificate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.DeregisterCertificateError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.deregisterCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.DeregisterCertificateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deregisterEventTopic(request: AwsDirectoryService.DeregisterEventTopicRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.DeregisterEventTopicError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes the specified directory as a publisher to the specified Amazon SNS topic.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.deregisterEventTopic({
    xAmzTarget: XAmzTargetDeregisterEventTopic.DirectoryService20150416DeregisterEventTopic,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.DeregisterEventTopicError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .deregisterEventTopic({
    xAmzTarget: XAmzTargetDeregisterEventTopic.DirectoryService20150416DeregisterEventTopic,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeregisterEventTopic](src/models/xamz-target-deregister-event-topic.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.deregisterEventTopic(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.DeregisterEventTopicError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.deregisterEventTopic(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.DeregisterEventTopicError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeCertificate(request: AwsDirectoryService.DescribeCertificateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.DescribeCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Displays information about the certificate registered for secure LDAP or client certificate authentication.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.describeCertificate({
    xAmzTarget: XAmzTargetDescribeCertificate.DirectoryService20150416DescribeCertificate,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.DescribeCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .describeCertificate({
    xAmzTarget: XAmzTargetDescribeCertificate.DirectoryService20150416DescribeCertificate,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeCertificate](src/models/xamz-target-describe-certificate.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.describeCertificate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.DescribeCertificateError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.describeCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.DescribeCertificateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeClientAuthenticationSettings(request: AwsDirectoryService.DescribeClientAuthenticationSettingsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.DescribeClientAuthenticationSettingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about the type of client authentication for the specified directory, if the type is specified. If no type is specified, information about all client authentication types that are supported for the specified directory is retrieved. Currently, only SmartCard is supported.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.describeClientAuthenticationSettings({
    xAmzTarget:
      XAmzTargetDescribeClientAuthenticationSettings.DirectoryService20150416DescribeClientAuthenticationSettings,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.DescribeClientAuthenticationSettingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .describeClientAuthenticationSettings({
    xAmzTarget:
      XAmzTargetDescribeClientAuthenticationSettings.DirectoryService20150416DescribeClientAuthenticationSettings,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeClientAuthenticationSettings](src/models/xamz-target-describe-client-authentication-settings.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.describeClientAuthenticationSettings(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.DescribeClientAuthenticationSettingsError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.describeClientAuthenticationSettings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.DescribeClientAuthenticationSettingsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeConditionalForwarders(request: AwsDirectoryService.DescribeConditionalForwardersRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.DescribeConditionalForwardersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Obtains information about the conditional forwarders for this account. If no input parameters are provided for RemoteDomainNames, this request describes all conditional forwarders for the specified directory ID.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.describeConditionalForwarders({
    xAmzTarget: XAmzTargetDescribeConditionalForwarders.DirectoryService20150416DescribeConditionalForwarders,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.DescribeConditionalForwardersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .describeConditionalForwarders({
    xAmzTarget: XAmzTargetDescribeConditionalForwarders.DirectoryService20150416DescribeConditionalForwarders,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeConditionalForwarders](src/models/xamz-target-describe-conditional-forwarders.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.describeConditionalForwarders(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.DescribeConditionalForwardersError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.describeConditionalForwarders(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.DescribeConditionalForwardersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDirectories(request: AwsDirectoryService.DescribeDirectoriesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.DescribeDirectoriesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Obtains information about the directories that belong to this account. You can retrieve information about specific directories by passing the directory identifiers in the DirectoryIds parameter. Otherwise, all directories that belong to the current account are returned. This operation supports pagination with the use of the NextToken request and response parameters. If more results are available, the DescribeDirectoriesResult.NextToken member contains a token that you pass in the next call to DescribeDirectories to retrieve the next set of items. You can also specify a maximum number of return results with the Limit parameter.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.describeDirectories({
    xAmzTarget: XAmzTargetDescribeDirectories.DirectoryService20150416DescribeDirectories,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.DescribeDirectoriesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .describeDirectories({
    xAmzTarget: XAmzTargetDescribeDirectories.DirectoryService20150416DescribeDirectories,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeDirectories](src/models/xamz-target-describe-directories.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.describeDirectories(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.DescribeDirectoriesError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.describeDirectories(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.DescribeDirectoriesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDomainControllers(request: AwsDirectoryService.DescribeDomainControllersRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.DescribeDomainControllersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides information about any domain controllers in your directory.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.describeDomainControllers({
    xAmzTarget: XAmzTargetDescribeDomainControllers.DirectoryService20150416DescribeDomainControllers,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.DescribeDomainControllersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .describeDomainControllers({
    xAmzTarget: XAmzTargetDescribeDomainControllers.DirectoryService20150416DescribeDomainControllers,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeDomainControllers](src/models/xamz-target-describe-domain-controllers.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.describeDomainControllers(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.DescribeDomainControllersError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.describeDomainControllers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.DescribeDomainControllersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEventTopics(request: AwsDirectoryService.DescribeEventTopicsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.DescribeEventTopicsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Obtains information about which Amazon SNS topics receive status messages from the specified directory. If no input parameters are provided, such as DirectoryId or TopicName, this request describes all of the associations in the account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.describeEventTopics({
    xAmzTarget: XAmzTargetDescribeEventTopics.DirectoryService20150416DescribeEventTopics,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.DescribeEventTopicsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .describeEventTopics({
    xAmzTarget: XAmzTargetDescribeEventTopics.DirectoryService20150416DescribeEventTopics,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeEventTopics](src/models/xamz-target-describe-event-topics.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.describeEventTopics(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.DescribeEventTopicsError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.describeEventTopics(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.DescribeEventTopicsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeLdapsSettings(request: AwsDirectoryService.DescribeLdapsSettingsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.DescribeLdapsSettingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the status of LDAP security for the specified directory.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.describeLdapsSettings({
    xAmzTarget: XAmzTargetDescribeLdapsSettings.DirectoryService20150416DescribeLdapsSettings,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.DescribeLdapsSettingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .describeLdapsSettings({
    xAmzTarget: XAmzTargetDescribeLdapsSettings.DirectoryService20150416DescribeLdapsSettings,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeLdapsSettings](src/models/xamz-target-describe-ldaps-settings.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.describeLdapsSettings(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.DescribeLdapsSettingsError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.describeLdapsSettings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.DescribeLdapsSettingsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeRegions(request: AwsDirectoryService.DescribeRegionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.DescribeRegionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Provides information about the Regions that are configured for multi-Region replication.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.describeRegions({
    xAmzTarget: XAmzTargetDescribeRegions.DirectoryService20150416DescribeRegions,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.DescribeRegionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .describeRegions({ xAmzTarget: XAmzTargetDescribeRegions.DirectoryService20150416DescribeRegions })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeRegions](src/models/xamz-target-describe-regions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.describeRegions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.DescribeRegionsError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.describeRegions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.DescribeRegionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeSettings(request: AwsDirectoryService.DescribeSettingsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.DescribeSettingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about the configurable settings for the specified directory.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.describeSettings({
    xAmzTarget: XAmzTargetDescribeSettings.DirectoryService20150416DescribeSettings,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.DescribeSettingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .describeSettings({ xAmzTarget: XAmzTargetDescribeSettings.DirectoryService20150416DescribeSettings })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeSettings](src/models/xamz-target-describe-settings.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.describeSettings(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.DescribeSettingsError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.describeSettings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.DescribeSettingsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeSharedDirectories(request: AwsDirectoryService.DescribeSharedDirectoriesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.DescribeSharedDirectoriesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the shared directories in your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.describeSharedDirectories({
    xAmzTarget: XAmzTargetDescribeSharedDirectories.DirectoryService20150416DescribeSharedDirectories,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.DescribeSharedDirectoriesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .describeSharedDirectories({
    xAmzTarget: XAmzTargetDescribeSharedDirectories.DirectoryService20150416DescribeSharedDirectories,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeSharedDirectories](src/models/xamz-target-describe-shared-directories.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.describeSharedDirectories(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.DescribeSharedDirectoriesError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.describeSharedDirectories(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.DescribeSharedDirectoriesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeSnapshots(request: AwsDirectoryService.DescribeSnapshotsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.DescribeSnapshotsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Obtains information about the directory snapshots that belong to this account. This operation supports pagination with the use of the NextToken request and response parameters. If more results are available, the DescribeSnapshots.NextToken member contains a token that you pass in the next call to DescribeSnapshots to retrieve the next set of items. You can also specify a maximum number of return results with the Limit parameter.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.describeSnapshots({
    xAmzTarget: XAmzTargetDescribeSnapshots.DirectoryService20150416DescribeSnapshots,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.DescribeSnapshotsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .describeSnapshots({ xAmzTarget: XAmzTargetDescribeSnapshots.DirectoryService20150416DescribeSnapshots })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeSnapshots](src/models/xamz-target-describe-snapshots.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.describeSnapshots(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.DescribeSnapshotsError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.describeSnapshots(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.DescribeSnapshotsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeTrusts(request: AwsDirectoryService.DescribeTrustsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.DescribeTrustsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Obtains information about the trust relationships for this account. If no input parameters are provided, such as DirectoryId or TrustIds, this request describes all the trust relationships belonging to the account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.describeTrusts({
    xAmzTarget: XAmzTargetDescribeTrusts.DirectoryService20150416DescribeTrusts,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.DescribeTrustsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .describeTrusts({ xAmzTarget: XAmzTargetDescribeTrusts.DirectoryService20150416DescribeTrusts })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeTrusts](src/models/xamz-target-describe-trusts.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.describeTrusts(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.DescribeTrustsError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.describeTrusts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.DescribeTrustsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeUpdateDirectory(request: AwsDirectoryService.DescribeUpdateDirectoryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.DescribeUpdateDirectoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the updates of a directory for a particular update type.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.describeUpdateDirectory({
    xAmzTarget: XAmzTargetDescribeUpdateDirectory.DirectoryService20150416DescribeUpdateDirectory,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.DescribeUpdateDirectoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .describeUpdateDirectory({
    xAmzTarget: XAmzTargetDescribeUpdateDirectory.DirectoryService20150416DescribeUpdateDirectory,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeUpdateDirectory](src/models/xamz-target-describe-update-directory.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.describeUpdateDirectory(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.DescribeUpdateDirectoryError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.describeUpdateDirectory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.DescribeUpdateDirectoryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disableClientAuthentication(request: AwsDirectoryService.DisableClientAuthenticationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.DisableClientAuthenticationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disables alternative client authentication methods for the specified directory.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.disableClientAuthentication({
    xAmzTarget: XAmzTargetDisableClientAuthentication.DirectoryService20150416DisableClientAuthentication,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.DisableClientAuthenticationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .disableClientAuthentication({
    xAmzTarget: XAmzTargetDisableClientAuthentication.DirectoryService20150416DisableClientAuthentication,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDisableClientAuthentication](src/models/xamz-target-disable-client-authentication.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.disableClientAuthentication(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.DisableClientAuthenticationError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.disableClientAuthentication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.DisableClientAuthenticationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disableLdaps(request: AwsDirectoryService.DisableLdapsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.DisableLdapsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deactivates LDAP secure calls for the specified directory.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.disableLdaps({
    xAmzTarget: XAmzTargetDisableLdaps.DirectoryService20150416DisableLdaps,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.DisableLdapsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .disableLdaps({ xAmzTarget: XAmzTargetDisableLdaps.DirectoryService20150416DisableLdaps })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDisableLdaps](src/models/xamz-target-disable-ldaps.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.disableLdaps(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.DisableLdapsError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.disableLdaps(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.DisableLdapsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disableRadius(request: AwsDirectoryService.DisableRadiusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.DisableRadiusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disables multi-factor authentication (MFA) with the Remote Authentication Dial In User Service (RADIUS) server for an AD Connector or Microsoft AD directory.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.disableRadius({
    xAmzTarget: XAmzTargetDisableRadius.DirectoryService20150416DisableRadius,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.DisableRadiusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .disableRadius({ xAmzTarget: XAmzTargetDisableRadius.DirectoryService20150416DisableRadius })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDisableRadius](src/models/xamz-target-disable-radius.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.disableRadius(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.DisableRadiusError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.disableRadius(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.DisableRadiusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disableSso(request: AwsDirectoryService.DisableSsoRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.DisableSsoError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disables single-sign on for a directory.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.disableSso({
    xAmzTarget: XAmzTargetDisableSso.DirectoryService20150416DisableSso,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.DisableSsoError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .disableSso({ xAmzTarget: XAmzTargetDisableSso.DirectoryService20150416DisableSso })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDisableSso](src/models/xamz-target-disable-sso.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.disableSso(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.DisableSsoError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.disableSso(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.DisableSsoError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enableClientAuthentication(request: AwsDirectoryService.EnableClientAuthenticationRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.EnableClientAuthenticationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables alternative client authentication methods for the specified directory.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.enableClientAuthentication({
    xAmzTarget: XAmzTargetEnableClientAuthentication.DirectoryService20150416EnableClientAuthentication,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.EnableClientAuthenticationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .enableClientAuthentication({
    xAmzTarget: XAmzTargetEnableClientAuthentication.DirectoryService20150416EnableClientAuthentication,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetEnableClientAuthentication](src/models/xamz-target-enable-client-authentication.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.enableClientAuthentication(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.EnableClientAuthenticationError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.enableClientAuthentication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.EnableClientAuthenticationError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enableLdaps(request: AwsDirectoryService.EnableLdapsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.EnableLdapsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Activates the switch for the specific directory to always use LDAP secure calls.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.enableLdaps({
    xAmzTarget: XAmzTargetEnableLdaps.DirectoryService20150416EnableLdaps,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.EnableLdapsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .enableLdaps({ xAmzTarget: XAmzTargetEnableLdaps.DirectoryService20150416EnableLdaps })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetEnableLdaps](src/models/xamz-target-enable-ldaps.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.enableLdaps(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.EnableLdapsError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.enableLdaps(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.EnableLdapsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enableRadius(request: AwsDirectoryService.EnableRadiusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.EnableRadiusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables multi-factor authentication (MFA) with the Remote Authentication Dial In User Service (RADIUS) server for an AD Connector or Microsoft AD directory.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.enableRadius({
    xAmzTarget: XAmzTargetEnableRadius.DirectoryService20150416EnableRadius,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.EnableRadiusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .enableRadius({ xAmzTarget: XAmzTargetEnableRadius.DirectoryService20150416EnableRadius })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetEnableRadius](src/models/xamz-target-enable-radius.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.enableRadius(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.EnableRadiusError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.enableRadius(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.EnableRadiusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enableSso(request: AwsDirectoryService.EnableSsoRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.EnableSsoError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables single sign-on for a directory. Single sign-on allows users in your directory to access certain Amazon Web Services services from a computer joined to the directory without having to enter their credentials separately.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.enableSso({
    xAmzTarget: XAmzTargetEnableSso.DirectoryService20150416EnableSso,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.EnableSsoError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .enableSso({ xAmzTarget: XAmzTargetEnableSso.DirectoryService20150416EnableSso })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetEnableSso](src/models/xamz-target-enable-sso.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.enableSso(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.EnableSsoError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.enableSso(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.EnableSsoError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDirectoryLimits(request: AwsDirectoryService.GetDirectoryLimitsRequest, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.GetDirectoryLimitsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Obtains directory limit information for the current Region.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.getDirectoryLimits({
    xAmzTarget: XAmzTargetGetDirectoryLimits.DirectoryService20150416GetDirectoryLimits,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.GetDirectoryLimitsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .getDirectoryLimits({ xAmzTarget: XAmzTargetGetDirectoryLimits.DirectoryService20150416GetDirectoryLimits })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetDirectoryLimits](src/models/xamz-target-get-directory-limits.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.getDirectoryLimits(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.GetDirectoryLimitsError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.getDirectoryLimits(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.GetDirectoryLimitsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSnapshotLimits(request: AwsDirectoryService.GetSnapshotLimitsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.GetSnapshotLimitsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Obtains the manual snapshot limits for a directory.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.getSnapshotLimits({
    xAmzTarget: XAmzTargetGetSnapshotLimits.DirectoryService20150416GetSnapshotLimits,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.GetSnapshotLimitsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .getSnapshotLimits({ xAmzTarget: XAmzTargetGetSnapshotLimits.DirectoryService20150416GetSnapshotLimits })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetSnapshotLimits](src/models/xamz-target-get-snapshot-limits.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.getSnapshotLimits(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.GetSnapshotLimitsError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.getSnapshotLimits(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.GetSnapshotLimitsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCertificates(request: AwsDirectoryService.ListCertificatesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.ListCertificatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

For the specified directory, lists all the certificates registered for a secure LDAP or client certificate authentication.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.listCertificates({
    xAmzTarget: XAmzTargetListCertificates.DirectoryService20150416ListCertificates,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.ListCertificatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .listCertificates({ xAmzTarget: XAmzTargetListCertificates.DirectoryService20150416ListCertificates })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListCertificates](src/models/xamz-target-list-certificates.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.listCertificates(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.ListCertificatesError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.listCertificates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.ListCertificatesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listIpRoutes(request: AwsDirectoryService.ListIpRoutesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.ListIpRoutesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the address blocks that you have added to a directory.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.listIpRoutes({
    xAmzTarget: XAmzTargetListIpRoutes.DirectoryService20150416ListIpRoutes,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.ListIpRoutesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .listIpRoutes({ xAmzTarget: XAmzTargetListIpRoutes.DirectoryService20150416ListIpRoutes })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListIpRoutes](src/models/xamz-target-list-ip-routes.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.listIpRoutes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.ListIpRoutesError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.listIpRoutes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.ListIpRoutesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLogSubscriptions(request: AwsDirectoryService.ListLogSubscriptionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.ListLogSubscriptionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the active log subscriptions for the Amazon Web Services account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.listLogSubscriptions({
    xAmzTarget: XAmzTargetListLogSubscriptions.DirectoryService20150416ListLogSubscriptions,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.ListLogSubscriptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .listLogSubscriptions({
    xAmzTarget: XAmzTargetListLogSubscriptions.DirectoryService20150416ListLogSubscriptions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListLogSubscriptions](src/models/xamz-target-list-log-subscriptions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.listLogSubscriptions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.ListLogSubscriptionsError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.listLogSubscriptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.ListLogSubscriptionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSchemaExtensions(request: AwsDirectoryService.ListSchemaExtensionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.ListSchemaExtensionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all schema extensions applied to a Microsoft AD Directory.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.listSchemaExtensions({
    xAmzTarget: XAmzTargetListSchemaExtensions.DirectoryService20150416ListSchemaExtensions,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.ListSchemaExtensionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .listSchemaExtensions({
    xAmzTarget: XAmzTargetListSchemaExtensions.DirectoryService20150416ListSchemaExtensions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListSchemaExtensions](src/models/xamz-target-list-schema-extensions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.listSchemaExtensions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.ListSchemaExtensionsError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.listSchemaExtensions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.ListSchemaExtensionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResource(request: AwsDirectoryService.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all tags on a directory.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.DirectoryService20150416ListTagsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .listTagsForResource({
    xAmzTarget: XAmzTargetListTagsForResource.DirectoryService20150416ListTagsForResource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListTagsForResource](src/models/xamz-target-list-tags-for-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.listTagsForResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.ListTagsForResourceError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>registerCertificate(request: AwsDirectoryService.RegisterCertificateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.RegisterCertificateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Registers a certificate for a secure LDAP or client certificate authentication.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.registerCertificate({
    xAmzTarget: XAmzTargetRegisterCertificate.DirectoryService20150416RegisterCertificate,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.RegisterCertificateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .registerCertificate({
    xAmzTarget: XAmzTargetRegisterCertificate.DirectoryService20150416RegisterCertificate,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRegisterCertificate](src/models/xamz-target-register-certificate.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.registerCertificate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.RegisterCertificateError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.registerCertificate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.RegisterCertificateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>registerEventTopic(request: AwsDirectoryService.RegisterEventTopicRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.RegisterEventTopicError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates a directory with an Amazon SNS topic. This establishes the directory as a publisher to the specified Amazon SNS topic. You can then receive email or text (SMS) messages when the status of your directory changes. You get notified if your directory goes from an Active status to an Impaired or Inoperable status. You also receive a notification when the directory returns to an Active status.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.registerEventTopic({
    xAmzTarget: XAmzTargetRegisterEventTopic.DirectoryService20150416RegisterEventTopic,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.RegisterEventTopicError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .registerEventTopic({ xAmzTarget: XAmzTargetRegisterEventTopic.DirectoryService20150416RegisterEventTopic })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRegisterEventTopic](src/models/xamz-target-register-event-topic.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.registerEventTopic(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.RegisterEventTopicError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.registerEventTopic(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.RegisterEventTopicError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>rejectSharedDirectory(request: AwsDirectoryService.RejectSharedDirectoryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.RejectSharedDirectoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Rejects a directory sharing request that was sent from the directory owner account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.rejectSharedDirectory({
    xAmzTarget: XAmzTargetRejectSharedDirectory.DirectoryService20150416RejectSharedDirectory,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.RejectSharedDirectoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .rejectSharedDirectory({
    xAmzTarget: XAmzTargetRejectSharedDirectory.DirectoryService20150416RejectSharedDirectory,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRejectSharedDirectory](src/models/xamz-target-reject-shared-directory.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.rejectSharedDirectory(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.RejectSharedDirectoryError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.rejectSharedDirectory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.RejectSharedDirectoryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeIpRoutes(request: AwsDirectoryService.RemoveIpRoutesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.RemoveIpRoutesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes IP address blocks from a directory.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.removeIpRoutes({
    xAmzTarget: XAmzTargetRemoveIpRoutes.DirectoryService20150416RemoveIpRoutes,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.RemoveIpRoutesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .removeIpRoutes({ xAmzTarget: XAmzTargetRemoveIpRoutes.DirectoryService20150416RemoveIpRoutes })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRemoveIpRoutes](src/models/xamz-target-remove-ip-routes.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.removeIpRoutes(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.RemoveIpRoutesError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.removeIpRoutes(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.RemoveIpRoutesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeRegion(request: AwsDirectoryService.RemoveRegionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.RemoveRegionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops all replication and removes the domain controllers from the specified Region. You cannot remove the primary Region with this operation. Instead, use the DeleteDirectory API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.removeRegion({
    xAmzTarget: XAmzTargetRemoveRegion.DirectoryService20150416RemoveRegion,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.RemoveRegionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .removeRegion({ xAmzTarget: XAmzTargetRemoveRegion.DirectoryService20150416RemoveRegion })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRemoveRegion](src/models/xamz-target-remove-region.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.removeRegion(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.RemoveRegionError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.removeRegion(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.RemoveRegionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeTagsFromResource(request: AwsDirectoryService.RemoveTagsFromResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.RemoveTagsFromResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes tags from a directory.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.removeTagsFromResource({
    xAmzTarget: XAmzTargetRemoveTagsFromResource.DirectoryService20150416RemoveTagsFromResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.RemoveTagsFromResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .removeTagsFromResource({
    xAmzTarget: XAmzTargetRemoveTagsFromResource.DirectoryService20150416RemoveTagsFromResource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRemoveTagsFromResource](src/models/xamz-target-remove-tags-from-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.removeTagsFromResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.RemoveTagsFromResourceError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.removeTagsFromResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.RemoveTagsFromResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>resetUserPassword(request: AwsDirectoryService.ResetUserPasswordRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.ResetUserPasswordError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Resets the password for any user in your Managed Microsoft AD or Simple AD directory. Disabled users will become enabled and can be authenticated following the API call. You can reset the password for any user in your directory with the following exceptions: For Simple AD, you cannot reset the password for any user that is a member of either the Domain Admins or Enterprise Admins group except for the administrator user. For Managed Microsoft AD, you can only reset the password for a user that is in an OU based off of the NetBIOS name that you typed when you created your directory. For example, you cannot reset the password for a user in the Amazon Web Services Reserved OU. For more information about the OU structure for an Managed Microsoft AD directory, see What Gets Created in the Directory Service Administration Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.resetUserPassword({
    xAmzTarget: XAmzTargetResetUserPassword.DirectoryService20150416ResetUserPassword,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.ResetUserPasswordError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .resetUserPassword({ xAmzTarget: XAmzTargetResetUserPassword.DirectoryService20150416ResetUserPassword })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetResetUserPassword](src/models/xamz-target-reset-user-password.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.resetUserPassword(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.ResetUserPasswordError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.resetUserPassword(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.ResetUserPasswordError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>restoreFromSnapshot(request: AwsDirectoryService.RestoreFromSnapshotRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.RestoreFromSnapshotError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Restores a directory using an existing directory snapshot. When you restore a directory from a snapshot, any changes made to the directory after the snapshot date are overwritten. This action returns as soon as the restore operation is initiated. You can monitor the progress of the restore operation by calling the DescribeDirectories operation with the directory identifier. When the DirectoryDescription.Stage value changes to Active, the restore operation is complete.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.restoreFromSnapshot({
    xAmzTarget: XAmzTargetRestoreFromSnapshot.DirectoryService20150416RestoreFromSnapshot,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.RestoreFromSnapshotError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .restoreFromSnapshot({
    xAmzTarget: XAmzTargetRestoreFromSnapshot.DirectoryService20150416RestoreFromSnapshot,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRestoreFromSnapshot](src/models/xamz-target-restore-from-snapshot.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.restoreFromSnapshot(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.RestoreFromSnapshotError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.restoreFromSnapshot(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.RestoreFromSnapshotError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>shareDirectory(request: AwsDirectoryService.ShareDirectoryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.ShareDirectoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Shares a specified directory (DirectoryId) in your Amazon Web Services account (directory owner) with another Amazon Web Services account (directory consumer). With this operation you can use your directory from any Amazon Web Services account and from any Amazon VPC within an Amazon Web Services Region. When you share your Managed Microsoft AD directory, Directory Service creates a shared directory in the directory consumer account. This shared directory contains the metadata to provide access to the directory within the directory owner account. The shared directory is visible in all VPCs in the directory consumer account. The ShareMethod parameter determines whether the specified directory can be shared between Amazon Web Services accounts inside the same Amazon Web Services organization (ORGANIZATIONS). It also determines whether you can share the directory with any other Amazon Web Services account either inside or outside of the organization (HANDSHAKE). The ShareNotes parameter is only used when HANDSHAKE is called, which sends a directory sharing request to the directory consumer.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.shareDirectory({
    xAmzTarget: XAmzTargetShareDirectory.DirectoryService20150416ShareDirectory,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.ShareDirectoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .shareDirectory({ xAmzTarget: XAmzTargetShareDirectory.DirectoryService20150416ShareDirectory })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetShareDirectory](src/models/xamz-target-share-directory.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.shareDirectory(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.ShareDirectoryError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.shareDirectory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.ShareDirectoryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startSchemaExtension(request: AwsDirectoryService.StartSchemaExtensionRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.StartSchemaExtensionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Applies a schema extension to a Microsoft AD directory.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.startSchemaExtension({
    xAmzTarget: XAmzTargetStartSchemaExtension.DirectoryService20150416StartSchemaExtension,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.StartSchemaExtensionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .startSchemaExtension({
    xAmzTarget: XAmzTargetStartSchemaExtension.DirectoryService20150416StartSchemaExtension,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartSchemaExtension](src/models/xamz-target-start-schema-extension.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.startSchemaExtension(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.StartSchemaExtensionError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.startSchemaExtension(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.StartSchemaExtensionError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>unshareDirectory(request: AwsDirectoryService.UnshareDirectoryRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.UnshareDirectoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops the directory sharing between the directory owner and consumer accounts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.unshareDirectory({
    xAmzTarget: XAmzTargetUnshareDirectory.DirectoryService20150416UnshareDirectory,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.UnshareDirectoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .unshareDirectory({ xAmzTarget: XAmzTargetUnshareDirectory.DirectoryService20150416UnshareDirectory })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUnshareDirectory](src/models/xamz-target-unshare-directory.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.unshareDirectory(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.UnshareDirectoryError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.unshareDirectory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.UnshareDirectoryError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateConditionalForwarder(request: AwsDirectoryService.UpdateConditionalForwarderRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.UpdateConditionalForwarderError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a conditional forwarder that has been set up for your Amazon Web Services directory.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.updateConditionalForwarder({
    xAmzTarget: XAmzTargetUpdateConditionalForwarder.DirectoryService20150416UpdateConditionalForwarder,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.UpdateConditionalForwarderError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .updateConditionalForwarder({
    xAmzTarget: XAmzTargetUpdateConditionalForwarder.DirectoryService20150416UpdateConditionalForwarder,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateConditionalForwarder](src/models/xamz-target-update-conditional-forwarder.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.updateConditionalForwarder(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.UpdateConditionalForwarderError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.updateConditionalForwarder(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.UpdateConditionalForwarderError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDirectorySetup(request: AwsDirectoryService.UpdateDirectorySetupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.UpdateDirectorySetupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates directory configuration for the specified update type.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.updateDirectorySetup({
    xAmzTarget: XAmzTargetUpdateDirectorySetup.DirectoryService20150416UpdateDirectorySetup,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.UpdateDirectorySetupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .updateDirectorySetup({
    xAmzTarget: XAmzTargetUpdateDirectorySetup.DirectoryService20150416UpdateDirectorySetup,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateDirectorySetup](src/models/xamz-target-update-directory-setup.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.updateDirectorySetup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.UpdateDirectorySetupError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.updateDirectorySetup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.UpdateDirectorySetupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateNumberOfDomainControllers(request: AwsDirectoryService.UpdateNumberOfDomainControllersRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.UpdateNumberOfDomainControllersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds or removes domain controllers to or from the directory. Based on the difference between current value and new value (provided through this API call), domain controllers will be added or removed. It may take up to 45 minutes for any new domain controllers to become fully active once the requested number of domain controllers is updated. During this time, you cannot make another update request.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.updateNumberOfDomainControllers({
    xAmzTarget:
      XAmzTargetUpdateNumberOfDomainControllers.DirectoryService20150416UpdateNumberOfDomainControllers,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.UpdateNumberOfDomainControllersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .updateNumberOfDomainControllers({
    xAmzTarget:
      XAmzTargetUpdateNumberOfDomainControllers.DirectoryService20150416UpdateNumberOfDomainControllers,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateNumberOfDomainControllers](src/models/xamz-target-update-number-of-domain-controllers.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.updateNumberOfDomainControllers(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.UpdateNumberOfDomainControllersError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.updateNumberOfDomainControllers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.UpdateNumberOfDomainControllersError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateRadius(request: AwsDirectoryService.UpdateRadiusRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.UpdateRadiusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the Remote Authentication Dial In User Service (RADIUS) server information for an AD Connector or Microsoft AD directory.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.updateRadius({
    xAmzTarget: XAmzTargetUpdateRadius.DirectoryService20150416UpdateRadius,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.UpdateRadiusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .updateRadius({ xAmzTarget: XAmzTargetUpdateRadius.DirectoryService20150416UpdateRadius })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateRadius](src/models/xamz-target-update-radius.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.updateRadius(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.UpdateRadiusError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.updateRadius(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.UpdateRadiusError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateSettings(request: AwsDirectoryService.UpdateSettingsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.UpdateSettingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the configurable settings for the specified directory.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.updateSettings({
    xAmzTarget: XAmzTargetUpdateSettings.DirectoryService20150416UpdateSettings,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.UpdateSettingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .updateSettings({ xAmzTarget: XAmzTargetUpdateSettings.DirectoryService20150416UpdateSettings })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateSettings](src/models/xamz-target-update-settings.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.updateSettings(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.UpdateSettingsError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.updateSettings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.UpdateSettingsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateTrust(request: AwsDirectoryService.UpdateTrustRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.UpdateTrustError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the trust that has been set up between your Managed Microsoft AD directory and an self-managed Active Directory.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.updateTrust({
    xAmzTarget: XAmzTargetUpdateTrust.DirectoryService20150416UpdateTrust,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.UpdateTrustError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .updateTrust({ xAmzTarget: XAmzTargetUpdateTrust.DirectoryService20150416UpdateTrust })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateTrust](src/models/xamz-target-update-trust.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.updateTrust(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.UpdateTrustError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.updateTrust(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.UpdateTrustError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>verifyTrust(request: AwsDirectoryService.VerifyTrustRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AwsDirectoryService.VerifyTrustError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Directory Service for Microsoft Active Directory allows you to configure and verify trust relationships. This action verifies a trust relationship between your Managed Microsoft AD directory and an external domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.awsDirectoryService.verifyTrust({
    xAmzTarget: XAmzTargetVerifyTrust.DirectoryService20150416VerifyTrust,
  });
} catch (err) {
  // TODO: Handle 'err' of type AwsDirectoryService.VerifyTrustError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.awsDirectoryService
  .verifyTrust({ xAmzTarget: XAmzTargetVerifyTrust.DirectoryService20150416VerifyTrust })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetVerifyTrust](src/models/xamz-target-verify-trust.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.awsDirectoryService.verifyTrust(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AwsDirectoryService.VerifyTrustError](src/resources/aws-directory-service.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.awsDirectoryService.verifyTrust(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AwsDirectoryService.VerifyTrustError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CaEnrollmentPolicy

> Source: [CaEnrollmentPolicy](src/resources/ca-enrollment-policy.ts)

<details>
<summary><code>describeCaEnrollmentPolicy(request: CaEnrollmentPolicy.DescribeCaEnrollmentPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CaEnrollmentPolicy.DescribeCaEnrollmentPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves detailed information about the certificate authority (CA) enrollment policy for the specified directory. This policy determines how client certificates are automatically enrolled and managed through Amazon Web Services Private Certificate Authority.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.caEnrollmentPolicy.describeCaEnrollmentPolicy({
    xAmzTarget:
      XAmzTargetAwsDirectoryServiceCaEnrollmentPolicyApi.DirectoryService20150416DescribeCaEnrollmentPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type CaEnrollmentPolicy.DescribeCaEnrollmentPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.caEnrollmentPolicy
  .describeCaEnrollmentPolicy({
    xAmzTarget:
      XAmzTargetAwsDirectoryServiceCaEnrollmentPolicyApi.DirectoryService20150416DescribeCaEnrollmentPolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsDirectoryServiceCaEnrollmentPolicyApi](src/models/xamz-target-aws-directory-service-ca-enrollment-policy-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.caEnrollmentPolicy.describeCaEnrollmentPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CaEnrollmentPolicy.DescribeCaEnrollmentPolicyError](src/resources/ca-enrollment-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.caEnrollmentPolicy.describeCaEnrollmentPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CaEnrollmentPolicy.DescribeCaEnrollmentPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disableCaEnrollmentPolicy(request: CaEnrollmentPolicy.DisableCaEnrollmentPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CaEnrollmentPolicy.DisableCaEnrollmentPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disables the certificate authority (CA) enrollment policy for the specified directory. This stops automatic certificate enrollment and management for domain-joined clients, but does not affect existing certificates. Disabling the CA enrollment policy prevents new certificates from being automatically enrolled, but existing certificates remain valid and functional until they expire.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.caEnrollmentPolicy.disableCaEnrollmentPolicy({
    xAmzTarget: XAmzTargetDisableCaEnrollmentPolicy.DirectoryService20150416DisableCaEnrollmentPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type CaEnrollmentPolicy.DisableCaEnrollmentPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.caEnrollmentPolicy
  .disableCaEnrollmentPolicy({
    xAmzTarget: XAmzTargetDisableCaEnrollmentPolicy.DirectoryService20150416DisableCaEnrollmentPolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDisableCaEnrollmentPolicy](src/models/xamz-target-disable-ca-enrollment-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.caEnrollmentPolicy.disableCaEnrollmentPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CaEnrollmentPolicy.DisableCaEnrollmentPolicyError](src/resources/ca-enrollment-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.caEnrollmentPolicy.disableCaEnrollmentPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CaEnrollmentPolicy.DisableCaEnrollmentPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enableCaEnrollmentPolicy(request: CaEnrollmentPolicy.EnableCaEnrollmentPolicyRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, CaEnrollmentPolicy.EnableCaEnrollmentPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables certificate authority (CA) enrollment policy for the specified directory. This allows domain-joined clients to automatically request and receive certificates from the specified Amazon Web Services Private Certificate Authority. Before enabling CA enrollment, ensure that the PCA connector is properly configured and accessible from the directory. The connector must be in an active state and have the necessary permissions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.caEnrollmentPolicy.enableCaEnrollmentPolicy({
    xAmzTarget: XAmzTargetEnableCaEnrollmentPolicy.DirectoryService20150416EnableCaEnrollmentPolicy,
  });
} catch (err) {
  // TODO: Handle 'err' of type CaEnrollmentPolicy.EnableCaEnrollmentPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.caEnrollmentPolicy
  .enableCaEnrollmentPolicy({
    xAmzTarget: XAmzTargetEnableCaEnrollmentPolicy.DirectoryService20150416EnableCaEnrollmentPolicy,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetEnableCaEnrollmentPolicy](src/models/xamz-target-enable-ca-enrollment-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.caEnrollmentPolicy.enableCaEnrollmentPolicy(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[CaEnrollmentPolicy.EnableCaEnrollmentPolicyError](src/resources/ca-enrollment-policy.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.caEnrollmentPolicy.enableCaEnrollmentPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, CaEnrollmentPolicy.EnableCaEnrollmentPolicyError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DirectoryDataAccess

> Source: [DirectoryDataAccess](src/resources/directory-data-access.ts)

<details>
<summary><code>describeDirectoryDataAccess(request: DirectoryDataAccess.DescribeDirectoryDataAccessRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DirectoryDataAccess.DescribeDirectoryDataAccessError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Obtains status of directory data access enablement through the Directory Service Data API for the specified directory.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.directoryDataAccess.describeDirectoryDataAccess({
    xAmzTarget:
      XAmzTargetAwsDirectoryServiceDirectoryDataAccessApi.DirectoryService20150416DescribeDirectoryDataAccess,
  });
} catch (err) {
  // TODO: Handle 'err' of type DirectoryDataAccess.DescribeDirectoryDataAccessError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.directoryDataAccess
  .describeDirectoryDataAccess({
    xAmzTarget:
      XAmzTargetAwsDirectoryServiceDirectoryDataAccessApi.DirectoryService20150416DescribeDirectoryDataAccess,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAwsDirectoryServiceDirectoryDataAccessApi](src/models/xamz-target-aws-directory-service-directory-data-access-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.directoryDataAccess.describeDirectoryDataAccess(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DirectoryDataAccess.DescribeDirectoryDataAccessError](src/resources/directory-data-access.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.directoryDataAccess.describeDirectoryDataAccess(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DirectoryDataAccess.DescribeDirectoryDataAccessError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disableDirectoryDataAccess(request: DirectoryDataAccess.DisableDirectoryDataAccessRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DirectoryDataAccess.DisableDirectoryDataAccessError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deactivates access to directory data via the Directory Service Data API for the specified directory. For more information, see Directory Service Data API Reference.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.directoryDataAccess.disableDirectoryDataAccess({
    xAmzTarget: XAmzTargetDisableDirectoryDataAccess.DirectoryService20150416DisableDirectoryDataAccess,
  });
} catch (err) {
  // TODO: Handle 'err' of type DirectoryDataAccess.DisableDirectoryDataAccessError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.directoryDataAccess
  .disableDirectoryDataAccess({
    xAmzTarget: XAmzTargetDisableDirectoryDataAccess.DirectoryService20150416DisableDirectoryDataAccess,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDisableDirectoryDataAccess](src/models/xamz-target-disable-directory-data-access.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.directoryDataAccess.disableDirectoryDataAccess(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DirectoryDataAccess.DisableDirectoryDataAccessError](src/resources/directory-data-access.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.directoryDataAccess.disableDirectoryDataAccess(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DirectoryDataAccess.DisableDirectoryDataAccessError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enableDirectoryDataAccess(request: DirectoryDataAccess.EnableDirectoryDataAccessRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, DirectoryDataAccess.EnableDirectoryDataAccessError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables access to directory data via the Directory Service Data API for the specified directory. For more information, see Directory Service Data API Reference.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.directoryDataAccess.enableDirectoryDataAccess({
    xAmzTarget: XAmzTargetEnableDirectoryDataAccess.DirectoryService20150416EnableDirectoryDataAccess,
  });
} catch (err) {
  // TODO: Handle 'err' of type DirectoryDataAccess.EnableDirectoryDataAccessError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.directoryDataAccess
  .enableDirectoryDataAccess({
    xAmzTarget: XAmzTargetEnableDirectoryDataAccess.DirectoryService20150416EnableDirectoryDataAccess,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetEnableDirectoryDataAccess](src/models/xamz-target-enable-directory-data-access.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.directoryDataAccess.enableDirectoryDataAccess(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[DirectoryDataAccess.EnableDirectoryDataAccessError](src/resources/directory-data-access.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.directoryDataAccess.enableDirectoryDataAccess(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, DirectoryDataAccess.EnableDirectoryDataAccessError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Groupmemberships

> Source: [Groupmemberships](src/resources/groupmemberships.ts)

<details>
<summary><code>addGroupMember(request: Groupmemberships.AddGroupMemberRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Groupmemberships.AddGroupMemberError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds an existing user, group, or computer as a group member.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groupmemberships.addGroupMember({
    directoryId: "some example string",
    body: {
      groupName: "Marketing",
      memberName: "Pat Candella",
      memberRealm: "europe.example.com",
      clientToken: "550e8400-e29b-41d4-a716-446655440000",
    },
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Groupmemberships.AddGroupMemberError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groupmemberships
  .addGroupMember({
    directoryId: "some example string",
    body: {
      groupName: "Marketing",
      memberName: "Pat Candella",
      memberRealm: "europe.example.com",
      clientToken: "550e8400-e29b-41d4-a716-446655440000",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>directoryId</code> | <code>string</code> | The identifier (ID) of the directory that's associated with the group. |
| <code>body?</code> | <code>[GroupMembershipsAddGroupMemberRequest](src/models/group-memberships-add-group-member-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groupmemberships.addGroupMember(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Groupmemberships.AddGroupMemberError](src/resources/groupmemberships.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groupmemberships.addGroupMember(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Groupmemberships.AddGroupMemberError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listGroupMembers(request: Groupmemberships.ListGroupMembersRequest, options?: RequestOptions): ApiPromise&lt;ListGroupMembersResult, Groupmemberships.ListGroupMembersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns member information for the specified group. This operation supports pagination with the use of the NextToken request and response parameters. If more results are available, the ListGroupMembers.NextToken member contains a token that you pass in the next call to ListGroupMembers. This retrieves the next set of items. You can also specify a maximum number of return results with the MaxResults parameter.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groupmemberships.listGroupMembers({
    directoryId: "some example string",
    body: { realm: "examplecorp.com", memberRealm: "example.local", samAccountName: "marketing" },
  });
  // TODO: Handle 'response' of type ListGroupMembersResult
} catch (err) {
  // TODO: Handle 'err' of type Groupmemberships.ListGroupMembersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groupmemberships
  .listGroupMembers({
    directoryId: "some example string",
    body: { realm: "examplecorp.com", memberRealm: "example.local", samAccountName: "marketing" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListGroupMembersResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>directoryId</code> | <code>string</code> | The identifier (ID) of the directory that's associated with the group. |
| <code>body?</code> | <code>[GroupMembershipsListGroupMembersRequest](src/models/group-memberships-list-group-members-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groupmemberships.listGroupMembers(request)`

- **OnSuccess**: <code>[ListGroupMembersResult](src/models/list-group-members-result.ts)</code>
- **OnError**: throws <code>[Groupmemberships.ListGroupMembersError](src/resources/groupmemberships.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groupmemberships.listGroupMembers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListGroupMembersResult, Groupmemberships.ListGroupMembersError&gt;</code>, with `result.value` of type <code>[ListGroupMembersResult](src/models/list-group-members-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listGroupsForMember(request: Groupmemberships.ListGroupsForMemberRequest, options?: RequestOptions): ApiPromise&lt;ListGroupsForMemberResult, Groupmemberships.ListGroupsForMemberError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns group information for the specified member. This operation supports pagination with the use of the NextToken request and response parameters. If more results are available, the ListGroupsForMember.NextToken member contains a token that you pass in the next call to ListGroupsForMember. This retrieves the next set of items. You can also specify a maximum number of return results with the MaxResults parameter.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groupmemberships.listGroupsForMember({
    directoryId: "some example string",
    body: { realm: "examplecorp.com", memberRealm: "example.local", samAccountName: "twhitlock" },
  });
  // TODO: Handle 'response' of type ListGroupsForMemberResult
} catch (err) {
  // TODO: Handle 'err' of type Groupmemberships.ListGroupsForMemberError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groupmemberships
  .listGroupsForMember({
    directoryId: "some example string",
    body: { realm: "examplecorp.com", memberRealm: "example.local", samAccountName: "twhitlock" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListGroupsForMemberResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>directoryId</code> | <code>string</code> | The identifier (ID) of the directory that's associated with the member. |
| <code>body?</code> | <code>[GroupMembershipsListGroupsForMemberRequest](src/models/group-memberships-list-groups-for-member-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groupmemberships.listGroupsForMember(request)`

- **OnSuccess**: <code>[ListGroupsForMemberResult](src/models/list-groups-for-member-result.ts)</code>
- **OnError**: throws <code>[Groupmemberships.ListGroupsForMemberError](src/resources/groupmemberships.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groupmemberships.listGroupsForMember(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListGroupsForMemberResult, Groupmemberships.ListGroupsForMemberError&gt;</code>, with `result.value` of type <code>[ListGroupsForMemberResult](src/models/list-groups-for-member-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeGroupMember(request: Groupmemberships.RemoveGroupMemberRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Groupmemberships.RemoveGroupMemberError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a member from a group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groupmemberships.removeGroupMember({
    directoryId: "some example string",
    body: {
      groupName: "DevOps",
      memberName: "Pat Candella",
      memberRealm: "example.local",
      clientToken: "550e8400-e29b-41d4-a716-446655440000",
    },
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Groupmemberships.RemoveGroupMemberError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groupmemberships
  .removeGroupMember({
    directoryId: "some example string",
    body: {
      groupName: "DevOps",
      memberName: "Pat Candella",
      memberRealm: "example.local",
      clientToken: "550e8400-e29b-41d4-a716-446655440000",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>directoryId</code> | <code>string</code> | The identifier (ID) of the directory that's associated with the member. |
| <code>body?</code> | <code>[GroupMembershipsRemoveGroupMemberRequest](src/models/group-memberships-remove-group-member-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groupmemberships.removeGroupMember(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Groupmemberships.RemoveGroupMemberError](src/resources/groupmemberships.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groupmemberships.removeGroupMember(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Groupmemberships.RemoveGroupMemberError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Groups

> Source: [Groups](src/resources/groups.ts)

<details>
<summary><code>createGroup(request: Groups.CreateGroupRequest, options?: RequestOptions): ApiPromise&lt;CreateGroupResult, Groups.CreateGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groups.createGroup({
    directoryId: "some example string",
    body: {
      samAccountName: "AcctngMail",
      groupType: GroupType.Distribution,
      groupScope: GroupScopeGroupsCreateGroupRequest.DomainLocal,
      otherAttributes: {
        displayName: { s: "Acctng-mailing-list" },
        description: { s: "Accounting dept mailing list" },
      },
      clientToken: "550e8400-e29b-41d4-a716-446655440000",
    },
  });
  // TODO: Handle 'response' of type CreateGroupResult
} catch (err) {
  // TODO: Handle 'err' of type Groups.CreateGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groups
  .createGroup({
    directoryId: "some example string",
    body: {
      samAccountName: "AcctngMail",
      groupType: GroupType.Distribution,
      groupScope: GroupScopeGroupsCreateGroupRequest.DomainLocal,
      otherAttributes: {
        displayName: { s: "Acctng-mailing-list" },
        description: { s: "Accounting dept mailing list" },
      },
      clientToken: "550e8400-e29b-41d4-a716-446655440000",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateGroupResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>directoryId</code> | <code>string</code> | The identifier (ID) of the directory that's associated with the group. |
| <code>body?</code> | <code>[GroupsCreateGroupRequest](src/models/groups-create-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groups.createGroup(request)`

- **OnSuccess**: <code>[CreateGroupResult](src/models/create-group-result.ts)</code>
- **OnError**: throws <code>[Groups.CreateGroupError](src/resources/groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groups.createGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateGroupResult, Groups.CreateGroupError&gt;</code>, with `result.value` of type <code>[CreateGroupResult](src/models/create-group-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteGroup(request: Groups.DeleteGroupRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Groups.DeleteGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groups.deleteGroup({
    directoryId: "some example string",
    body: { samAccountName: "marketing", clientToken: "550e8400-e29b-41d4-a716-446655440000" },
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Groups.DeleteGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groups
  .deleteGroup({
    directoryId: "some example string",
    body: { samAccountName: "marketing", clientToken: "550e8400-e29b-41d4-a716-446655440000" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>directoryId</code> | <code>string</code> | The identifier (ID) of the directory that's associated with the group. |
| <code>body?</code> | <code>[GroupsDeleteGroupRequest](src/models/groups-delete-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groups.deleteGroup(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Groups.DeleteGroupError](src/resources/groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groups.deleteGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Groups.DeleteGroupError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeGroup(request: Groups.DescribeGroupRequest, options?: RequestOptions): ApiPromise&lt;DescribeGroupResult, Groups.DescribeGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a specific group.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groups.describeGroup({
    directoryId: "some example string",
    body: {
      realm: "example.domain.com",
      samAccountName: "DevOpsMail",
      otherAttributes: ["displayName", "description", "objectGUID"],
    },
  });
  // TODO: Handle 'response' of type DescribeGroupResult
} catch (err) {
  // TODO: Handle 'err' of type Groups.DescribeGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groups
  .describeGroup({
    directoryId: "some example string",
    body: {
      realm: "example.domain.com",
      samAccountName: "DevOpsMail",
      otherAttributes: ["displayName", "description", "objectGUID"],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeGroupResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>directoryId</code> | <code>string</code> | The Identifier (ID) of the directory associated with the group. |
| <code>body?</code> | <code>[GroupsDescribeGroupRequest](src/models/groups-describe-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groups.describeGroup(request)`

- **OnSuccess**: <code>[DescribeGroupResult](src/models/describe-group-result.ts)</code>
- **OnError**: throws <code>[Groups.DescribeGroupError](src/resources/groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groups.describeGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeGroupResult, Groups.DescribeGroupError&gt;</code>, with `result.value` of type <code>[DescribeGroupResult](src/models/describe-group-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listGroups(request: Groups.ListGroupsRequest, options?: RequestOptions): ApiPromise&lt;ListGroupsResult, Groups.ListGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns group information for the specified directory. This operation supports pagination with the use of the NextToken request and response parameters. If more results are available, the ListGroups.NextToken member contains a token that you pass in the next call to ListGroups. This retrieves the next set of items. You can also specify a maximum number of return results with the MaxResults parameter.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groups.listGroups({
    directoryId: "some example string",
    body: { realm: "examplecorp.com", nextToken: "123456", maxResults: 123 },
  });
  // TODO: Handle 'response' of type ListGroupsResult
} catch (err) {
  // TODO: Handle 'err' of type Groups.ListGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groups
  .listGroups({
    directoryId: "some example string",
    body: { realm: "examplecorp.com", nextToken: "123456", maxResults: 123 },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListGroupsResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>directoryId</code> | <code>string</code> | The identifier (ID) of the directory that's associated with the group. |
| <code>body?</code> | <code>[GroupsListGroupsRequest](src/models/groups-list-groups-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groups.listGroups(request)`

- **OnSuccess**: <code>[ListGroupsResult](src/models/list-groups-result.ts)</code>
- **OnError**: throws <code>[Groups.ListGroupsError](src/resources/groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groups.listGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListGroupsResult, Groups.ListGroupsError&gt;</code>, with `result.value` of type <code>[ListGroupsResult](src/models/list-groups-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchGroups(request: Groups.SearchGroupsRequest, options?: RequestOptions): ApiPromise&lt;SearchGroupsResult, Groups.SearchGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Searches the specified directory for a group. You can find groups that match the SearchString parameter with the value of their attributes included in the SearchString parameter. This operation supports pagination with the use of the NextToken request and response parameters. If more results are available, the SearchGroups.NextToken member contains a token that you pass in the next call to SearchGroups. This retrieves the next set of items. You can also specify a maximum number of return results with the MaxResults parameter.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groups.searchGroups({
    directoryId: "some example string",
    body: {
      searchString: "Security",
      searchAttributes: ["GroupScope"],
      realm: "examplecorp.com",
      nextToken: "123456",
      maxResults: 123,
    },
  });
  // TODO: Handle 'response' of type SearchGroupsResult
} catch (err) {
  // TODO: Handle 'err' of type Groups.SearchGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groups
  .searchGroups({
    directoryId: "some example string",
    body: {
      searchString: "Security",
      searchAttributes: ["GroupScope"],
      realm: "examplecorp.com",
      nextToken: "123456",
      maxResults: 123,
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SearchGroupsResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>directoryId</code> | <code>string</code> | The identifier (ID) of the directory that's associated with the group. |
| <code>body?</code> | <code>[GroupsSearchGroupsRequest](src/models/groups-search-groups-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groups.searchGroups(request)`

- **OnSuccess**: <code>[SearchGroupsResult](src/models/search-groups-result.ts)</code>
- **OnError**: throws <code>[Groups.SearchGroupsError](src/resources/groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groups.searchGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SearchGroupsResult, Groups.SearchGroupsError&gt;</code>, with `result.value` of type <code>[SearchGroupsResult](src/models/search-groups-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateGroup(request: Groups.UpdateGroupRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Groups.UpdateGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates group information.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.groups.updateGroup({
    directoryId: "some example string",
    body: {
      samAccountName: "GuestsLocal",
      groupType: GroupType.Security,
      groupScope: GroupScope.Global,
      otherAttributes: { preferredLanguage: { s: "English" }, co: { s: "US" } },
      updateType: UpdateTypeAwsDirectoryServiceGroupsApi.Replace,
      clientToken: "550e8400-e29b-41d4-a716-446655440000",
    },
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Groups.UpdateGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.groups
  .updateGroup({
    directoryId: "some example string",
    body: {
      samAccountName: "GuestsLocal",
      groupType: GroupType.Security,
      groupScope: GroupScope.Global,
      otherAttributes: { preferredLanguage: { s: "English" }, co: { s: "US" } },
      updateType: UpdateTypeAwsDirectoryServiceGroupsApi.Replace,
      clientToken: "550e8400-e29b-41d4-a716-446655440000",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>directoryId</code> | <code>string</code> | The identifier (ID) of the directory that's associated with the group. |
| <code>body?</code> | <code>[GroupsUpdateGroupRequest](src/models/groups-update-group-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.groups.updateGroup(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Groups.UpdateGroupError](src/resources/groups.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.groups.updateGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Groups.UpdateGroupError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>createHybridAd(request: Operations.CreateHybridAdRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CreateHybridAdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a hybrid directory that connects your self-managed Active Directory (AD) infrastructure and Amazon Web Services. You must have a successful directory assessment using StartADAssessment to validate your environment compatibility before you use this operation. Updates are applied asynchronously. Use DescribeDirectories to monitor the progress of directory creation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.createHybridAd({
    xAmzTarget: XAmzTargetCreateHybridAd.DirectoryService20150416CreateHybridAd,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateHybridAdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .createHybridAd({ xAmzTarget: XAmzTargetCreateHybridAd.DirectoryService20150416CreateHybridAd })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateHybridAd](src/models/xamz-target-create-hybrid-ad.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createHybridAd(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CreateHybridAdError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createHybridAd(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CreateHybridAdError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeHybridAdUpdate(request: Operations.DescribeHybridAdUpdateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeHybridAdUpdateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about update activities for a hybrid directory. This operation provides details about configuration changes, administrator account updates, and self-managed instance settings (IDs and DNS IPs).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeHybridAdUpdate({
    xAmzTarget: XAmzTargetDescribeHybridAdUpdate.DirectoryService20150416DescribeHybridAdUpdate,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeHybridAdUpdateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeHybridAdUpdate({
    xAmzTarget: XAmzTargetDescribeHybridAdUpdate.DirectoryService20150416DescribeHybridAdUpdate,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeHybridAdUpdate](src/models/xamz-target-describe-hybrid-ad-update.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeHybridAdUpdate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeHybridAdUpdateError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeHybridAdUpdate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeHybridAdUpdateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>restoreFromSnapshot2(request: Operations.RestoreFromSnapshot2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.RestoreFromSnapshot2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Restores a directory using an existing directory snapshot. When you restore a directory from a snapshot, any changes made to the directory after the snapshot date are overwritten. This action returns as soon as the restore operation is initiated. You can monitor the progress of the restore operation by calling the DescribeDirectories operation with the directory identifier. When the DirectoryDescription.Stage value changes to Active, the restore operation is complete.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.restoreFromSnapshot2({
    xAmzTarget: XAmzTargetRestoreFromSnapshot.DirectoryService20150416RestoreFromSnapshot,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.RestoreFromSnapshot2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .restoreFromSnapshot2({
    xAmzTarget: XAmzTargetRestoreFromSnapshot.DirectoryService20150416RestoreFromSnapshot,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRestoreFromSnapshot](src/models/xamz-target-restore-from-snapshot.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.restoreFromSnapshot2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.RestoreFromSnapshot2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.restoreFromSnapshot2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.RestoreFromSnapshot2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>shareDirectory2(request: Operations.ShareDirectory2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ShareDirectory2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Shares a specified directory (DirectoryId) in your Amazon Web Services account (directory owner) with another Amazon Web Services account (directory consumer). With this operation you can use your directory from any Amazon Web Services account and from any Amazon VPC within an Amazon Web Services Region. When you share your Managed Microsoft AD directory, Directory Service creates a shared directory in the directory consumer account. This shared directory contains the metadata to provide access to the directory within the directory owner account. The shared directory is visible in all VPCs in the directory consumer account. The ShareMethod parameter determines whether the specified directory can be shared between Amazon Web Services accounts inside the same Amazon Web Services organization (ORGANIZATIONS). It also determines whether you can share the directory with any other Amazon Web Services account either inside or outside of the organization (HANDSHAKE). The ShareNotes parameter is only used when HANDSHAKE is called, which sends a directory sharing request to the directory consumer.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.shareDirectory2({
    xAmzTarget: XAmzTargetShareDirectory.DirectoryService20150416ShareDirectory,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ShareDirectory2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .shareDirectory2({ xAmzTarget: XAmzTargetShareDirectory.DirectoryService20150416ShareDirectory })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetShareDirectory](src/models/xamz-target-share-directory.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.shareDirectory2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ShareDirectory2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.shareDirectory2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ShareDirectory2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>unshareDirectory2(request: Operations.UnshareDirectory2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UnshareDirectory2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops the directory sharing between the directory owner and consumer accounts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.unshareDirectory2({
    xAmzTarget: XAmzTargetUnshareDirectory.DirectoryService20150416UnshareDirectory,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UnshareDirectory2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .unshareDirectory2({ xAmzTarget: XAmzTargetUnshareDirectory.DirectoryService20150416UnshareDirectory })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUnshareDirectory](src/models/xamz-target-unshare-directory.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.unshareDirectory2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UnshareDirectory2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.unshareDirectory2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UnshareDirectory2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateHybridAd(request: Operations.UpdateHybridAdRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UpdateHybridAdError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the configuration of an existing hybrid directory. You can recover hybrid directory administrator account or modify self-managed instance settings. Updates are applied asynchronously. Use DescribeHybridADUpdate to monitor the progress of configuration changes. The InstanceIds must have a one-to-one correspondence with CustomerDnsIps, meaning that if the IP address for instance i-10243410 is 10.24.34.100 and the IP address for instance i-10243420 is 10.24.34.200, then the input arrays must maintain the same order relationship, either [10.24.34.100, 10.24.34.200] paired with [i-10243410, i-10243420] or [10.24.34.200, 10.24.34.100] paired with [i-10243420, i-10243410]. You must provide at least one update to UpdateHybridADRequest$HybridAdministratorAccountUpdate or UpdateHybridADRequest$SelfManagedInstancesSettings.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.updateHybridAd({
    xAmzTarget: XAmzTargetUpdateHybridAd.DirectoryService20150416UpdateHybridAd,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateHybridAdError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateHybridAd({ xAmzTarget: XAmzTargetUpdateHybridAd.DirectoryService20150416UpdateHybridAd })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateHybridAd](src/models/xamz-target-update-hybrid-ad.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateHybridAd(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UpdateHybridAdError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateHybridAd(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UpdateHybridAdError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>verifyTrust2(request: Operations.VerifyTrust2Request, options?: RequestOptions): ApiPromise&lt;undefined, Operations.VerifyTrust2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Directory Service for Microsoft Active Directory allows you to configure and verify trust relationships. This action verifies a trust relationship between your Managed Microsoft AD directory and an external domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.verifyTrust2({
    xAmzTarget: XAmzTargetVerifyTrust.DirectoryService20150416VerifyTrust,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.VerifyTrust2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .verifyTrust2({ xAmzTarget: XAmzTargetVerifyTrust.DirectoryService20150416VerifyTrust })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetVerifyTrust](src/models/xamz-target-verify-trust.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.verifyTrust2(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.VerifyTrust2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.verifyTrust2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.VerifyTrust2Error&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Users

> Source: [Users](src/resources/users.ts)

<details>
<summary><code>createUser(request: Users.CreateUserRequest, options?: RequestOptions): ApiPromise&lt;CreateUserResult, Users.CreateUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new user.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.users.createUser({
    directoryId: "some example string",
    body: {
      samAccountName: "pcandella",
      emailAddress: "pcandella@exampledomain.com",
      givenName: "Pat Candella",
      surname: "Candella",
      otherAttributes: { department: { s: "HR" }, homePhone: { s: "212-555-0100" } },
      clientToken: "550e8400-e29b-41d4-a716-446655440000",
    },
  });
  // TODO: Handle 'response' of type CreateUserResult
} catch (err) {
  // TODO: Handle 'err' of type Users.CreateUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.users
  .createUser({
    directoryId: "some example string",
    body: {
      samAccountName: "pcandella",
      emailAddress: "pcandella@exampledomain.com",
      givenName: "Pat Candella",
      surname: "Candella",
      otherAttributes: { department: { s: "HR" }, homePhone: { s: "212-555-0100" } },
      clientToken: "550e8400-e29b-41d4-a716-446655440000",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateUserResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>directoryId</code> | <code>string</code> | The identifier (ID) of the directory that’s associated with the user. |
| <code>body?</code> | <code>[UsersCreateUserRequest](src/models/users-create-user-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.users.createUser(request)`

- **OnSuccess**: <code>[CreateUserResult](src/models/create-user-result.ts)</code>
- **OnError**: throws <code>[Users.CreateUserError](src/resources/users.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.users.createUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateUserResult, Users.CreateUserError&gt;</code>, with `result.value` of type <code>[CreateUserResult](src/models/create-user-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteUser(request: Users.DeleteUserRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Users.DeleteUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a user.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.users.deleteUser({
    directoryId: "some example string",
    body: { samAccountName: "pcandella", clientToken: "550e8400-e29b-41d4-a716-446655440000" },
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Users.DeleteUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.users
  .deleteUser({
    directoryId: "some example string",
    body: { samAccountName: "pcandella", clientToken: "550e8400-e29b-41d4-a716-446655440000" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>directoryId</code> | <code>string</code> | The identifier (ID) of the directory that's associated with the user. |
| <code>body?</code> | <code>[UsersDeleteUserRequest](src/models/users-delete-user-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.users.deleteUser(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Users.DeleteUserError](src/resources/users.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.users.deleteUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Users.DeleteUserError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeUser(request: Users.DescribeUserRequest, options?: RequestOptions): ApiPromise&lt;DescribeUserResult, Users.DescribeUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns information about a specific user.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.users.describeUser({
    directoryId: "some example string",
    body: {
      samAccountName: "twhitlock",
      otherAttributes: ["department", "manager", "ipPhone", "pwdLastSet"],
      realm: "examplecorp.com",
    },
  });
  // TODO: Handle 'response' of type DescribeUserResult
} catch (err) {
  // TODO: Handle 'err' of type Users.DescribeUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.users
  .describeUser({
    directoryId: "some example string",
    body: {
      samAccountName: "twhitlock",
      otherAttributes: ["department", "manager", "ipPhone", "pwdLastSet"],
      realm: "examplecorp.com",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeUserResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>directoryId</code> | <code>string</code> | The identifier (ID) of the directory that's associated with the user. |
| <code>body?</code> | <code>[UsersDescribeUserRequest](src/models/users-describe-user-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.users.describeUser(request)`

- **OnSuccess**: <code>[DescribeUserResult](src/models/describe-user-result.ts)</code>
- **OnError**: throws <code>[Users.DescribeUserError](src/resources/users.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.users.describeUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeUserResult, Users.DescribeUserError&gt;</code>, with `result.value` of type <code>[DescribeUserResult](src/models/describe-user-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disableUser(request: Users.DisableUserRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Users.DisableUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deactivates an active user account. For information about how to enable an inactive user account, see ResetUserPassword in the Directory Service API Reference.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.users.disableUser({
    directoryId: "some example string",
    body: { samAccountName: "twhitlock", clientToken: "550e8400-e29b-41d4-a716-446655440000" },
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Users.DisableUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.users
  .disableUser({
    directoryId: "some example string",
    body: { samAccountName: "twhitlock", clientToken: "550e8400-e29b-41d4-a716-446655440000" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>directoryId</code> | <code>string</code> | The identifier (ID) of the directory that's associated with the user. |
| <code>body?</code> | <code>[UsersDisableUserRequest](src/models/users-disable-user-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.users.disableUser(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Users.DisableUserError](src/resources/users.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.users.disableUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Users.DisableUserError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listUsers(request: Users.ListUsersRequest, options?: RequestOptions): ApiPromise&lt;ListUsersResult, Users.ListUsersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns user information for the specified directory. This operation supports pagination with the use of the NextToken request and response parameters. If more results are available, the ListUsers.NextToken member contains a token that you pass in the next call to ListUsers. This retrieves the next set of items. You can also specify a maximum number of return results with the MaxResults parameter.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.users.listUsers({
    directoryId: "some example string",
    body: { realm: "examplecorp.com" },
  });
  // TODO: Handle 'response' of type ListUsersResult
} catch (err) {
  // TODO: Handle 'err' of type Users.ListUsersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.users
  .listUsers({ directoryId: "some example string", body: { realm: "examplecorp.com" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListUsersResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>directoryId</code> | <code>string</code> | The identifier (ID) of the directory that's associated with the user. |
| <code>body?</code> | <code>[UsersListUsersRequest](src/models/users-list-users-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.users.listUsers(request)`

- **OnSuccess**: <code>[ListUsersResult](src/models/list-users-result.ts)</code>
- **OnError**: throws <code>[Users.ListUsersError](src/resources/users.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.users.listUsers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListUsersResult, Users.ListUsersError&gt;</code>, with `result.value` of type <code>[ListUsersResult](src/models/list-users-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>searchUsers(request: Users.SearchUsersRequest, options?: RequestOptions): ApiPromise&lt;SearchUsersResult, Users.SearchUsersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Searches the specified directory for a user. You can find users that match the SearchString parameter with the value of their attributes included in the SearchString parameter. This operation supports pagination with the use of the NextToken request and response parameters. If more results are available, the SearchUsers.NextToken member contains a token that you pass in the next call to SearchUsers. This retrieves the next set of items. You can also specify a maximum number of return results with the MaxResults parameter.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.users.searchUsers({
    directoryId: "some example string",
    body: { realm: "examplecorp.com", searchString: "DevOps", searchAttributes: ["department"] },
  });
  // TODO: Handle 'response' of type SearchUsersResult
} catch (err) {
  // TODO: Handle 'err' of type Users.SearchUsersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.users
  .searchUsers({
    directoryId: "some example string",
    body: { realm: "examplecorp.com", searchString: "DevOps", searchAttributes: ["department"] },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SearchUsersResult
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>directoryId</code> | <code>string</code> | The identifier (ID) of the directory that's associated with the user. |
| <code>body?</code> | <code>[UsersSearchUsersRequest](src/models/users-search-users-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.users.searchUsers(request)`

- **OnSuccess**: <code>[SearchUsersResult](src/models/search-users-result.ts)</code>
- **OnError**: throws <code>[Users.SearchUsersError](src/resources/users.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.users.searchUsers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SearchUsersResult, Users.SearchUsersError&gt;</code>, with `result.value` of type <code>[SearchUsersResult](src/models/search-users-result.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateUser(request: Users.UpdateUserRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Users.UpdateUserError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates user information.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.users.updateUser({
    directoryId: "some example string",
    body: {
      samAccountName: "twhitlock",
      emailAddress: "twhitlock@examplecorp.com",
      givenName: "Terry",
      surname: "Whitlock",
      otherAttributes: {
        telephoneNumber: { s: "212-555-1111" },
        homePhone: { s: "333-333-3333" },
        physicalDeliveryOfficeName: { s: "Example Company" },
        streetAddress: { s: "123 Any Street" },
        postalCode: { s: "54321" },
        st: { s: "WA" },
        co: { s: "US" },
      },
      updateType: UpdateTypeAwsDirectoryServiceGroupsApi.Add,
      clientToken: "550e8400-e29b-41d4-a716-446655440000",
    },
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Users.UpdateUserError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.users
  .updateUser({
    directoryId: "some example string",
    body: {
      samAccountName: "twhitlock",
      emailAddress: "twhitlock@examplecorp.com",
      givenName: "Terry",
      surname: "Whitlock",
      otherAttributes: {
        telephoneNumber: { s: "212-555-1111" },
        homePhone: { s: "333-333-3333" },
        physicalDeliveryOfficeName: { s: "Example Company" },
        streetAddress: { s: "123 Any Street" },
        postalCode: { s: "54321" },
        st: { s: "WA" },
        co: { s: "US" },
      },
      updateType: UpdateTypeAwsDirectoryServiceGroupsApi.Add,
      clientToken: "550e8400-e29b-41d4-a716-446655440000",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>directoryId</code> | <code>string</code> | The identifier (ID) of the directory that's associated with the user. |
| <code>body?</code> | <code>[UsersUpdateUserRequest](src/models/users-update-user-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.users.updateUser(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Users.UpdateUserError](src/resources/users.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.users.updateUser(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Users.UpdateUserError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonDirectoryServiceError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

