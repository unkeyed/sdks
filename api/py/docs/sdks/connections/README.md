# Connections

## Overview

Operations on the connections of an environment to a resource

### Available Operations

* [create_connection](#create_connection) - Create connection
* [delete_connection](#delete_connection) - Delete connection
* [list_connections](#list_connections) - List connections
* [update_connection](#update_connection) - Update connection

## create_connection

Connect an environment to a resource, and set what the connection gives the deployments of the environment. `config` has one member, named after the type of the resource. `app` and `environment` take an id or a slug.

An environment has one connection to each resource. If the connection exists, you get a `409`. Change its config with `connections.updateConnection`.

Deployments that run do not change. Start a new deployment to give the environment the connection.

**`app`**

The connection reaches another app of the project over private networking. `config.app.envVars.host` is the full name of the variable that gets the target's private hostname, such as `PAYMENTS_HOST`. Unkey adds nothing to it. `config.app.target` selects which deployment of the target app the connection reaches: `{"type": "automatic"}`, or `{"type": "environment", "environmentId": ...}`. A variable name that the environment or another of its connections already has gets a `400` that names it.

**`planetscale_database`**

The connection gives each deployment database URLs in environment variables. `config.planetscaleDatabase.branch` takes the branch id or its name, such as `main`. The connection stores the id, so a renamed branch keeps it. `envVars` names the variable of each URL:
- `url` is the read-write URL, and is required.
- `unpooledUrl` is the read-write URL that skips PgBouncer. Only Postgres databases have it.
- `replicaUrl` turns the read-only replica URL on.

`UNKEY` and names that start with `UNKEY_` or `KUBERNETES_` are reserved for every connection.

- The branch can still provision. Each deployment needs a ready branch to get its credentials, also a deployment that a Git push starts. A deployment that starts before `databases.listBranches` shows the branch `ready` can fail, and it does not restart when the branch becomes ready. Redeploy once the branch is `ready`.
- A read-only replica URL needs a branch with replicas. Without them you get a `412`.
- A variable name that the environment already has gets a `400` that names it.

The workspace must have the `databases`, `connections` and `app_v2` flags. Without them you get a `403`. Connections to apps do not need them. They need the `private_network_enable` flag instead, or you get a `403`.

**Required Permissions**

Your root key must be able to read the resource. For an `app`, that is read on the target app, such as `unkey:v1:<workspace_id>:projects/<project_id>/apps/<app_id>#read`, plus read on the target environment when `target.type` is `environment`.

For a `planetscale_database`, that is one of these permissions:
- `unkey:v1:<workspace_id>:projects/*/databases/*#read` (to read the databases of any project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/*#read` (to read the databases of one project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/<database_id>#read` (to read one database)

For a `planetscale_database`, it must also be able to write the credentials of the database, because Unkey creates a credential for each deployment of the connected environment. The caller never gets the credential. That is one of these permissions:
- `unkey:v1:<workspace_id>:projects/*/databases/*/credentials/*#write` (for the databases of any project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/*/credentials/*#write` (for the databases of one project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/<database_id>/credentials/*#write` (for one database)

And it must be able to write the connections of the environment, with one of these permissions:
- `unkey:v1:<workspace_id>:projects/*/apps/*/environments/*/connections/*#write` (to connect any environment)
- `unkey:v1:<workspace_id>:projects/<project_id>/apps/<app_id>/environments/<environment_id>/connections/*#write` (to connect one environment)

Replace `<workspace_id>` with the authenticated workspace ID.


### Example Usage: branchNotFound

<!-- UsageSnippet language="python" operationID="connections.createConnection" method="post" path="/v2/connections.createConnection" example="branchNotFound" -->
```python
from unkey.py import Unkey, models


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.connections.create_connection(project="proj_1234abcd", resource_id="proj_1234abcd", resource_type=models.ConnectionResourceType.PLANETSCALE_DATABASE, app="proj_1234abcd", environment="proj_1234abcd", config={
        "planetscale_database": {
            "branch": "b4n8w2yc6rtv",
            "env_vars": {
                "url": "PAYMENTS_URL",
                "unpooled_url": "PAYMENTS_UNPOOLED_URL",
                "replica_url": "PAYMENTS_REPLICA_URL",
            },
        },
    })

    # Handle response
    print(res)

```
### Example Usage: connect

<!-- UsageSnippet language="python" operationID="connections.createConnection" method="post" path="/v2/connections.createConnection" example="connect" -->
```python
from unkey.py import Unkey, models


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.connections.create_connection(project="payments-service", resource_id="psdb_1234abcd", resource_type=models.ConnectionResourceType.PLANETSCALE_DATABASE, app="payments-api", environment="production", config={
        "planetscale_database": {
            "branch": "main",
            "env_vars": {
                "url": "PAYMENTS_URL",
                "unpooled_url": "PAYMENTS_UNPOOLED_URL",
            },
        },
    })

    # Handle response
    print(res)

```
### Example Usage: connected

<!-- UsageSnippet language="python" operationID="connections.createConnection" method="post" path="/v2/connections.createConnection" example="connected" -->
```python
from unkey.py import Unkey, models


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.connections.create_connection(project="proj_1234abcd", resource_id="proj_1234abcd", resource_type=models.ConnectionResourceType.PLANETSCALE_DATABASE, app="proj_1234abcd", environment="proj_1234abcd", config={
        "planetscale_database": {
            "branch": "b4n8w2yc6rtv",
            "env_vars": {
                "url": "PAYMENTS_URL",
                "unpooled_url": "PAYMENTS_UNPOOLED_URL",
                "replica_url": "PAYMENTS_REPLICA_URL",
            },
        },
    })

    # Handle response
    print(res)

```
### Example Usage: connectionExists

<!-- UsageSnippet language="python" operationID="connections.createConnection" method="post" path="/v2/connections.createConnection" example="connectionExists" -->
```python
from unkey.py import Unkey, models


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.connections.create_connection(project="proj_1234abcd", resource_id="proj_1234abcd", resource_type=models.ConnectionResourceType.PLANETSCALE_DATABASE, app="proj_1234abcd", environment="proj_1234abcd", config={
        "planetscale_database": {
            "branch": "b4n8w2yc6rtv",
            "env_vars": {
                "url": "PAYMENTS_URL",
                "unpooled_url": "PAYMENTS_UNPOOLED_URL",
                "replica_url": "PAYMENTS_REPLICA_URL",
            },
        },
    })

    # Handle response
    print(res)

```
### Example Usage: databaseNotFound

<!-- UsageSnippet language="python" operationID="connections.createConnection" method="post" path="/v2/connections.createConnection" example="databaseNotFound" -->
```python
from unkey.py import Unkey, models


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.connections.create_connection(project="proj_1234abcd", resource_id="proj_1234abcd", resource_type=models.ConnectionResourceType.PLANETSCALE_DATABASE, app="proj_1234abcd", environment="proj_1234abcd", config={
        "planetscale_database": {
            "branch": "b4n8w2yc6rtv",
            "env_vars": {
                "url": "PAYMENTS_URL",
                "unpooled_url": "PAYMENTS_UNPOOLED_URL",
                "replica_url": "PAYMENTS_REPLICA_URL",
            },
        },
    })

    # Handle response
    print(res)

```
### Example Usage: environmentNotFound

<!-- UsageSnippet language="python" operationID="connections.createConnection" method="post" path="/v2/connections.createConnection" example="environmentNotFound" -->
```python
from unkey.py import Unkey, models


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.connections.create_connection(project="proj_1234abcd", resource_id="proj_1234abcd", resource_type=models.ConnectionResourceType.PLANETSCALE_DATABASE, app="proj_1234abcd", environment="proj_1234abcd", config={
        "planetscale_database": {
            "branch": "b4n8w2yc6rtv",
            "env_vars": {
                "url": "PAYMENTS_URL",
                "unpooled_url": "PAYMENTS_UNPOOLED_URL",
                "replica_url": "PAYMENTS_REPLICA_URL",
            },
        },
    })

    # Handle response
    print(res)

```
### Example Usage: keyTaken

<!-- UsageSnippet language="python" operationID="connections.createConnection" method="post" path="/v2/connections.createConnection" example="keyTaken" -->
```python
from unkey.py import Unkey, models


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.connections.create_connection(project="proj_1234abcd", resource_id="proj_1234abcd", resource_type=models.ConnectionResourceType.PLANETSCALE_DATABASE, app="proj_1234abcd", environment="proj_1234abcd", config={
        "planetscale_database": {
            "branch": "b4n8w2yc6rtv",
            "env_vars": {
                "url": "PAYMENTS_URL",
                "unpooled_url": "PAYMENTS_UNPOOLED_URL",
                "replica_url": "PAYMENTS_REPLICA_URL",
            },
        },
    })

    # Handle response
    print(res)

```
### Example Usage: noReplicas

<!-- UsageSnippet language="python" operationID="connections.createConnection" method="post" path="/v2/connections.createConnection" example="noReplicas" -->
```python
from unkey.py import Unkey, models


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.connections.create_connection(project="proj_1234abcd", resource_id="proj_1234abcd", resource_type=models.ConnectionResourceType.PLANETSCALE_DATABASE, app="proj_1234abcd", environment="proj_1234abcd", config={
        "planetscale_database": {
            "branch": "b4n8w2yc6rtv",
            "env_vars": {
                "url": "PAYMENTS_URL",
                "unpooled_url": "PAYMENTS_UNPOOLED_URL",
                "replica_url": "PAYMENTS_REPLICA_URL",
            },
        },
    })

    # Handle response
    print(res)

```
### Example Usage: withReadOnlyUrl

<!-- UsageSnippet language="python" operationID="connections.createConnection" method="post" path="/v2/connections.createConnection" example="withReadOnlyUrl" -->
```python
from unkey.py import Unkey, models


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.connections.create_connection(project="payments-service", resource_id="psdb_1234abcd", resource_type=models.ConnectionResourceType.PLANETSCALE_DATABASE, app="payments-api", environment="production", config={
        "planetscale_database": {
            "branch": "main",
            "env_vars": {
                "url": "PAYMENTS_URL",
                "unpooled_url": "PAYMENTS_UNPOOLED_URL",
                "replica_url": "PAYMENTS_REPLICA_URL",
            },
        },
    })

    # Handle response
    print(res)

```

### Parameters

| Parameter                                                                                                                            | Type                                                                                                                                 | Required                                                                                                                             | Description                                                                                                                          | Example                                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `project`                                                                                                                            | *str*                                                                                                                                | :heavy_check_mark:                                                                                                                   | Identifies a resource by either its unique ID or its slug.<br/>Accepts a prefixed ID (such as 'proj_' or 'app_') or a slug.<br/>     | proj_1234abcd                                                                                                                        |
| `resource_id`                                                                                                                        | *str*                                                                                                                                | :heavy_check_mark:                                                                                                                   | Identifies a resource by either its unique ID or its slug.<br/>Accepts a prefixed ID (such as 'proj_' or 'app_') or a slug.<br/>     | proj_1234abcd                                                                                                                        |
| `resource_type`                                                                                                                      | [models.ConnectionResourceType](../../models/connectionresourcetype.md)                                                              | :heavy_check_mark:                                                                                                                   | The type of the resource that an environment connects to. `app` is another app in the same project, reached over private networking. | planetscale_database                                                                                                                 |
| `app`                                                                                                                                | *str*                                                                                                                                | :heavy_check_mark:                                                                                                                   | Identifies a resource by either its unique ID or its slug.<br/>Accepts a prefixed ID (such as 'proj_' or 'app_') or a slug.<br/>     | proj_1234abcd                                                                                                                        |
| `environment`                                                                                                                        | *str*                                                                                                                                | :heavy_check_mark:                                                                                                                   | Identifies a resource by either its unique ID or its slug.<br/>Accepts a prefixed ID (such as 'proj_' or 'app_') or a slug.<br/>     | proj_1234abcd                                                                                                                        |
| `config`                                                                                                                             | [models.ConnectionConfigUnion](../../models/connectionconfigunion.md)                                                                | :heavy_check_mark:                                                                                                                   | The config of a connection. It has exactly one member, named after the type of the resource.                                         |                                                                                                                                      |
| `retries`                                                                                                                            | [Optional[utils.RetryConfig]](../../models/utils/retryconfig.md)                                                                     | :heavy_minus_sign:                                                                                                                   | Configuration to override the default retry behavior of the client.                                                                  |                                                                                                                                      |

### Response

**[models.V2ConnectionsCreateConnectionResponseBody](../../models/v2connectionscreateconnectionresponsebody.md)**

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

## delete_connection

Delete one connection of an environment to a resource. New deployments of the environment no longer get what the connection gave them. The resource itself stays as it is.

The connection is deleted at once.

**`planetscale_database`**

New deployments get no URL of the database anymore, and the database stays connected to the project. The credentials that deployments got from the connection are deleted in PlanetScale in the background, which can finish before or after the response. A deployment that runs loses its database access when its credential is deleted, so make sure that running deployments no longer need the database before you delete the connection. If a delete fails, Unkey tries again later, so no credential stays.

The workspace must have the `databases`, `connections` and `app_v2` flags. Without them you get a `403`.

**Required Permissions**

Your root key must have one of the following permissions:
- `unkey:v1:<workspace_id>:projects/*/apps/*/environments/*/connections/*#delete` (to delete any connection)
- `unkey:v1:<workspace_id>:projects/<project_id>/apps/<app_id>/environments/<environment_id>/connections/*#delete` (to delete the connections of one environment)
- `unkey:v1:<workspace_id>:projects/<project_id>/apps/<app_id>/environments/<environment_id>/connections/<connection_id>#delete` (to delete one connection)

Replace `<workspace_id>` with the authenticated workspace ID.


### Example Usage: connectionNotFound

<!-- UsageSnippet language="python" operationID="connections.deleteConnection" method="post" path="/v2/connections.deleteConnection" example="connectionNotFound" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.connections.delete_connection(connection_id="conn_1234abcd")

    # Handle response
    print(res)

```
### Example Usage: delete

<!-- UsageSnippet language="python" operationID="connections.deleteConnection" method="post" path="/v2/connections.deleteConnection" example="delete" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.connections.delete_connection(connection_id="conn_1234abcd")

    # Handle response
    print(res)

```
### Example Usage: deleted

<!-- UsageSnippet language="python" operationID="connections.deleteConnection" method="post" path="/v2/connections.deleteConnection" example="deleted" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.connections.delete_connection(connection_id="conn_1234abcd")

    # Handle response
    print(res)

```

### Parameters

| Parameter                                                                                       | Type                                                                                            | Required                                                                                        | Description                                                                                     | Example                                                                                         |
| ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `connection_id`                                                                                 | *str*                                                                                           | :heavy_check_mark:                                                                              | The id of the connection, from `connections.listConnections` or `connections.createConnection`. | conn_1234abcd                                                                                   |
| `retries`                                                                                       | [Optional[utils.RetryConfig]](../../models/utils/retryconfig.md)                                | :heavy_minus_sign:                                                                              | Configuration to override the default retry behavior of the client.                             |                                                                                                 |

### Response

**[models.V2ConnectionsDeleteConnectionResponseBody](../../models/v2connectionsdeleteconnectionresponsebody.md)**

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

## list_connections

List the connections of a project. Set `resourceType` to list the connections to resources of one type, or leave it out to list every type. Every connection has the same fields for each resource type. `config` holds the settings of the connection, in one member named after the type of the resource.

Connections of deleted environments are left out. `resourceId`, `app` and `environment` are optional filters. Set `resourceId` to list the connections of one resource, and `app`, or `app` and `environment`, to list the connections of one app or one environment. Results are ordered by connection id. Use `cursor` to page through them.

**Required Permissions**

For `planetscale_database`, your root key must have one of the following permissions:
- `unkey:v1:<workspace_id>:projects/*/databases/*#read` (to read the databases of any project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/*#read` (to read the databases of one project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/<database_id>#read` (to read one database)

Without `resourceType`, your root key must be able to read databases or apps of the project, and the list holds only the types it can read.

For `app`, your root key must be able to read apps of the project, such as `unkey:v1:<workspace_id>:projects/<project_id>/apps/*#read`. The list holds only connections to target apps the key can read. An `app` connection's `resourceId` is the target app, and its `config.app` has the connection name and target rule.

The list holds only the connections the key can read:
- `unkey:v1:<workspace_id>:projects/*/apps/*/environments/*/connections/*#read` (to read every connection)
- `unkey:v1:<workspace_id>:projects/<project_id>/apps/<app_id>/environments/<environment_id>/connections/*#read` (to read the connections of one environment)

Replace `<workspace_id>` with the authenticated workspace ID.


### Example Usage: byApp

<!-- UsageSnippet language="python" operationID="connections.listConnections" method="post" path="/v2/connections.listConnections" example="byApp" -->
```python
from unkey.py import Unkey, models


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.connections.list_connections(project="payments-service", resource_id="proj_1234abcd", resource_type=models.ConnectionResourceType.PLANETSCALE_DATABASE, app="payments-api", environment="proj_1234abcd", limit=100, cursor="conn_1234abcd")

    while res is not None:
        # Handle items

        res = res.next()

```
### Example Usage: byDatabase

<!-- UsageSnippet language="python" operationID="connections.listConnections" method="post" path="/v2/connections.listConnections" example="byDatabase" -->
```python
from unkey.py import Unkey, models


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.connections.list_connections(project="payments-service", resource_id="psdb_1234abcd", resource_type=models.ConnectionResourceType.PLANETSCALE_DATABASE, app="proj_1234abcd", environment="proj_1234abcd", limit=100, cursor="conn_1234abcd")

    while res is not None:
        # Handle items

        res = res.next()

```
### Example Usage: byEnvironment

<!-- UsageSnippet language="python" operationID="connections.listConnections" method="post" path="/v2/connections.listConnections" example="byEnvironment" -->
```python
from unkey.py import Unkey, models


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.connections.list_connections(project="payments-service", resource_id="proj_1234abcd", resource_type=models.ConnectionResourceType.PLANETSCALE_DATABASE, app="payments-api", environment="production", limit=100, cursor="conn_1234abcd")

    while res is not None:
        # Handle items

        res = res.next()

```
### Example Usage: connectionList

<!-- UsageSnippet language="python" operationID="connections.listConnections" method="post" path="/v2/connections.listConnections" example="connectionList" -->
```python
from unkey.py import Unkey, models


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.connections.list_connections(project="proj_1234abcd", resource_id="proj_1234abcd", resource_type=models.ConnectionResourceType.PLANETSCALE_DATABASE, app="proj_1234abcd", environment="proj_1234abcd", limit=100, cursor="conn_1234abcd")

    while res is not None:
        # Handle items

        res = res.next()

```
### Example Usage: databaseNotFound

<!-- UsageSnippet language="python" operationID="connections.listConnections" method="post" path="/v2/connections.listConnections" example="databaseNotFound" -->
```python
from unkey.py import Unkey, models


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.connections.list_connections(project="proj_1234abcd", resource_id="proj_1234abcd", resource_type=models.ConnectionResourceType.PLANETSCALE_DATABASE, app="proj_1234abcd", environment="proj_1234abcd", limit=100, cursor="conn_1234abcd")

    while res is not None:
        # Handle items

        res = res.next()

```
### Example Usage: environmentNotFound

<!-- UsageSnippet language="python" operationID="connections.listConnections" method="post" path="/v2/connections.listConnections" example="environmentNotFound" -->
```python
from unkey.py import Unkey, models


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.connections.list_connections(project="proj_1234abcd", resource_id="proj_1234abcd", resource_type=models.ConnectionResourceType.PLANETSCALE_DATABASE, app="proj_1234abcd", environment="proj_1234abcd", limit=100, cursor="conn_1234abcd")

    while res is not None:
        # Handle items

        res = res.next()

```

### Parameters

| Parameter                                                                                                                            | Type                                                                                                                                 | Required                                                                                                                             | Description                                                                                                                          | Example                                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `project`                                                                                                                            | *str*                                                                                                                                | :heavy_check_mark:                                                                                                                   | Identifies a resource by either its unique ID or its slug.<br/>Accepts a prefixed ID (such as 'proj_' or 'app_') or a slug.<br/>     | proj_1234abcd                                                                                                                        |
| `resource_id`                                                                                                                        | *Optional[str]*                                                                                                                      | :heavy_minus_sign:                                                                                                                   | Identifies a resource by either its unique ID or its slug.<br/>Accepts a prefixed ID (such as 'proj_' or 'app_') or a slug.<br/>     | proj_1234abcd                                                                                                                        |
| `resource_type`                                                                                                                      | [Optional[models.ConnectionResourceType]](../../models/connectionresourcetype.md)                                                    | :heavy_minus_sign:                                                                                                                   | The type of the resource that an environment connects to. `app` is another app in the same project, reached over private networking. | planetscale_database                                                                                                                 |
| `app`                                                                                                                                | *Optional[str]*                                                                                                                      | :heavy_minus_sign:                                                                                                                   | Identifies a resource by either its unique ID or its slug.<br/>Accepts a prefixed ID (such as 'proj_' or 'app_') or a slug.<br/>     | proj_1234abcd                                                                                                                        |
| `environment`                                                                                                                        | *Optional[str]*                                                                                                                      | :heavy_minus_sign:                                                                                                                   | Identifies a resource by either its unique ID or its slug.<br/>Accepts a prefixed ID (such as 'proj_' or 'app_') or a slug.<br/>     | proj_1234abcd                                                                                                                        |
| `limit`                                                                                                                              | *Optional[int]*                                                                                                                      | :heavy_minus_sign:                                                                                                                   | Maximum number of connections to return per request.<br/>Balance between response size and number of pagination calls needed.<br/>   |                                                                                                                                      |
| `cursor`                                                                                                                             | *Optional[str]*                                                                                                                      | :heavy_minus_sign:                                                                                                                   | Pagination cursor from a previous response to fetch the next page.<br/>Use when `hasMore: true` in the previous response.<br/>       | conn_1234abcd                                                                                                                        |
| `retries`                                                                                                                            | [Optional[utils.RetryConfig]](../../models/utils/retryconfig.md)                                                                     | :heavy_minus_sign:                                                                                                                   | Configuration to override the default retry behavior of the client.                                                                  |                                                                                                                                      |

### Response

**[models.ConnectionsListConnectionsResponse](../../models/connectionslistconnectionsresponse.md)**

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

## update_connection

Replace the config of a connection. `config` has one member, named after the type of the resource of the connection.

The request replaces the whole config, so send every part you want to keep. `connections.listConnections` gives the config the connection has now. If the connection is gone, you get a `404`, and the request creates nothing.

Deployments that run do not change. Start a new deployment to give the environment the new config.

**`app`**

`config.app` replaces the variable name and the target rule of a connection to another app. `envVars.host` is required, so send the current name to keep it. The target app cannot change. A variable name that the environment or another of its connections already has gets a `400` that names it.

**`planetscale_database`**

`config.planetscaleDatabase.branch` takes the branch id or its name, such as `main`. A connection stays on its branch. Another branch gets a `412`. Delete the connection and create it again to move the environment to another branch. `envVars` names the variable of each URL:
- `url` is the read-write URL, and is required.
- `unpooledUrl` is the read-write URL that skips PgBouncer. Only Postgres databases have it.
- `replicaUrl` turns the read-only replica URL on. Send the config without it to turn it off.

`UNKEY` and names that start with `UNKEY_` or `KUBERNETES_` are reserved for every connection.

- A read-only replica URL needs a branch with replicas. Without them you get a `412`.
- If PlanetScale deleted the branch, the request can still turn the read-only replica URL off. Send `branch` as the id the connection has. Any other change gets a `404`.
- A variable name that the environment already has gets a `400` that names it.

The workspace must have the `databases`, `connections` and `app_v2` flags. Without them you get a `403`. Connections to apps do not need them. They need the `private_network_enable` flag instead, or you get a `403`.

**Required Permissions**

Your root key must be able to read the resource. For an `app`, that is read on the target app, such as `unkey:v1:<workspace_id>:projects/<project_id>/apps/<app_id>#read`, plus read on the target environment when `target.type` is `environment`.

For a `planetscale_database`, that is one of these permissions:
- `unkey:v1:<workspace_id>:projects/*/databases/*#read` (to read the databases of any project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/*#read` (to read the databases of one project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/<database_id>#read` (to read one database)

For a `planetscale_database`, it must also be able to write the credentials of the database, because Unkey creates a credential for each deployment of the connected environment. The caller never gets the credential. That is one of these permissions:
- `unkey:v1:<workspace_id>:projects/*/databases/*/credentials/*#write` (for the databases of any project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/*/credentials/*#write` (for the databases of one project)
- `unkey:v1:<workspace_id>:projects/<project_id>/databases/<database_id>/credentials/*#write` (for one database)

And it must be able to write the connection, with one of these permissions:
- `unkey:v1:<workspace_id>:projects/*/apps/*/environments/*/connections/*#write` (to change any connection)
- `unkey:v1:<workspace_id>:projects/<project_id>/apps/<app_id>/environments/<environment_id>/connections/*#write` (to change the connections of one environment)
- `unkey:v1:<workspace_id>:projects/<project_id>/apps/<app_id>/environments/<environment_id>/connections/<connection_id>#write` (to change one connection)

Replace `<workspace_id>` with the authenticated workspace ID.


### Example Usage: branchNotFound

<!-- UsageSnippet language="python" operationID="connections.updateConnection" method="post" path="/v2/connections.updateConnection" example="branchNotFound" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.connections.update_connection(connection_id="conn_1234abcd", config={
        "planetscale_database": {
            "branch": "b4n8w2yc6rtv",
            "env_vars": {
                "url": "PAYMENTS_URL",
                "unpooled_url": "PAYMENTS_UNPOOLED_URL",
                "replica_url": "PAYMENTS_REPLICA_URL",
            },
        },
    })

    # Handle response
    print(res)

```
### Example Usage: connectionNotFound

<!-- UsageSnippet language="python" operationID="connections.updateConnection" method="post" path="/v2/connections.updateConnection" example="connectionNotFound" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.connections.update_connection(connection_id="conn_1234abcd", config={
        "planetscale_database": {
            "branch": "b4n8w2yc6rtv",
            "env_vars": {
                "url": "PAYMENTS_URL",
                "unpooled_url": "PAYMENTS_UNPOOLED_URL",
                "replica_url": "PAYMENTS_REPLICA_URL",
            },
        },
    })

    # Handle response
    print(res)

```
### Example Usage: keyTaken

<!-- UsageSnippet language="python" operationID="connections.updateConnection" method="post" path="/v2/connections.updateConnection" example="keyTaken" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.connections.update_connection(connection_id="conn_1234abcd", config={
        "planetscale_database": {
            "branch": "b4n8w2yc6rtv",
            "env_vars": {
                "url": "PAYMENTS_URL",
                "unpooled_url": "PAYMENTS_UNPOOLED_URL",
                "replica_url": "PAYMENTS_REPLICA_URL",
            },
        },
    })

    # Handle response
    print(res)

```
### Example Usage: noReplicas

<!-- UsageSnippet language="python" operationID="connections.updateConnection" method="post" path="/v2/connections.updateConnection" example="noReplicas" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.connections.update_connection(connection_id="conn_1234abcd", config={
        "planetscale_database": {
            "branch": "b4n8w2yc6rtv",
            "env_vars": {
                "url": "PAYMENTS_URL",
                "unpooled_url": "PAYMENTS_UNPOOLED_URL",
                "replica_url": "PAYMENTS_REPLICA_URL",
            },
        },
    })

    # Handle response
    print(res)

```
### Example Usage: otherBranch

<!-- UsageSnippet language="python" operationID="connections.updateConnection" method="post" path="/v2/connections.updateConnection" example="otherBranch" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.connections.update_connection(connection_id="conn_1234abcd", config={
        "planetscale_database": {
            "branch": "b4n8w2yc6rtv",
            "env_vars": {
                "url": "PAYMENTS_URL",
                "unpooled_url": "PAYMENTS_UNPOOLED_URL",
                "replica_url": "PAYMENTS_REPLICA_URL",
            },
        },
    })

    # Handle response
    print(res)

```

### Parameters

| Parameter                                                                                       | Type                                                                                            | Required                                                                                        | Description                                                                                     | Example                                                                                         |
| ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `connection_id`                                                                                 | *str*                                                                                           | :heavy_check_mark:                                                                              | The id of the connection, from `connections.listConnections` or `connections.createConnection`. | conn_1234abcd                                                                                   |
| `config`                                                                                        | [models.ConnectionConfigUnion](../../models/connectionconfigunion.md)                           | :heavy_check_mark:                                                                              | The config of a connection. It has exactly one member, named after the type of the resource.    |                                                                                                 |
| `retries`                                                                                       | [Optional[utils.RetryConfig]](../../models/utils/retryconfig.md)                                | :heavy_minus_sign:                                                                              | Configuration to override the default retry behavior of the client.                             |                                                                                                 |

### Response

**[models.V2ConnectionsUpdateConnectionResponseBody](../../models/v2connectionsupdateconnectionresponsebody.md)**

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