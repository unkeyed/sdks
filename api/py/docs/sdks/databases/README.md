# Databases

## Overview

Database operations

### Available Operations

* [connect_database](#connect_database) - Connect database
* [create_branch](#create_branch) - Create database branch
* [create_database](#create_database) - Create database
* [disconnect_database](#disconnect_database) - Disconnect database
* [list_branches](#list_branches) - List database branches
* [list_databases](#list_databases) - List databases

## connect_database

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

<!-- UsageSnippet language="python" operationID="databases.connectDatabase" method="post" path="/v2/databases.connectDatabase" example="alreadyConnected" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.connect_database(project="proj_1234abcd", planetscale={
        "organization": "acme",
        "database": "payments",
    })

    # Handle response
    print(res)

```
### Example Usage: connect

<!-- UsageSnippet language="python" operationID="databases.connectDatabase" method="post" path="/v2/databases.connectDatabase" example="connect" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.connect_database(project="payments-service", planetscale={
        "organization": "acme",
        "database": "payments",
    })

    # Handle response
    print(res)

```
### Example Usage: connected

<!-- UsageSnippet language="python" operationID="databases.connectDatabase" method="post" path="/v2/databases.connectDatabase" example="connected" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.connect_database(project="proj_1234abcd", planetscale={
        "organization": "acme",
        "database": "payments",
    })

    # Handle response
    print(res)

```
### Example Usage: databaseNotFound

<!-- UsageSnippet language="python" operationID="databases.connectDatabase" method="post" path="/v2/databases.connectDatabase" example="databaseNotFound" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.connect_database(project="proj_1234abcd", planetscale={
        "organization": "acme",
        "database": "payments",
    })

    # Handle response
    print(res)

```
### Example Usage: projectNotFound

<!-- UsageSnippet language="python" operationID="databases.connectDatabase" method="post" path="/v2/databases.connectDatabase" example="projectNotFound" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.connect_database(project="proj_1234abcd", planetscale={
        "organization": "acme",
        "database": "payments",
    })

    # Handle response
    print(res)

```
### Example Usage: reconnectRequired

<!-- UsageSnippet language="python" operationID="databases.connectDatabase" method="post" path="/v2/databases.connectDatabase" example="reconnectRequired" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.connect_database(project="proj_1234abcd", planetscale={
        "organization": "acme",
        "database": "payments",
    })

    # Handle response
    print(res)

```

### Parameters

| Parameter                                                                                                                                                  | Type                                                                                                                                                       | Required                                                                                                                                                   | Description                                                                                                                                                | Example                                                                                                                                                    |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `project`                                                                                                                                                  | *str*                                                                                                                                                      | :heavy_check_mark:                                                                                                                                         | Identifies a resource by either its unique ID or its slug.<br/>Accepts a prefixed ID (such as 'proj_' or 'app_') or a slug.<br/>                           | proj_1234abcd                                                                                                                                              |
| `planetscale`                                                                                                                                              | [models.V2DatabasesConnectDatabasePlanetscale](../../models/v2databasesconnectdatabaseplanetscale.md)                                                      | :heavy_check_mark:                                                                                                                                         | The database in PlanetScale. Database names are only unique within an organization, so the organization and the name together say which database you mean. |                                                                                                                                                            |
| `retries`                                                                                                                                                  | [Optional[utils.RetryConfig]](../../models/utils/retryconfig.md)                                                                                           | :heavy_minus_sign:                                                                                                                                         | Configuration to override the default retry behavior of the client.                                                                                        |                                                                                                                                                            |

### Response

**[models.V2DatabasesConnectDatabaseResponseBody](../../models/v2databasesconnectdatabaseresponsebody.md)**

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

## create_branch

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

<!-- UsageSnippet language="python" operationID="databases.createBranch" method="post" path="/v2/databases.createBranch" example="branchExists" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.create_branch(project="proj_1234abcd", database="proj_1234abcd", name="preview", cluster={
        "size": "PS_10_AWS_ARM",
    }, parent="main")

    # Handle response
    print(res)

```
### Example Usage: created

<!-- UsageSnippet language="python" operationID="databases.createBranch" method="post" path="/v2/databases.createBranch" example="created" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.create_branch(project="proj_1234abcd", database="proj_1234abcd", name="preview", cluster={
        "size": "PS_10_AWS_ARM",
    }, parent="main")

    # Handle response
    print(res)

```
### Example Usage: databaseNotFound

<!-- UsageSnippet language="python" operationID="databases.createBranch" method="post" path="/v2/databases.createBranch" example="databaseNotFound" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.create_branch(project="proj_1234abcd", database="proj_1234abcd", name="preview", cluster={
        "size": "PS_10_AWS_ARM",
    }, parent="main")

    # Handle response
    print(res)

```
### Example Usage: fromParent

<!-- UsageSnippet language="python" operationID="databases.createBranch" method="post" path="/v2/databases.createBranch" example="fromParent" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.create_branch(project="proj_1234abcd", database="psdb_1234abcd", name="staging", cluster={
        "size": "PS_10_AWS_ARM",
    }, parent="main")

    # Handle response
    print(res)

```
### Example Usage: notReady

<!-- UsageSnippet language="python" operationID="databases.createBranch" method="post" path="/v2/databases.createBranch" example="notReady" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.create_branch(project="proj_1234abcd", database="proj_1234abcd", name="preview", cluster={
        "size": "PS_10_AWS_ARM",
    }, parent="main")

    # Handle response
    print(res)

```
### Example Usage: parentNotFound

<!-- UsageSnippet language="python" operationID="databases.createBranch" method="post" path="/v2/databases.createBranch" example="parentNotFound" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.create_branch(project="proj_1234abcd", database="proj_1234abcd", name="preview", cluster={
        "size": "PS_10_AWS_ARM",
    }, parent="main")

    # Handle response
    print(res)

```
### Example Usage: preview

<!-- UsageSnippet language="python" operationID="databases.createBranch" method="post" path="/v2/databases.createBranch" example="preview" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.create_branch(project="payments-service", database="payments", name="preview", cluster={
        "size": "PS_DEV_AWS_ARM",
    }, parent="main")

    # Handle response
    print(res)

```
### Example Usage: refused

<!-- UsageSnippet language="python" operationID="databases.createBranch" method="post" path="/v2/databases.createBranch" example="refused" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.create_branch(project="proj_1234abcd", database="proj_1234abcd", name="preview", cluster={
        "size": "PS_10_AWS_ARM",
    }, parent="main")

    # Handle response
    print(res)

```

### Parameters

| Parameter                                                                                                                                                                                                           | Type                                                                                                                                                                                                                | Required                                                                                                                                                                                                            | Description                                                                                                                                                                                                         | Example                                                                                                                                                                                                             |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `project`                                                                                                                                                                                                           | *str*                                                                                                                                                                                                               | :heavy_check_mark:                                                                                                                                                                                                  | Identifies a resource by either its unique ID or its slug.<br/>Accepts a prefixed ID (such as 'proj_' or 'app_') or a slug.<br/>                                                                                    | proj_1234abcd                                                                                                                                                                                                       |
| `database`                                                                                                                                                                                                          | *str*                                                                                                                                                                                                               | :heavy_check_mark:                                                                                                                                                                                                  | Identifies a resource by either its unique ID or its slug.<br/>Accepts a prefixed ID (such as 'proj_' or 'app_') or a slug.<br/>                                                                                    | proj_1234abcd                                                                                                                                                                                                       |
| `name`                                                                                                                                                                                                              | *str*                                                                                                                                                                                                               | :heavy_check_mark:                                                                                                                                                                                                  | The name of the new branch. The database must not have a branch with this name.                                                                                                                                     | preview                                                                                                                                                                                                             |
| `cluster`                                                                                                                                                                                                           | [models.V2DatabasesCreateBranchCluster](../../models/v2databasescreatebranchcluster.md)                                                                                                                             | :heavy_check_mark:                                                                                                                                                                                                  | The cluster the new branch runs on.                                                                                                                                                                                 |                                                                                                                                                                                                                     |
| `parent`                                                                                                                                                                                                            | *Optional[str]*                                                                                                                                                                                                     | :heavy_minus_sign:                                                                                                                                                                                                  | The name of the branch to start from.<br/>Without `parent`, the branch starts from the default branch of the database.<br/>On Vitess the new branch copies the schema of its parent. On Postgres and Neki it starts empty.<br/> | main                                                                                                                                                                                                                |
| `retries`                                                                                                                                                                                                           | [Optional[utils.RetryConfig]](../../models/utils/retryconfig.md)                                                                                                                                                    | :heavy_minus_sign:                                                                                                                                                                                                  | Configuration to override the default retry behavior of the client.                                                                                                                                                 |                                                                                                                                                                                                                     |

### Response

**[models.V2DatabasesCreateBranchResponseBody](../../models/v2databasescreatebranchresponsebody.md)**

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

## create_database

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

<!-- UsageSnippet language="python" operationID="databases.createDatabase" method="post" path="/v2/databases.createDatabase" example="created" -->
```python
from unkey.py import Unkey, models


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.create_database(project="proj_1234abcd", planetscale={
        "organization": "acme",
        "database": "payments",
    }, engine=models.DatabaseEngine.POSTGRESQL, region="us-east", cluster={
        "type": models.DatabaseCluster.HA,
        "size": "PS_10_AWS_ARM",
    }, storage={
        "mib_min": 10240,
        "mib_max": 102400,
    })

    # Handle response
    print(res)

```
### Example Usage: createdNotConnected

<!-- UsageSnippet language="python" operationID="databases.createDatabase" method="post" path="/v2/databases.createDatabase" example="createdNotConnected" -->
```python
from unkey.py import Unkey, models


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.create_database(project="proj_1234abcd", planetscale={
        "organization": "acme",
        "database": "payments",
    }, engine=models.DatabaseEngine.POSTGRESQL, region="us-east", cluster={
        "type": models.DatabaseCluster.HA,
        "size": "PS_10_AWS_ARM",
    }, storage={
        "mib_min": 10240,
        "mib_max": 102400,
    })

    # Handle response
    print(res)

```
### Example Usage: nameTaken

<!-- UsageSnippet language="python" operationID="databases.createDatabase" method="post" path="/v2/databases.createDatabase" example="nameTaken" -->
```python
from unkey.py import Unkey, models


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.create_database(project="proj_1234abcd", planetscale={
        "organization": "acme",
        "database": "payments",
    }, engine=models.DatabaseEngine.POSTGRESQL, region="us-east", cluster={
        "type": models.DatabaseCluster.HA,
        "size": "PS_10_AWS_ARM",
    }, storage={
        "mib_min": 10240,
        "mib_max": 102400,
    })

    # Handle response
    print(res)

```
### Example Usage: planetscaleForbids

<!-- UsageSnippet language="python" operationID="databases.createDatabase" method="post" path="/v2/databases.createDatabase" example="planetscaleForbids" -->
```python
from unkey.py import Unkey, models


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.create_database(project="proj_1234abcd", planetscale={
        "organization": "acme",
        "database": "payments",
    }, engine=models.DatabaseEngine.POSTGRESQL, region="us-east", cluster={
        "type": models.DatabaseCluster.HA,
        "size": "PS_10_AWS_ARM",
    }, storage={
        "mib_min": 10240,
        "mib_max": 102400,
    })

    # Handle response
    print(res)

```
### Example Usage: postgres

<!-- UsageSnippet language="python" operationID="databases.createDatabase" method="post" path="/v2/databases.createDatabase" example="postgres" -->
```python
from unkey.py import Unkey, models


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.create_database(project="payments-service", planetscale={
        "organization": "acme",
        "database": "payments",
    }, engine=models.DatabaseEngine.POSTGRESQL, region="us-east", cluster={
        "type": models.DatabaseCluster.HA,
        "size": "PS_10_AWS_ARM",
    }, storage={
        "mib_min": 10240,
        "mib_max": 102400,
    })

    # Handle response
    print(res)

```
### Example Usage: projectNotFound

<!-- UsageSnippet language="python" operationID="databases.createDatabase" method="post" path="/v2/databases.createDatabase" example="projectNotFound" -->
```python
from unkey.py import Unkey, models


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.create_database(project="proj_1234abcd", planetscale={
        "organization": "acme",
        "database": "payments",
    }, engine=models.DatabaseEngine.POSTGRESQL, region="us-east", cluster={
        "type": models.DatabaseCluster.HA,
        "size": "PS_10_AWS_ARM",
    }, storage={
        "mib_min": 10240,
        "mib_max": 102400,
    })

    # Handle response
    print(res)

```
### Example Usage: refused

<!-- UsageSnippet language="python" operationID="databases.createDatabase" method="post" path="/v2/databases.createDatabase" example="refused" -->
```python
from unkey.py import Unkey, models


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.create_database(project="proj_1234abcd", planetscale={
        "organization": "acme",
        "database": "payments",
    }, engine=models.DatabaseEngine.POSTGRESQL, region="us-east", cluster={
        "type": models.DatabaseCluster.HA,
        "size": "PS_10_AWS_ARM",
    }, storage={
        "mib_min": 10240,
        "mib_max": 102400,
    })

    # Handle response
    print(res)

```
### Example Usage: regionNotAws

<!-- UsageSnippet language="python" operationID="databases.createDatabase" method="post" path="/v2/databases.createDatabase" example="regionNotAws" -->
```python
from unkey.py import Unkey, models


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.create_database(project="proj_1234abcd", planetscale={
        "organization": "acme",
        "database": "payments",
    }, engine=models.DatabaseEngine.POSTGRESQL, region="us-east", cluster={
        "type": models.DatabaseCluster.HA,
        "size": "PS_10_AWS_ARM",
    }, storage={
        "mib_min": 10240,
        "mib_max": 102400,
    })

    # Handle response
    print(res)

```
### Example Usage: unconfirmed

<!-- UsageSnippet language="python" operationID="databases.createDatabase" method="post" path="/v2/databases.createDatabase" example="unconfirmed" -->
```python
from unkey.py import Unkey, models


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.create_database(project="proj_1234abcd", planetscale={
        "organization": "acme",
        "database": "payments",
    }, engine=models.DatabaseEngine.POSTGRESQL, region="us-east", cluster={
        "type": models.DatabaseCluster.HA,
        "size": "PS_10_AWS_ARM",
    }, storage={
        "mib_min": 10240,
        "mib_max": 102400,
    })

    # Handle response
    print(res)

```
### Example Usage: withStorage

<!-- UsageSnippet language="python" operationID="databases.createDatabase" method="post" path="/v2/databases.createDatabase" example="withStorage" -->
```python
from unkey.py import Unkey, models


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.create_database(project="proj_1234abcd", planetscale={
        "organization": "acme",
        "database": "analytics",
    }, engine=models.DatabaseEngine.POSTGRESQL, region="us-east", cluster={
        "type": models.DatabaseCluster.SINGLE,
        "size": "PS_10_AWS_ARM",
    }, storage={
        "mib_min": 10240,
        "mib_max": 102400,
    })

    # Handle response
    print(res)

```

### Parameters

| Parameter                                                                                                                                                                  | Type                                                                                                                                                                       | Required                                                                                                                                                                   | Description                                                                                                                                                                | Example                                                                                                                                                                    |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `project`                                                                                                                                                                  | *str*                                                                                                                                                                      | :heavy_check_mark:                                                                                                                                                         | Identifies a resource by either its unique ID or its slug.<br/>Accepts a prefixed ID (such as 'proj_' or 'app_') or a slug.<br/>                                           | proj_1234abcd                                                                                                                                                              |
| `planetscale`                                                                                                                                                              | [models.V2DatabasesCreateDatabasePlanetscale](../../models/v2databasescreatedatabaseplanetscale.md)                                                                        | :heavy_check_mark:                                                                                                                                                         | Where to create the database in PlanetScale. Database names are only unique within an organization, so the organization and the name together say which database you mean. |                                                                                                                                                                            |
| `engine`                                                                                                                                                                   | [models.DatabaseEngine](../../models/databaseengine.md)                                                                                                                    | :heavy_check_mark:                                                                                                                                                         | The database engine. `mysql` means Vitess.                                                                                                                                 | postgresql                                                                                                                                                                 |
| `region`                                                                                                                                                                   | *str*                                                                                                                                                                      | :heavy_check_mark:                                                                                                                                                         | The slug of an AWS region, from `integrations.planetscale.listRegions`.                                                                                                    | us-east                                                                                                                                                                    |
| `cluster`                                                                                                                                                                  | [models.V2DatabasesCreateDatabaseCluster](../../models/v2databasescreatedatabasecluster.md)                                                                                | :heavy_check_mark:                                                                                                                                                         | The cluster the new database runs on.                                                                                                                                      |                                                                                                                                                                            |
| `storage`                                                                                                                                                                  | [Optional[models.V2DatabasesCreateDatabaseStorage]](../../models/v2databasescreatedatabasestorage.md)                                                                      | :heavy_minus_sign:                                                                                                                                                         | The storage that PlanetScale scales the database between, in MiB.<br/>Omit this field to let PlanetScale pick the storage.<br/>                                            |                                                                                                                                                                            |
| `retries`                                                                                                                                                                  | [Optional[utils.RetryConfig]](../../models/utils/retryconfig.md)                                                                                                           | :heavy_minus_sign:                                                                                                                                                         | Configuration to override the default retry behavior of the client.                                                                                                        |                                                                                                                                                                            |

### Response

**[models.V2DatabasesCreateDatabaseResponseBody](../../models/v2databasescreatedatabaseresponsebody.md)**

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

## disconnect_database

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

<!-- UsageSnippet language="python" operationID="databases.disconnectDatabase" method="post" path="/v2/databases.disconnectDatabase" example="byId" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.disconnect_database(project="proj_1234abcd", database="psdb_1234abcd")

    # Handle response
    print(res)

```
### Example Usage: byName

<!-- UsageSnippet language="python" operationID="databases.disconnectDatabase" method="post" path="/v2/databases.disconnectDatabase" example="byName" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.disconnect_database(project="payments-service", database="payments")

    # Handle response
    print(res)

```
### Example Usage: databaseNotFound

<!-- UsageSnippet language="python" operationID="databases.disconnectDatabase" method="post" path="/v2/databases.disconnectDatabase" example="databaseNotFound" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.disconnect_database(project="proj_1234abcd", database="proj_1234abcd")

    # Handle response
    print(res)

```
### Example Usage: disconnected

<!-- UsageSnippet language="python" operationID="databases.disconnectDatabase" method="post" path="/v2/databases.disconnectDatabase" example="disconnected" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.disconnect_database(project="proj_1234abcd", database="proj_1234abcd")

    # Handle response
    print(res)

```
### Example Usage: reconnectRequired

<!-- UsageSnippet language="python" operationID="databases.disconnectDatabase" method="post" path="/v2/databases.disconnectDatabase" example="reconnectRequired" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.disconnect_database(project="proj_1234abcd", database="proj_1234abcd")

    # Handle response
    print(res)

```

### Parameters

| Parameter                                                                                                                | Type                                                                                                                     | Required                                                                                                                 | Description                                                                                                              | Example                                                                                                                  |
| ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| `project`                                                                                                                | *str*                                                                                                                    | :heavy_check_mark:                                                                                                       | Identifies a resource by either its unique ID or its slug.<br/>Accepts a prefixed ID (such as 'proj_' or 'app_') or a slug.<br/> | proj_1234abcd                                                                                                            |
| `database`                                                                                                               | *str*                                                                                                                    | :heavy_check_mark:                                                                                                       | Identifies a resource by either its unique ID or its slug.<br/>Accepts a prefixed ID (such as 'proj_' or 'app_') or a slug.<br/> | proj_1234abcd                                                                                                            |
| `retries`                                                                                                                | [Optional[utils.RetryConfig]](../../models/utils/retryconfig.md)                                                         | :heavy_minus_sign:                                                                                                       | Configuration to override the default retry behavior of the client.                                                      |                                                                                                                          |

### Response

**[models.V2DatabasesDisconnectDatabaseResponseBody](../../models/v2databasesdisconnectdatabaseresponsebody.md)**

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

## list_branches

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

<!-- UsageSnippet language="python" operationID="databases.listBranches" method="post" path="/v2/databases.listBranches" example="ambiguousName" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.list_branches(project="proj_1234abcd", database="proj_1234abcd", limit=100, cursor="2")

    while res is not None:
        # Handle items

        res = res.next()

```
### Example Usage: branches

<!-- UsageSnippet language="python" operationID="databases.listBranches" method="post" path="/v2/databases.listBranches" example="branches" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.list_branches(project="proj_1234abcd", database="proj_1234abcd", limit=100, cursor="2")

    while res is not None:
        # Handle items

        res = res.next()

```
### Example Usage: byId

<!-- UsageSnippet language="python" operationID="databases.listBranches" method="post" path="/v2/databases.listBranches" example="byId" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.list_branches(project="proj_1234abcd", database="psdb_1234abcd", limit=100, cursor="2")

    while res is not None:
        # Handle items

        res = res.next()

```
### Example Usage: byName

<!-- UsageSnippet language="python" operationID="databases.listBranches" method="post" path="/v2/databases.listBranches" example="byName" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.list_branches(project="payments-service", database="payments", limit=100, cursor="2")

    while res is not None:
        # Handle items

        res = res.next()

```
### Example Usage: databaseNotFound

<!-- UsageSnippet language="python" operationID="databases.listBranches" method="post" path="/v2/databases.listBranches" example="databaseNotFound" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.list_branches(project="proj_1234abcd", database="proj_1234abcd", limit=100, cursor="2")

    while res is not None:
        # Handle items

        res = res.next()

```
### Example Usage: paginated

<!-- UsageSnippet language="python" operationID="databases.listBranches" method="post" path="/v2/databases.listBranches" example="paginated" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.list_branches(project="payments-service", database="payments", limit=20, cursor="2")

    while res is not None:
        # Handle items

        res = res.next()

```
### Example Usage: planetscaleForbids

<!-- UsageSnippet language="python" operationID="databases.listBranches" method="post" path="/v2/databases.listBranches" example="planetscaleForbids" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.list_branches(project="proj_1234abcd", database="proj_1234abcd", limit=100, cursor="2")

    while res is not None:
        # Handle items

        res = res.next()

```
### Example Usage: planetscaleRateLimited

<!-- UsageSnippet language="python" operationID="databases.listBranches" method="post" path="/v2/databases.listBranches" example="planetscaleRateLimited" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.list_branches(project="proj_1234abcd", database="proj_1234abcd", limit=100, cursor="2")

    while res is not None:
        # Handle items

        res = res.next()

```
### Example Usage: planetscaleUnavailable

<!-- UsageSnippet language="python" operationID="databases.listBranches" method="post" path="/v2/databases.listBranches" example="planetscaleUnavailable" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.list_branches(project="proj_1234abcd", database="proj_1234abcd", limit=100, cursor="2")

    while res is not None:
        # Handle items

        res = res.next()

```
### Example Usage: reconnectRequired

<!-- UsageSnippet language="python" operationID="databases.listBranches" method="post" path="/v2/databases.listBranches" example="reconnectRequired" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.list_branches(project="proj_1234abcd", database="proj_1234abcd", limit=100, cursor="2")

    while res is not None:
        # Handle items

        res = res.next()

```

### Parameters

| Parameter                                                                                                                                                                                                                                                      | Type                                                                                                                                                                                                                                                           | Required                                                                                                                                                                                                                                                       | Description                                                                                                                                                                                                                                                    | Example                                                                                                                                                                                                                                                        |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `project`                                                                                                                                                                                                                                                      | *str*                                                                                                                                                                                                                                                          | :heavy_check_mark:                                                                                                                                                                                                                                             | Identifies a resource by either its unique ID or its slug.<br/>Accepts a prefixed ID (such as 'proj_' or 'app_') or a slug.<br/>                                                                                                                               | proj_1234abcd                                                                                                                                                                                                                                                  |
| `database`                                                                                                                                                                                                                                                     | *str*                                                                                                                                                                                                                                                          | :heavy_check_mark:                                                                                                                                                                                                                                             | Identifies a resource by either its unique ID or its slug.<br/>Accepts a prefixed ID (such as 'proj_' or 'app_') or a slug.<br/>                                                                                                                               | proj_1234abcd                                                                                                                                                                                                                                                  |
| `limit`                                                                                                                                                                                                                                                        | *Optional[int]*                                                                                                                                                                                                                                                | :heavy_minus_sign:                                                                                                                                                                                                                                             | Maximum number of branches to return per request.                                                                                                                                                                                                              |                                                                                                                                                                                                                                                                |
| `cursor`                                                                                                                                                                                                                                                       | *Optional[str]*                                                                                                                                                                                                                                                | :heavy_minus_sign:                                                                                                                                                                                                                                             | Pagination cursor from a previous response to fetch the next page.<br/>Use when `hasMore: true` in the previous response, and send the same<br/>`limit` again. If a branch is created or deleted between two requests,<br/>the next page can skip a branch or repeat one.<br/> | 2                                                                                                                                                                                                                                                              |
| `retries`                                                                                                                                                                                                                                                      | [Optional[utils.RetryConfig]](../../models/utils/retryconfig.md)                                                                                                                                                                                               | :heavy_minus_sign:                                                                                                                                                                                                                                             | Configuration to override the default retry behavior of the client.                                                                                                                                                                                            |                                                                                                                                                                                                                                                                |

### Response

**[models.DatabasesListBranchesResponse](../../models/databaseslistbranchesresponse.md)**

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

## list_databases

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

<!-- UsageSnippet language="python" operationID="databases.listDatabases" method="post" path="/v2/databases.listDatabases" example="byProjectId" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.list_databases(project="proj_1234abcd", limit=100, cursor="psdb_1234abcd")

    while res is not None:
        # Handle items

        res = res.next()

```
### Example Usage: byProjectSlug

<!-- UsageSnippet language="python" operationID="databases.listDatabases" method="post" path="/v2/databases.listDatabases" example="byProjectSlug" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.list_databases(project="payments-service", limit=100, cursor="psdb_1234abcd")

    while res is not None:
        # Handle items

        res = res.next()

```
### Example Usage: databaseList

<!-- UsageSnippet language="python" operationID="databases.listDatabases" method="post" path="/v2/databases.listDatabases" example="databaseList" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.list_databases(project="proj_1234abcd", limit=100, cursor="psdb_1234abcd")

    while res is not None:
        # Handle items

        res = res.next()

```
### Example Usage: paginated

<!-- UsageSnippet language="python" operationID="databases.listDatabases" method="post" path="/v2/databases.listDatabases" example="paginated" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.list_databases(project="payments-service", limit=10, cursor="psdb_1234abcd")

    while res is not None:
        # Handle items

        res = res.next()

```
### Example Usage: projectNotFound

<!-- UsageSnippet language="python" operationID="databases.listDatabases" method="post" path="/v2/databases.listDatabases" example="projectNotFound" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.databases.list_databases(project="proj_1234abcd", limit=100, cursor="psdb_1234abcd")

    while res is not None:
        # Handle items

        res = res.next()

```

### Parameters

| Parameter                                                                                                                          | Type                                                                                                                               | Required                                                                                                                           | Description                                                                                                                        | Example                                                                                                                            |
| ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `project`                                                                                                                          | *str*                                                                                                                              | :heavy_check_mark:                                                                                                                 | Identifies a resource by either its unique ID or its slug.<br/>Accepts a prefixed ID (such as 'proj_' or 'app_') or a slug.<br/>   | proj_1234abcd                                                                                                                      |
| `limit`                                                                                                                            | *Optional[int]*                                                                                                                    | :heavy_minus_sign:                                                                                                                 | Maximum number of databases to return per request.<br/>Unkey asks PlanetScale about each database, so a smaller limit returns faster.<br/> |                                                                                                                                    |
| `cursor`                                                                                                                           | *Optional[str]*                                                                                                                    | :heavy_minus_sign:                                                                                                                 | Pagination cursor from a previous response to fetch the next page.<br/>Use when `hasMore: true` in the previous response.<br/>     | psdb_1234abcd                                                                                                                      |
| `retries`                                                                                                                          | [Optional[utils.RetryConfig]](../../models/utils/retryconfig.md)                                                                   | :heavy_minus_sign:                                                                                                                 | Configuration to override the default retry behavior of the client.                                                                |                                                                                                                                    |

### Response

**[models.DatabasesListDatabasesResponse](../../models/databaseslistdatabasesresponse.md)**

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