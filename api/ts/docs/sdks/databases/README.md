# Databases

## Overview

Database operations

### Available Operations

* [connectDatabase](#connectdatabase) - Connect database
* [createBranch](#createbranch) - Create database branch
* [createDatabase](#createdatabase) - Create database
* [disconnectDatabase](#disconnectdatabase) - Disconnect database
* [listBranches](#listbranches) - List database branches
* [listDatabases](#listdatabases) - List databases

## connectDatabase

Connect a database that already exists in PlanetScale to a project.

Unkey reads the database from PlanetScale with the PlanetScale account of the workspace. Nothing changes in PlanetScale.

After this, connect an environment of the project to a branch of the database to give its deployments a database URL.

**Important**:
- The workspace must have exactly one PlanetScale account connected. With more than one you get a `412`.
- The databases can be in any organization that the PlanetScale account can see. `integrations.planetscale.listOrganizations` lists them.
- A database that is already connected to the project gets a `409`.

The workspace must have the `databases`, `connections` and `app_v2` flags. Without them you get a `403`.

**Required Permissions**

Your root key must have one of the following permissions:
- `unkey:v1:<workspace_id>:projects/*/databases/*#write` (to connect a database to any project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/*#write` (to connect a database to one project)

Replace `<workspace_id>` with the authenticated workspace ID.


### Example Usage: alreadyConnected

<!-- UsageSnippet language="typescript" operationID="databases.connectDatabase" method="post" path="/v2/databases.connectDatabase" example="alreadyConnected" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.connectDatabase({
    project: "proj_1234abcd",
    planetscale: {
      organization: "acme",
      database: "payments",
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesConnectDatabase } from "@unkey/api/funcs/databasesConnectDatabase.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesConnectDatabase(unkey, {
    project: "proj_1234abcd",
    planetscale: {
      organization: "acme",
      database: "payments",
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("databasesConnectDatabase failed:", res.error);
  }
}

run();
```
### Example Usage: connect

<!-- UsageSnippet language="typescript" operationID="databases.connectDatabase" method="post" path="/v2/databases.connectDatabase" example="connect" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.connectDatabase({
    project: "payments-service",
    planetscale: {
      organization: "acme",
      database: "payments",
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesConnectDatabase } from "@unkey/api/funcs/databasesConnectDatabase.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesConnectDatabase(unkey, {
    project: "payments-service",
    planetscale: {
      organization: "acme",
      database: "payments",
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("databasesConnectDatabase failed:", res.error);
  }
}

run();
```
### Example Usage: connected

<!-- UsageSnippet language="typescript" operationID="databases.connectDatabase" method="post" path="/v2/databases.connectDatabase" example="connected" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.connectDatabase({
    project: "proj_1234abcd",
    planetscale: {
      organization: "acme",
      database: "payments",
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesConnectDatabase } from "@unkey/api/funcs/databasesConnectDatabase.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesConnectDatabase(unkey, {
    project: "proj_1234abcd",
    planetscale: {
      organization: "acme",
      database: "payments",
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("databasesConnectDatabase failed:", res.error);
  }
}

run();
```
### Example Usage: databaseNotFound

<!-- UsageSnippet language="typescript" operationID="databases.connectDatabase" method="post" path="/v2/databases.connectDatabase" example="databaseNotFound" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.connectDatabase({
    project: "proj_1234abcd",
    planetscale: {
      organization: "acme",
      database: "payments",
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesConnectDatabase } from "@unkey/api/funcs/databasesConnectDatabase.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesConnectDatabase(unkey, {
    project: "proj_1234abcd",
    planetscale: {
      organization: "acme",
      database: "payments",
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("databasesConnectDatabase failed:", res.error);
  }
}

run();
```
### Example Usage: projectNotFound

<!-- UsageSnippet language="typescript" operationID="databases.connectDatabase" method="post" path="/v2/databases.connectDatabase" example="projectNotFound" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.connectDatabase({
    project: "proj_1234abcd",
    planetscale: {
      organization: "acme",
      database: "payments",
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesConnectDatabase } from "@unkey/api/funcs/databasesConnectDatabase.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesConnectDatabase(unkey, {
    project: "proj_1234abcd",
    planetscale: {
      organization: "acme",
      database: "payments",
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("databasesConnectDatabase failed:", res.error);
  }
}

run();
```
### Example Usage: reconnectRequired

<!-- UsageSnippet language="typescript" operationID="databases.connectDatabase" method="post" path="/v2/databases.connectDatabase" example="reconnectRequired" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.connectDatabase({
    project: "proj_1234abcd",
    planetscale: {
      organization: "acme",
      database: "payments",
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesConnectDatabase } from "@unkey/api/funcs/databasesConnectDatabase.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesConnectDatabase(unkey, {
    project: "proj_1234abcd",
    planetscale: {
      organization: "acme",
      database: "payments",
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("databasesConnectDatabase failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [components.V2DatabasesConnectDatabaseRequestBody](../../models/components/v2databasesconnectdatabaserequestbody.md)                                                           | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[components.V2DatabasesConnectDatabaseResponseBody](../../models/components/v2databasesconnectdatabaseresponsebody.md)\>**

### Errors

| Error Type                             | Status Code                            | Content Type                           |
| -------------------------------------- | -------------------------------------- | -------------------------------------- |
| errors.BadRequestErrorResponse         | 400                                    | application/json                       |
| errors.UnauthorizedErrorResponse       | 401                                    | application/json                       |
| errors.ForbiddenErrorResponse          | 403                                    | application/json                       |
| errors.NotFoundErrorResponse           | 404                                    | application/json                       |
| errors.ConflictErrorResponse           | 409                                    | application/json                       |
| errors.PreconditionFailedErrorResponse | 412                                    | application/json                       |
| errors.TooManyRequestsErrorResponse    | 429                                    | application/json                       |
| errors.InternalServerErrorResponse     | 500                                    | application/json                       |
| errors.ServiceUnavailableErrorResponse | 503                                    | application/json                       |
| errors.APIError                        | 4XX, 5XX                               | \*/\*                                  |

## createBranch

Create a branch of a PlanetScale database that is connected to a project. PlanetScale bills the new branch.

The new branch starts from `parent`, or from the default branch of the database without it. A Postgres branch is created as a single node, without replicas.

The response has the id of the new branch. PlanetScale is still creating the branch when the response comes back. List the branches of the database to see when it is ready.

**Important**:
- The database and the parent branch must be ready. If one is not, you get a `412`.
- A branch name that the database already has gets a `409`.
- If PlanetScale refuses the create, for example because it does not offer the cluster size, you get a `412`.

The workspace must have the `databases`, `connections` and `app_v2` flags. Without them you get a `403`.

**Required Permissions**

Your root key must have one of the following permissions:
- `unkey:v1:<workspace_id>:projects/*/databases/*#write` (to create a branch of any database)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/*#write` (to create a branch of any database of one project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/<database_id>#write` (to create a branch of one database)

Replace `<workspace_id>` with the authenticated workspace ID.


### Example Usage: branchExists

<!-- UsageSnippet language="typescript" operationID="databases.createBranch" method="post" path="/v2/databases.createBranch" example="branchExists" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.createBranch({
    project: "proj_1234abcd",
    database: "proj_1234abcd",
    name: "preview",
    parent: "main",
    cluster: {
      size: "PS_10_AWS_ARM",
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesCreateBranch } from "@unkey/api/funcs/databasesCreateBranch.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesCreateBranch(unkey, {
    project: "proj_1234abcd",
    database: "proj_1234abcd",
    name: "preview",
    parent: "main",
    cluster: {
      size: "PS_10_AWS_ARM",
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("databasesCreateBranch failed:", res.error);
  }
}

run();
```
### Example Usage: created

<!-- UsageSnippet language="typescript" operationID="databases.createBranch" method="post" path="/v2/databases.createBranch" example="created" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.createBranch({
    project: "proj_1234abcd",
    database: "proj_1234abcd",
    name: "preview",
    parent: "main",
    cluster: {
      size: "PS_10_AWS_ARM",
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesCreateBranch } from "@unkey/api/funcs/databasesCreateBranch.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesCreateBranch(unkey, {
    project: "proj_1234abcd",
    database: "proj_1234abcd",
    name: "preview",
    parent: "main",
    cluster: {
      size: "PS_10_AWS_ARM",
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("databasesCreateBranch failed:", res.error);
  }
}

run();
```
### Example Usage: databaseNotFound

<!-- UsageSnippet language="typescript" operationID="databases.createBranch" method="post" path="/v2/databases.createBranch" example="databaseNotFound" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.createBranch({
    project: "proj_1234abcd",
    database: "proj_1234abcd",
    name: "preview",
    parent: "main",
    cluster: {
      size: "PS_10_AWS_ARM",
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesCreateBranch } from "@unkey/api/funcs/databasesCreateBranch.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesCreateBranch(unkey, {
    project: "proj_1234abcd",
    database: "proj_1234abcd",
    name: "preview",
    parent: "main",
    cluster: {
      size: "PS_10_AWS_ARM",
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("databasesCreateBranch failed:", res.error);
  }
}

run();
```
### Example Usage: fromParent

<!-- UsageSnippet language="typescript" operationID="databases.createBranch" method="post" path="/v2/databases.createBranch" example="fromParent" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.createBranch({
    project: "proj_1234abcd",
    database: "psdb_1234abcd",
    name: "staging",
    parent: "main",
    cluster: {
      size: "PS_10_AWS_ARM",
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesCreateBranch } from "@unkey/api/funcs/databasesCreateBranch.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesCreateBranch(unkey, {
    project: "proj_1234abcd",
    database: "psdb_1234abcd",
    name: "staging",
    parent: "main",
    cluster: {
      size: "PS_10_AWS_ARM",
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("databasesCreateBranch failed:", res.error);
  }
}

run();
```
### Example Usage: notReady

<!-- UsageSnippet language="typescript" operationID="databases.createBranch" method="post" path="/v2/databases.createBranch" example="notReady" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.createBranch({
    project: "proj_1234abcd",
    database: "proj_1234abcd",
    name: "preview",
    parent: "main",
    cluster: {
      size: "PS_10_AWS_ARM",
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesCreateBranch } from "@unkey/api/funcs/databasesCreateBranch.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesCreateBranch(unkey, {
    project: "proj_1234abcd",
    database: "proj_1234abcd",
    name: "preview",
    parent: "main",
    cluster: {
      size: "PS_10_AWS_ARM",
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("databasesCreateBranch failed:", res.error);
  }
}

run();
```
### Example Usage: parentNotFound

<!-- UsageSnippet language="typescript" operationID="databases.createBranch" method="post" path="/v2/databases.createBranch" example="parentNotFound" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.createBranch({
    project: "proj_1234abcd",
    database: "proj_1234abcd",
    name: "preview",
    parent: "main",
    cluster: {
      size: "PS_10_AWS_ARM",
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesCreateBranch } from "@unkey/api/funcs/databasesCreateBranch.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesCreateBranch(unkey, {
    project: "proj_1234abcd",
    database: "proj_1234abcd",
    name: "preview",
    parent: "main",
    cluster: {
      size: "PS_10_AWS_ARM",
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("databasesCreateBranch failed:", res.error);
  }
}

run();
```
### Example Usage: preview

<!-- UsageSnippet language="typescript" operationID="databases.createBranch" method="post" path="/v2/databases.createBranch" example="preview" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.createBranch({
    project: "payments-service",
    database: "payments",
    name: "preview",
    cluster: {
      size: "PS_DEV_AWS_ARM",
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesCreateBranch } from "@unkey/api/funcs/databasesCreateBranch.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesCreateBranch(unkey, {
    project: "payments-service",
    database: "payments",
    name: "preview",
    cluster: {
      size: "PS_DEV_AWS_ARM",
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("databasesCreateBranch failed:", res.error);
  }
}

run();
```
### Example Usage: refused

<!-- UsageSnippet language="typescript" operationID="databases.createBranch" method="post" path="/v2/databases.createBranch" example="refused" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.createBranch({
    project: "proj_1234abcd",
    database: "proj_1234abcd",
    name: "preview",
    parent: "main",
    cluster: {
      size: "PS_10_AWS_ARM",
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesCreateBranch } from "@unkey/api/funcs/databasesCreateBranch.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesCreateBranch(unkey, {
    project: "proj_1234abcd",
    database: "proj_1234abcd",
    name: "preview",
    parent: "main",
    cluster: {
      size: "PS_10_AWS_ARM",
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("databasesCreateBranch failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [components.V2DatabasesCreateBranchRequestBody](../../models/components/v2databasescreatebranchrequestbody.md)                                                                 | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[components.V2DatabasesCreateBranchResponseBody](../../models/components/v2databasescreatebranchresponsebody.md)\>**

### Errors

| Error Type                             | Status Code                            | Content Type                           |
| -------------------------------------- | -------------------------------------- | -------------------------------------- |
| errors.BadRequestErrorResponse         | 400                                    | application/json                       |
| errors.UnauthorizedErrorResponse       | 401                                    | application/json                       |
| errors.ForbiddenErrorResponse          | 403                                    | application/json                       |
| errors.NotFoundErrorResponse           | 404                                    | application/json                       |
| errors.ConflictErrorResponse           | 409                                    | application/json                       |
| errors.PreconditionFailedErrorResponse | 412                                    | application/json                       |
| errors.TooManyRequestsErrorResponse    | 429                                    | application/json                       |
| errors.InternalServerErrorResponse     | 500                                    | application/json                       |
| errors.ServiceUnavailableErrorResponse | 503                                    | application/json                       |
| errors.APIError                        | 4XX, 5XX                               | \*/\*                                  |

## createDatabase

Create a new database in PlanetScale and connect it to a project. PlanetScale bills the database from the moment it is created.

Unkey checks the project and the PlanetScale account first, so a request that cannot be connected creates nothing.

The new database is not ready at once. List the databases of the project to see when its availability is `ready`.

**Important**:
- The workspace must have exactly one PlanetScale account connected. With more than one you get a `412`.
- The database can be in any organization that the PlanetScale account can see. `integrations.planetscale.listOrganizations` lists them.
- A region that `integrations.planetscale.listRegions` does not list gets a `400`.
- If the organization already has a database with this name, you get a `409`.
- If PlanetScale does not confirm the create, you get a `503`. The database can exist. Check the organization in PlanetScale before you try again, so you are not billed twice.
- If PlanetScale created the database but Unkey could not connect it, you get a `409` with the type `database_created_not_connected`. PlanetScale bills that database. Connect it with `databases.connectDatabase`, or delete it in PlanetScale.

The workspace must have the `databases`, `connections` and `app_v2` flags. Without them you get a `403`.

**Required Permissions**

Your root key must have one of the following permissions:
- `unkey:v1:<workspace_id>:projects/*/databases/*#write` (to create a database in any project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/*#write` (to create a database in one project)

Replace `<workspace_id>` with the authenticated workspace ID.


### Example Usage: created

<!-- UsageSnippet language="typescript" operationID="databases.createDatabase" method="post" path="/v2/databases.createDatabase" example="created" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.createDatabase({
    project: "proj_1234abcd",
    planetscale: {
      organization: "acme",
      database: "payments",
    },
    engine: "postgresql",
    region: "us-east",
    cluster: {
      type: "ha",
      size: "PS_10_AWS_ARM",
    },
    storage: {
      mibMin: 10240,
      mibMax: 102400,
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesCreateDatabase } from "@unkey/api/funcs/databasesCreateDatabase.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesCreateDatabase(unkey, {
    project: "proj_1234abcd",
    planetscale: {
      organization: "acme",
      database: "payments",
    },
    engine: "postgresql",
    region: "us-east",
    cluster: {
      type: "ha",
      size: "PS_10_AWS_ARM",
    },
    storage: {
      mibMin: 10240,
      mibMax: 102400,
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("databasesCreateDatabase failed:", res.error);
  }
}

run();
```
### Example Usage: createdNotConnected

<!-- UsageSnippet language="typescript" operationID="databases.createDatabase" method="post" path="/v2/databases.createDatabase" example="createdNotConnected" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.createDatabase({
    project: "proj_1234abcd",
    planetscale: {
      organization: "acme",
      database: "payments",
    },
    engine: "postgresql",
    region: "us-east",
    cluster: {
      type: "ha",
      size: "PS_10_AWS_ARM",
    },
    storage: {
      mibMin: 10240,
      mibMax: 102400,
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesCreateDatabase } from "@unkey/api/funcs/databasesCreateDatabase.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesCreateDatabase(unkey, {
    project: "proj_1234abcd",
    planetscale: {
      organization: "acme",
      database: "payments",
    },
    engine: "postgresql",
    region: "us-east",
    cluster: {
      type: "ha",
      size: "PS_10_AWS_ARM",
    },
    storage: {
      mibMin: 10240,
      mibMax: 102400,
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("databasesCreateDatabase failed:", res.error);
  }
}

run();
```
### Example Usage: nameTaken

<!-- UsageSnippet language="typescript" operationID="databases.createDatabase" method="post" path="/v2/databases.createDatabase" example="nameTaken" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.createDatabase({
    project: "proj_1234abcd",
    planetscale: {
      organization: "acme",
      database: "payments",
    },
    engine: "postgresql",
    region: "us-east",
    cluster: {
      type: "ha",
      size: "PS_10_AWS_ARM",
    },
    storage: {
      mibMin: 10240,
      mibMax: 102400,
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesCreateDatabase } from "@unkey/api/funcs/databasesCreateDatabase.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesCreateDatabase(unkey, {
    project: "proj_1234abcd",
    planetscale: {
      organization: "acme",
      database: "payments",
    },
    engine: "postgresql",
    region: "us-east",
    cluster: {
      type: "ha",
      size: "PS_10_AWS_ARM",
    },
    storage: {
      mibMin: 10240,
      mibMax: 102400,
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("databasesCreateDatabase failed:", res.error);
  }
}

run();
```
### Example Usage: planetscaleForbids

<!-- UsageSnippet language="typescript" operationID="databases.createDatabase" method="post" path="/v2/databases.createDatabase" example="planetscaleForbids" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.createDatabase({
    project: "proj_1234abcd",
    planetscale: {
      organization: "acme",
      database: "payments",
    },
    engine: "postgresql",
    region: "us-east",
    cluster: {
      type: "ha",
      size: "PS_10_AWS_ARM",
    },
    storage: {
      mibMin: 10240,
      mibMax: 102400,
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesCreateDatabase } from "@unkey/api/funcs/databasesCreateDatabase.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesCreateDatabase(unkey, {
    project: "proj_1234abcd",
    planetscale: {
      organization: "acme",
      database: "payments",
    },
    engine: "postgresql",
    region: "us-east",
    cluster: {
      type: "ha",
      size: "PS_10_AWS_ARM",
    },
    storage: {
      mibMin: 10240,
      mibMax: 102400,
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("databasesCreateDatabase failed:", res.error);
  }
}

run();
```
### Example Usage: postgres

<!-- UsageSnippet language="typescript" operationID="databases.createDatabase" method="post" path="/v2/databases.createDatabase" example="postgres" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.createDatabase({
    project: "payments-service",
    planetscale: {
      organization: "acme",
      database: "payments",
    },
    engine: "postgresql",
    region: "us-east",
    cluster: {
      type: "ha",
      size: "PS_10_AWS_ARM",
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesCreateDatabase } from "@unkey/api/funcs/databasesCreateDatabase.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesCreateDatabase(unkey, {
    project: "payments-service",
    planetscale: {
      organization: "acme",
      database: "payments",
    },
    engine: "postgresql",
    region: "us-east",
    cluster: {
      type: "ha",
      size: "PS_10_AWS_ARM",
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("databasesCreateDatabase failed:", res.error);
  }
}

run();
```
### Example Usage: projectNotFound

<!-- UsageSnippet language="typescript" operationID="databases.createDatabase" method="post" path="/v2/databases.createDatabase" example="projectNotFound" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.createDatabase({
    project: "proj_1234abcd",
    planetscale: {
      organization: "acme",
      database: "payments",
    },
    engine: "postgresql",
    region: "us-east",
    cluster: {
      type: "ha",
      size: "PS_10_AWS_ARM",
    },
    storage: {
      mibMin: 10240,
      mibMax: 102400,
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesCreateDatabase } from "@unkey/api/funcs/databasesCreateDatabase.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesCreateDatabase(unkey, {
    project: "proj_1234abcd",
    planetscale: {
      organization: "acme",
      database: "payments",
    },
    engine: "postgresql",
    region: "us-east",
    cluster: {
      type: "ha",
      size: "PS_10_AWS_ARM",
    },
    storage: {
      mibMin: 10240,
      mibMax: 102400,
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("databasesCreateDatabase failed:", res.error);
  }
}

run();
```
### Example Usage: refused

<!-- UsageSnippet language="typescript" operationID="databases.createDatabase" method="post" path="/v2/databases.createDatabase" example="refused" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.createDatabase({
    project: "proj_1234abcd",
    planetscale: {
      organization: "acme",
      database: "payments",
    },
    engine: "postgresql",
    region: "us-east",
    cluster: {
      type: "ha",
      size: "PS_10_AWS_ARM",
    },
    storage: {
      mibMin: 10240,
      mibMax: 102400,
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesCreateDatabase } from "@unkey/api/funcs/databasesCreateDatabase.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesCreateDatabase(unkey, {
    project: "proj_1234abcd",
    planetscale: {
      organization: "acme",
      database: "payments",
    },
    engine: "postgresql",
    region: "us-east",
    cluster: {
      type: "ha",
      size: "PS_10_AWS_ARM",
    },
    storage: {
      mibMin: 10240,
      mibMax: 102400,
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("databasesCreateDatabase failed:", res.error);
  }
}

run();
```
### Example Usage: regionNotAws

<!-- UsageSnippet language="typescript" operationID="databases.createDatabase" method="post" path="/v2/databases.createDatabase" example="regionNotAws" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.createDatabase({
    project: "proj_1234abcd",
    planetscale: {
      organization: "acme",
      database: "payments",
    },
    engine: "postgresql",
    region: "us-east",
    cluster: {
      type: "ha",
      size: "PS_10_AWS_ARM",
    },
    storage: {
      mibMin: 10240,
      mibMax: 102400,
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesCreateDatabase } from "@unkey/api/funcs/databasesCreateDatabase.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesCreateDatabase(unkey, {
    project: "proj_1234abcd",
    planetscale: {
      organization: "acme",
      database: "payments",
    },
    engine: "postgresql",
    region: "us-east",
    cluster: {
      type: "ha",
      size: "PS_10_AWS_ARM",
    },
    storage: {
      mibMin: 10240,
      mibMax: 102400,
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("databasesCreateDatabase failed:", res.error);
  }
}

run();
```
### Example Usage: unconfirmed

<!-- UsageSnippet language="typescript" operationID="databases.createDatabase" method="post" path="/v2/databases.createDatabase" example="unconfirmed" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.createDatabase({
    project: "proj_1234abcd",
    planetscale: {
      organization: "acme",
      database: "payments",
    },
    engine: "postgresql",
    region: "us-east",
    cluster: {
      type: "ha",
      size: "PS_10_AWS_ARM",
    },
    storage: {
      mibMin: 10240,
      mibMax: 102400,
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesCreateDatabase } from "@unkey/api/funcs/databasesCreateDatabase.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesCreateDatabase(unkey, {
    project: "proj_1234abcd",
    planetscale: {
      organization: "acme",
      database: "payments",
    },
    engine: "postgresql",
    region: "us-east",
    cluster: {
      type: "ha",
      size: "PS_10_AWS_ARM",
    },
    storage: {
      mibMin: 10240,
      mibMax: 102400,
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("databasesCreateDatabase failed:", res.error);
  }
}

run();
```
### Example Usage: withStorage

<!-- UsageSnippet language="typescript" operationID="databases.createDatabase" method="post" path="/v2/databases.createDatabase" example="withStorage" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.createDatabase({
    project: "proj_1234abcd",
    planetscale: {
      organization: "acme",
      database: "analytics",
    },
    engine: "postgresql",
    region: "us-east",
    cluster: {
      type: "single",
      size: "PS_10_AWS_ARM",
    },
    storage: {
      mibMin: 10240,
      mibMax: 102400,
    },
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesCreateDatabase } from "@unkey/api/funcs/databasesCreateDatabase.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesCreateDatabase(unkey, {
    project: "proj_1234abcd",
    planetscale: {
      organization: "acme",
      database: "analytics",
    },
    engine: "postgresql",
    region: "us-east",
    cluster: {
      type: "single",
      size: "PS_10_AWS_ARM",
    },
    storage: {
      mibMin: 10240,
      mibMax: 102400,
    },
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("databasesCreateDatabase failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [components.V2DatabasesCreateDatabaseRequestBody](../../models/components/v2databasescreatedatabaserequestbody.md)                                                             | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[components.V2DatabasesCreateDatabaseResponseBody](../../models/components/v2databasescreatedatabaseresponsebody.md)\>**

### Errors

| Error Type                             | Status Code                            | Content Type                           |
| -------------------------------------- | -------------------------------------- | -------------------------------------- |
| errors.BadRequestErrorResponse         | 400                                    | application/json                       |
| errors.UnauthorizedErrorResponse       | 401                                    | application/json                       |
| errors.ForbiddenErrorResponse          | 403                                    | application/json                       |
| errors.NotFoundErrorResponse           | 404                                    | application/json                       |
| errors.ConflictErrorResponse           | 409                                    | application/json                       |
| errors.PreconditionFailedErrorResponse | 412                                    | application/json                       |
| errors.TooManyRequestsErrorResponse    | 429                                    | application/json                       |
| errors.InternalServerErrorResponse     | 500                                    | application/json                       |
| errors.ServiceUnavailableErrorResponse | 503                                    | application/json                       |
| errors.APIError                        | 4XX, 5XX                               | \*/\*                                  |

## disconnectDatabase

Disconnect a database from a project, and every environment from the database. The database stays in PlanetScale, and nothing changes there except that the credentials of deployments are deleted.

The response comes at once, and Unkey does the disconnect after it, usually within seconds:
- It deletes the connections of the environments to the database.
- It deletes, in PlanetScale, the credentials that deployments have for the database. A deployment that runs loses its access to the database.
- It removes the database from the project.

Until then, `databases.listDatabases` still lists the database. Unkey retries a failed delete on its own.

If Unkey has lost its access to PlanetScale while deployments have credentials for the database, it cannot delete them, and you get a `412`. Connect PlanetScale again, then send the request again.

The workspace must have the `databases`, `connections` and `app_v2` flags. Without them you get a `403`.

**Required Permissions**

Your root key must have one of the following permissions:
- `unkey:v1:<workspace_id>:projects/*/databases/*#delete` (to disconnect any database)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/*#delete` (to disconnect any database of one project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/<database_id>#delete` (to disconnect one database)

Replace `<workspace_id>` with the authenticated workspace ID.


### Example Usage: byId

<!-- UsageSnippet language="typescript" operationID="databases.disconnectDatabase" method="post" path="/v2/databases.disconnectDatabase" example="byId" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.disconnectDatabase({
    project: "proj_1234abcd",
    database: "psdb_1234abcd",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesDisconnectDatabase } from "@unkey/api/funcs/databasesDisconnectDatabase.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesDisconnectDatabase(unkey, {
    project: "proj_1234abcd",
    database: "psdb_1234abcd",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("databasesDisconnectDatabase failed:", res.error);
  }
}

run();
```
### Example Usage: byName

<!-- UsageSnippet language="typescript" operationID="databases.disconnectDatabase" method="post" path="/v2/databases.disconnectDatabase" example="byName" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.disconnectDatabase({
    project: "payments-service",
    database: "payments",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesDisconnectDatabase } from "@unkey/api/funcs/databasesDisconnectDatabase.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesDisconnectDatabase(unkey, {
    project: "payments-service",
    database: "payments",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("databasesDisconnectDatabase failed:", res.error);
  }
}

run();
```
### Example Usage: databaseNotFound

<!-- UsageSnippet language="typescript" operationID="databases.disconnectDatabase" method="post" path="/v2/databases.disconnectDatabase" example="databaseNotFound" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.disconnectDatabase({
    project: "proj_1234abcd",
    database: "proj_1234abcd",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesDisconnectDatabase } from "@unkey/api/funcs/databasesDisconnectDatabase.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesDisconnectDatabase(unkey, {
    project: "proj_1234abcd",
    database: "proj_1234abcd",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("databasesDisconnectDatabase failed:", res.error);
  }
}

run();
```
### Example Usage: disconnected

<!-- UsageSnippet language="typescript" operationID="databases.disconnectDatabase" method="post" path="/v2/databases.disconnectDatabase" example="disconnected" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.disconnectDatabase({
    project: "proj_1234abcd",
    database: "proj_1234abcd",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesDisconnectDatabase } from "@unkey/api/funcs/databasesDisconnectDatabase.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesDisconnectDatabase(unkey, {
    project: "proj_1234abcd",
    database: "proj_1234abcd",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("databasesDisconnectDatabase failed:", res.error);
  }
}

run();
```
### Example Usage: reconnectRequired

<!-- UsageSnippet language="typescript" operationID="databases.disconnectDatabase" method="post" path="/v2/databases.disconnectDatabase" example="reconnectRequired" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.disconnectDatabase({
    project: "proj_1234abcd",
    database: "proj_1234abcd",
  });

  console.log(result);
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesDisconnectDatabase } from "@unkey/api/funcs/databasesDisconnectDatabase.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesDisconnectDatabase(unkey, {
    project: "proj_1234abcd",
    database: "proj_1234abcd",
  });
  if (res.ok) {
    const { value: result } = res;
    console.log(result);
  } else {
    console.log("databasesDisconnectDatabase failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [components.V2DatabasesDisconnectDatabaseRequestBody](../../models/components/v2databasesdisconnectdatabaserequestbody.md)                                                     | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[components.V2DatabasesDisconnectDatabaseResponseBody](../../models/components/v2databasesdisconnectdatabaseresponsebody.md)\>**

### Errors

| Error Type                             | Status Code                            | Content Type                           |
| -------------------------------------- | -------------------------------------- | -------------------------------------- |
| errors.BadRequestErrorResponse         | 400                                    | application/json                       |
| errors.UnauthorizedErrorResponse       | 401                                    | application/json                       |
| errors.ForbiddenErrorResponse          | 403                                    | application/json                       |
| errors.NotFoundErrorResponse           | 404                                    | application/json                       |
| errors.PreconditionFailedErrorResponse | 412                                    | application/json                       |
| errors.TooManyRequestsErrorResponse    | 429                                    | application/json                       |
| errors.InternalServerErrorResponse     | 500                                    | application/json                       |
| errors.APIError                        | 4XX, 5XX                               | \*/\*                                  |

## listBranches

List the branches of a PlanetScale database that is connected to a project.

Name the database by its Unkey id or by its name in PlanetScale. If two databases of the project have the name, you get a `400` and must use the id.

An environment connects to a branch, not to a database. Use this to get the id of the branch before you connect an environment.

The branches come from PlanetScale at the time of the request. Nothing is cached. Results are paginated; when `hasMore` is true, pass the returned `cursor` to fetch the next page.

**Important**: the workspace must have a PlanetScale account connected. Without one you get a `404`. If PlanetScale refuses the connection, you get a `412` and must connect PlanetScale again.

The workspace must have the `databases`, `connections` and `app_v2` flags. Without them you get a `403`.

**Required Permissions**

Your root key must have one of the following permissions:
- `unkey:v1:<workspace_id>:projects/*/databases/*#read` (to read the databases of any project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/*#read` (to read the databases of one project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/<database_id>#read` (to read one database)

Replace `<workspace_id>` with the authenticated workspace ID.


### Example Usage: ambiguousName

<!-- UsageSnippet language="typescript" operationID="databases.listBranches" method="post" path="/v2/databases.listBranches" example="ambiguousName" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.listBranches({
    project: "proj_1234abcd",
    database: "proj_1234abcd",
    cursor: "2",
  });

  for await (const page of result) {
    console.log(page);
  }
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesListBranches } from "@unkey/api/funcs/databasesListBranches.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesListBranches(unkey, {
    project: "proj_1234abcd",
    database: "proj_1234abcd",
    cursor: "2",
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("databasesListBranches failed:", res.error);
  }
}

run();
```
### Example Usage: branches

<!-- UsageSnippet language="typescript" operationID="databases.listBranches" method="post" path="/v2/databases.listBranches" example="branches" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.listBranches({
    project: "proj_1234abcd",
    database: "proj_1234abcd",
    cursor: "2",
  });

  for await (const page of result) {
    console.log(page);
  }
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesListBranches } from "@unkey/api/funcs/databasesListBranches.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesListBranches(unkey, {
    project: "proj_1234abcd",
    database: "proj_1234abcd",
    cursor: "2",
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("databasesListBranches failed:", res.error);
  }
}

run();
```
### Example Usage: byId

<!-- UsageSnippet language="typescript" operationID="databases.listBranches" method="post" path="/v2/databases.listBranches" example="byId" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.listBranches({
    project: "proj_1234abcd",
    database: "psdb_1234abcd",
  });

  for await (const page of result) {
    console.log(page);
  }
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesListBranches } from "@unkey/api/funcs/databasesListBranches.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesListBranches(unkey, {
    project: "proj_1234abcd",
    database: "psdb_1234abcd",
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("databasesListBranches failed:", res.error);
  }
}

run();
```
### Example Usage: byName

<!-- UsageSnippet language="typescript" operationID="databases.listBranches" method="post" path="/v2/databases.listBranches" example="byName" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.listBranches({
    project: "payments-service",
    database: "payments",
  });

  for await (const page of result) {
    console.log(page);
  }
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesListBranches } from "@unkey/api/funcs/databasesListBranches.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesListBranches(unkey, {
    project: "payments-service",
    database: "payments",
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("databasesListBranches failed:", res.error);
  }
}

run();
```
### Example Usage: databaseNotFound

<!-- UsageSnippet language="typescript" operationID="databases.listBranches" method="post" path="/v2/databases.listBranches" example="databaseNotFound" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.listBranches({
    project: "proj_1234abcd",
    database: "proj_1234abcd",
    cursor: "2",
  });

  for await (const page of result) {
    console.log(page);
  }
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesListBranches } from "@unkey/api/funcs/databasesListBranches.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesListBranches(unkey, {
    project: "proj_1234abcd",
    database: "proj_1234abcd",
    cursor: "2",
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("databasesListBranches failed:", res.error);
  }
}

run();
```
### Example Usage: paginated

<!-- UsageSnippet language="typescript" operationID="databases.listBranches" method="post" path="/v2/databases.listBranches" example="paginated" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.listBranches({
    project: "payments-service",
    database: "payments",
    limit: 20,
    cursor: "2",
  });

  for await (const page of result) {
    console.log(page);
  }
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesListBranches } from "@unkey/api/funcs/databasesListBranches.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesListBranches(unkey, {
    project: "payments-service",
    database: "payments",
    limit: 20,
    cursor: "2",
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("databasesListBranches failed:", res.error);
  }
}

run();
```
### Example Usage: planetscaleForbids

<!-- UsageSnippet language="typescript" operationID="databases.listBranches" method="post" path="/v2/databases.listBranches" example="planetscaleForbids" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.listBranches({
    project: "proj_1234abcd",
    database: "proj_1234abcd",
    cursor: "2",
  });

  for await (const page of result) {
    console.log(page);
  }
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesListBranches } from "@unkey/api/funcs/databasesListBranches.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesListBranches(unkey, {
    project: "proj_1234abcd",
    database: "proj_1234abcd",
    cursor: "2",
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("databasesListBranches failed:", res.error);
  }
}

run();
```
### Example Usage: planetscaleRateLimited

<!-- UsageSnippet language="typescript" operationID="databases.listBranches" method="post" path="/v2/databases.listBranches" example="planetscaleRateLimited" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.listBranches({
    project: "proj_1234abcd",
    database: "proj_1234abcd",
    cursor: "2",
  });

  for await (const page of result) {
    console.log(page);
  }
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesListBranches } from "@unkey/api/funcs/databasesListBranches.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesListBranches(unkey, {
    project: "proj_1234abcd",
    database: "proj_1234abcd",
    cursor: "2",
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("databasesListBranches failed:", res.error);
  }
}

run();
```
### Example Usage: planetscaleUnavailable

<!-- UsageSnippet language="typescript" operationID="databases.listBranches" method="post" path="/v2/databases.listBranches" example="planetscaleUnavailable" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.listBranches({
    project: "proj_1234abcd",
    database: "proj_1234abcd",
    cursor: "2",
  });

  for await (const page of result) {
    console.log(page);
  }
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesListBranches } from "@unkey/api/funcs/databasesListBranches.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesListBranches(unkey, {
    project: "proj_1234abcd",
    database: "proj_1234abcd",
    cursor: "2",
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("databasesListBranches failed:", res.error);
  }
}

run();
```
### Example Usage: reconnectRequired

<!-- UsageSnippet language="typescript" operationID="databases.listBranches" method="post" path="/v2/databases.listBranches" example="reconnectRequired" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.listBranches({
    project: "proj_1234abcd",
    database: "proj_1234abcd",
    cursor: "2",
  });

  for await (const page of result) {
    console.log(page);
  }
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesListBranches } from "@unkey/api/funcs/databasesListBranches.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesListBranches(unkey, {
    project: "proj_1234abcd",
    database: "proj_1234abcd",
    cursor: "2",
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("databasesListBranches failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [components.V2DatabasesListBranchesRequestBody](../../models/components/v2databaseslistbranchesrequestbody.md)                                                                 | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[operations.DatabasesListBranchesResponse](../../models/operations/databaseslistbranchesresponse.md)\>**

### Errors

| Error Type                             | Status Code                            | Content Type                           |
| -------------------------------------- | -------------------------------------- | -------------------------------------- |
| errors.BadRequestErrorResponse         | 400                                    | application/json                       |
| errors.UnauthorizedErrorResponse       | 401                                    | application/json                       |
| errors.ForbiddenErrorResponse          | 403                                    | application/json                       |
| errors.NotFoundErrorResponse           | 404                                    | application/json                       |
| errors.PreconditionFailedErrorResponse | 412                                    | application/json                       |
| errors.TooManyRequestsErrorResponse    | 429                                    | application/json                       |
| errors.InternalServerErrorResponse     | 500                                    | application/json                       |
| errors.ServiceUnavailableErrorResponse | 503                                    | application/json                       |
| errors.APIError                        | 4XX, 5XX                               | \*/\*                                  |

## listDatabases

List the PlanetScale databases connected to a project, with their live state and metrics from PlanetScale.

The top-level fields and `planetscale` are what Unkey stores about the database. `details` is what PlanetScale reports right now, and `details.metrics` holds the last 24 hours of metrics for the default branch.

If PlanetScale can't answer for a database, for example because it was deleted or the account lost access, the database still appears without `details`. `status` is `deleted` or `unreachable`, and for `unreachable`, `error` tells you why. One unreachable database never fails the whole request.

Results are ordered by database ID. When `hasMore` is true, pass the returned `cursor` to fetch the next page.

The workspace needs the `databases`, `connections` and `app_v2` flags. Without them you get a `403`.

**Required Permissions**

Your root key must have one of these permissions:
- `unkey:v1:<workspace_id>:projects/*/databases/*#read` (any database in any project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/*#read` (any database in one project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/<database_id>#read` (one database)

The list only includes databases your key can read.

Replace `<workspace_id>` with the authenticated workspace ID.


### Example Usage: byProjectId

<!-- UsageSnippet language="typescript" operationID="databases.listDatabases" method="post" path="/v2/databases.listDatabases" example="byProjectId" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.listDatabases({
    project: "proj_1234abcd",
  });

  for await (const page of result) {
    console.log(page);
  }
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesListDatabases } from "@unkey/api/funcs/databasesListDatabases.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesListDatabases(unkey, {
    project: "proj_1234abcd",
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("databasesListDatabases failed:", res.error);
  }
}

run();
```
### Example Usage: byProjectSlug

<!-- UsageSnippet language="typescript" operationID="databases.listDatabases" method="post" path="/v2/databases.listDatabases" example="byProjectSlug" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.listDatabases({
    project: "payments-service",
  });

  for await (const page of result) {
    console.log(page);
  }
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesListDatabases } from "@unkey/api/funcs/databasesListDatabases.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesListDatabases(unkey, {
    project: "payments-service",
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("databasesListDatabases failed:", res.error);
  }
}

run();
```
### Example Usage: databaseList

<!-- UsageSnippet language="typescript" operationID="databases.listDatabases" method="post" path="/v2/databases.listDatabases" example="databaseList" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.listDatabases({
    project: "proj_1234abcd",
    cursor: "psdb_1234abcd",
  });

  for await (const page of result) {
    console.log(page);
  }
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesListDatabases } from "@unkey/api/funcs/databasesListDatabases.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesListDatabases(unkey, {
    project: "proj_1234abcd",
    cursor: "psdb_1234abcd",
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("databasesListDatabases failed:", res.error);
  }
}

run();
```
### Example Usage: paginated

<!-- UsageSnippet language="typescript" operationID="databases.listDatabases" method="post" path="/v2/databases.listDatabases" example="paginated" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.listDatabases({
    project: "payments-service",
    limit: 10,
    cursor: "psdb_1234abcd",
  });

  for await (const page of result) {
    console.log(page);
  }
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesListDatabases } from "@unkey/api/funcs/databasesListDatabases.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesListDatabases(unkey, {
    project: "payments-service",
    limit: 10,
    cursor: "psdb_1234abcd",
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("databasesListDatabases failed:", res.error);
  }
}

run();
```
### Example Usage: projectNotFound

<!-- UsageSnippet language="typescript" operationID="databases.listDatabases" method="post" path="/v2/databases.listDatabases" example="projectNotFound" -->
```typescript
import { Unkey } from "@unkey/api";

const unkey = new Unkey({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const result = await unkey.databases.listDatabases({
    project: "proj_1234abcd",
    cursor: "psdb_1234abcd",
  });

  for await (const page of result) {
    console.log(page);
  }
}

run();
```

### Standalone function

The standalone function version of this method:

```typescript
import { UnkeyCore } from "@unkey/api/core.js";
import { databasesListDatabases } from "@unkey/api/funcs/databasesListDatabases.js";

// Use `UnkeyCore` for best tree-shaking performance.
// You can create one instance of it to use across an application.
const unkey = new UnkeyCore({
  rootKey: process.env["UNKEY_ROOT_KEY"] ?? "",
});

async function run() {
  const res = await databasesListDatabases(unkey, {
    project: "proj_1234abcd",
    cursor: "psdb_1234abcd",
  });
  if (res.ok) {
    const { value: result } = res;
    for await (const page of result) {
    console.log(page);
  }
  } else {
    console.log("databasesListDatabases failed:", res.error);
  }
}

run();
```

### Parameters

| Parameter                                                                                                                                                                      | Type                                                                                                                                                                           | Required                                                                                                                                                                       | Description                                                                                                                                                                    |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `request`                                                                                                                                                                      | [components.V2DatabasesListDatabasesRequestBody](../../models/components/v2databaseslistdatabasesrequestbody.md)                                                               | :heavy_check_mark:                                                                                                                                                             | The request object to use for the request.                                                                                                                                     |
| `options`                                                                                                                                                                      | RequestOptions                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                             | Used to set various options for making HTTP requests.                                                                                                                          |
| `options.fetchOptions`                                                                                                                                                         | [RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/Request/Request#options)                                                                                        | :heavy_minus_sign:                                                                                                                                                             | Options that are passed to the underlying HTTP request. This can be used to inject extra headers for examples. All `Request` options, except `method` and `body`, are allowed. |
| `options.retries`                                                                                                                                                              | [RetryConfig](../../lib/utils/retryconfig.md)                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                             | Enables retrying HTTP requests under certain failure conditions.                                                                                                               |

### Response

**Promise\<[operations.DatabasesListDatabasesResponse](../../models/operations/databaseslistdatabasesresponse.md)\>**

### Errors

| Error Type                          | Status Code                         | Content Type                        |
| ----------------------------------- | ----------------------------------- | ----------------------------------- |
| errors.BadRequestErrorResponse      | 400                                 | application/json                    |
| errors.UnauthorizedErrorResponse    | 401                                 | application/json                    |
| errors.ForbiddenErrorResponse       | 403                                 | application/json                    |
| errors.NotFoundErrorResponse        | 404                                 | application/json                    |
| errors.TooManyRequestsErrorResponse | 429                                 | application/json                    |
| errors.InternalServerErrorResponse  | 500                                 | application/json                    |
| errors.APIError                     | 4XX, 5XX                            | \*/\*                               |