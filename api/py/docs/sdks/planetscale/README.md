# Integrations.Planetscale

## Overview

### Available Operations

* [connect_account](#connect_account) - Connect PlanetScale
* [disconnect_account](#disconnect_account) - Disconnect PlanetScale
* [list_cluster_sizes](#list_cluster_sizes) - List the cluster sizes of a PlanetScale region
* [list_organization_databases](#list_organization_databases) - List the databases of a PlanetScale organization
* [list_organizations](#list_organizations) - List PlanetScale organizations
* [list_regions](#list_regions) - List the regions of a PlanetScale organization

## connect_account

Start connecting a PlanetScale account to your workspace. Returns a PlanetScale authorize URL: open it in a browser and give Unkey access to an organization. After that PlanetScale returns to Unkey, which connects the account to the workspace.

The person who opens the URL must be signed in to Unkey. The connection is workspace-wide and the request takes no parameters. After the connect, add a database to a project with `databases.connectDatabase` or `databases.createDatabase`.

Send the request again to reconnect a workspace whose PlanetScale access was revoked.

The workspace must have the `databases`, `connections` and `app_v2` flags. Without them you get a `403`.

**Required Permissions**

Your root key must have the following permission:
- `unkey:v1:<workspace_id>:planetscale/accounts/*#write`

Replace `<workspace_id>` with the authenticated workspace ID.


### Example Usage

<!-- UsageSnippet language="python" operationID="integrations.planetscale.connectAccount" method="post" path="/v2/integrations/planetscale.connectAccount" example="success" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.integrations.planetscale.connect_account()

    # Handle response
    print(res)

```

### Parameters

| Parameter                                                           | Type                                                                | Required                                                            | Description                                                         |
| ------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------- |
| `retries`                                                           | [Optional[utils.RetryConfig]](../../models/utils/retryconfig.md)    | :heavy_minus_sign:                                                  | Configuration to override the default retry behavior of the client. |

### Response

**[models.V2IntegrationsPlanetscaleConnectAccountResponseBody](../../models/v2integrationsplanetscaleconnectaccountresponsebody.md)**

### Errors

| Error Type                          | Status Code                         | Content Type                        |
| ----------------------------------- | ----------------------------------- | ----------------------------------- |
| errors.BadRequestErrorResponse      | 400                                 | application/json                    |
| errors.UnauthorizedErrorResponse    | 401                                 | application/json                    |
| errors.ForbiddenErrorResponse       | 403                                 | application/json                    |
| errors.TooManyRequestsErrorResponse | 429                                 | application/json                    |
| errors.InternalServerErrorResponse  | 500                                 | application/json                    |
| errors.APIError                     | 4XX, 5XX                            | \*/\*                               |

## disconnect_account

Disconnect PlanetScale from your workspace. The request takes no parameters. Your databases stay in PlanetScale.

The response comes at once, and Unkey does the disconnect after it, usually within seconds. It removes every database from every project of the workspace:
- It deletes all connections of environments to those databases.
- It deletes, in PlanetScale, the credentials that deployments have for those databases. A deployment that runs loses its access to the database.
- It removes the databases and the PlanetScale account, and revokes its access to PlanetScale.

Until then, `databases.listDatabases` still returns the databases. Unkey retries a failed delete on its own.

If Unkey has lost its access to PlanetScale while deployments have credentials, it cannot delete them, and you get a `412`. Connect PlanetScale again, then send the request again.

The workspace must have the `databases`, `connections` and `app_v2` flags. Without them you get a `403`.

**Required Permissions**

Your root key must have one of the following permissions:
- `unkey:v1:<workspace_id>:planetscale/accounts/*#delete` (any PlanetScale account of the workspace)
- `unkey:v1:<workspace_id>:planetscale/accounts/<account_id>#delete` (the connected account)

Replace `<workspace_id>` with the authenticated workspace ID. A key that cannot read the account gets a `404`, as if no account were connected.


### Example Usage

<!-- UsageSnippet language="python" operationID="integrations.planetscale.disconnectAccount" method="post" path="/v2/integrations/planetscale.disconnectAccount" example="disconnected" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.integrations.planetscale.disconnect_account()

    # Handle response
    print(res)

```

### Parameters

| Parameter                                                           | Type                                                                | Required                                                            | Description                                                         |
| ------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------------------------------- |
| `retries`                                                           | [Optional[utils.RetryConfig]](../../models/utils/retryconfig.md)    | :heavy_minus_sign:                                                  | Configuration to override the default retry behavior of the client. |

### Response

**[models.V2IntegrationsPlanetscaleDisconnectAccountResponseBody](../../models/v2integrationsplanetscaledisconnectaccountresponsebody.md)**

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

## list_cluster_sizes

List the cluster sizes and prices for an engine in an AWS region. Pass `size` as `cluster.size` to `databases.createDatabase` or `databases.createBranch`. A size with `development` set to `true` is for `databases.createBranch` only.

`monthlyPrice` is PlanetScale's monthly list price in USD by cluster type, not a quote. A missing key means no published price for that cluster type. Development sizes have no `monthlyPrice` here, but a development branch can still cost money.

Needs a connected PlanetScale account.

**Required Permissions**

One of:
- `unkey:v1:<workspace_id>:planetscale/accounts/*#read`
- `unkey:v1:<workspace_id>:planetscale/accounts/<account_id>#read`

Without one you get a `404`.


### Example Usage: notConnected

<!-- UsageSnippet language="python" operationID="integrations.planetscale.listClusterSizes" method="post" path="/v2/integrations/planetscale.listClusterSizes" example="notConnected" -->
```python
from unkey.py import Unkey, models


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.integrations.planetscale.list_cluster_sizes(organization="acme", engine=models.DatabaseEngine.POSTGRESQL, region="us-east")

    # Handle response
    print(res)

```
### Example Usage: planetscaleRateLimited

<!-- UsageSnippet language="python" operationID="integrations.planetscale.listClusterSizes" method="post" path="/v2/integrations/planetscale.listClusterSizes" example="planetscaleRateLimited" -->
```python
from unkey.py import Unkey, models


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.integrations.planetscale.list_cluster_sizes(organization="acme", engine=models.DatabaseEngine.POSTGRESQL, region="us-east")

    # Handle response
    print(res)

```
### Example Usage: planetscaleUnavailable

<!-- UsageSnippet language="python" operationID="integrations.planetscale.listClusterSizes" method="post" path="/v2/integrations/planetscale.listClusterSizes" example="planetscaleUnavailable" -->
```python
from unkey.py import Unkey, models


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.integrations.planetscale.list_cluster_sizes(organization="acme", engine=models.DatabaseEngine.POSTGRESQL, region="us-east")

    # Handle response
    print(res)

```
### Example Usage: postgres

<!-- UsageSnippet language="python" operationID="integrations.planetscale.listClusterSizes" method="post" path="/v2/integrations/planetscale.listClusterSizes" example="postgres" -->
```python
from unkey.py import Unkey, models


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.integrations.planetscale.list_cluster_sizes(organization="acme", engine=models.DatabaseEngine.POSTGRESQL, region="us-east")

    # Handle response
    print(res)

```
### Example Usage: reconnectRequired

<!-- UsageSnippet language="python" operationID="integrations.planetscale.listClusterSizes" method="post" path="/v2/integrations/planetscale.listClusterSizes" example="reconnectRequired" -->
```python
from unkey.py import Unkey, models


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.integrations.planetscale.list_cluster_sizes(organization="acme", engine=models.DatabaseEngine.POSTGRESQL, region="us-east")

    # Handle response
    print(res)

```

### Parameters

| Parameter                                                                                    | Type                                                                                         | Required                                                                                     | Description                                                                                  | Example                                                                                      |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `organization`                                                                               | *str*                                                                                        | :heavy_check_mark:                                                                           | The name of the PlanetScale organization, from `integrations.planetscale.listOrganizations`. | acme                                                                                         |
| `engine`                                                                                     | [models.DatabaseEngine](../../models/databaseengine.md)                                      | :heavy_check_mark:                                                                           | The database engine. `mysql` means Vitess.                                                   | postgresql                                                                                   |
| `region`                                                                                     | *str*                                                                                        | :heavy_check_mark:                                                                           | The slug of the region, from `integrations.planetscale.listRegions`.                         | us-east                                                                                      |
| `retries`                                                                                    | [Optional[utils.RetryConfig]](../../models/utils/retryconfig.md)                             | :heavy_minus_sign:                                                                           | Configuration to override the default retry behavior of the client.                          |                                                                                              |

### Response

**[models.V2IntegrationsPlanetscaleListClusterSizesResponseBody](../../models/v2integrationsplanetscalelistclustersizesresponsebody.md)**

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

## list_organization_databases

List the databases of a PlanetScale organization that the connected PlanetScale account can see.

Use it to find the database to pass to `databases.connectDatabase`. Get the organization from `integrations.planetscale.listOrganizations`.

The databases come from PlanetScale at the time of the request. Nothing is cached. Results are paginated; when `hasMore` is true, pass the returned `cursor` to fetch the next page.

**Important**: the workspace must have a PlanetScale account connected. Without one you get a `404`. If PlanetScale refuses the connection, you get a `412` and must connect PlanetScale again.

The workspace must have the `databases`, `connections` and `app_v2` flags. Without them you get a `403`.

**Required Permissions**

Your root key must have one of the following permissions:
- `unkey:v1:<workspace_id>:planetscale/accounts/*#read` (any PlanetScale account of the workspace)
- `unkey:v1:<workspace_id>:planetscale/accounts/<account_id>#read` (the connected account)

Replace `<workspace_id>` with the authenticated workspace ID. A key that cannot read the account gets a `404`, as if no account were connected.


### Example Usage: databases

<!-- UsageSnippet language="python" operationID="integrations.planetscale.listOrganizationDatabases" method="post" path="/v2/integrations/planetscale.listOrganizationDatabases" example="databases" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.integrations.planetscale.list_organization_databases(organization="acme", limit=100, cursor="2")

    while res is not None:
        # Handle items

        res = res.next()

```
### Example Usage: firstPage

<!-- UsageSnippet language="python" operationID="integrations.planetscale.listOrganizationDatabases" method="post" path="/v2/integrations/planetscale.listOrganizationDatabases" example="firstPage" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.integrations.planetscale.list_organization_databases(organization="acme", limit=100, cursor="2")

    while res is not None:
        # Handle items

        res = res.next()

```
### Example Usage: notConnected

<!-- UsageSnippet language="python" operationID="integrations.planetscale.listOrganizationDatabases" method="post" path="/v2/integrations/planetscale.listOrganizationDatabases" example="notConnected" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.integrations.planetscale.list_organization_databases(organization="acme", limit=100, cursor="2")

    while res is not None:
        # Handle items

        res = res.next()

```
### Example Usage: paginated

<!-- UsageSnippet language="python" operationID="integrations.planetscale.listOrganizationDatabases" method="post" path="/v2/integrations/planetscale.listOrganizationDatabases" example="paginated" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.integrations.planetscale.list_organization_databases(organization="acme", limit=20, cursor="2")

    while res is not None:
        # Handle items

        res = res.next()

```
### Example Usage: planetscaleRateLimited

<!-- UsageSnippet language="python" operationID="integrations.planetscale.listOrganizationDatabases" method="post" path="/v2/integrations/planetscale.listOrganizationDatabases" example="planetscaleRateLimited" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.integrations.planetscale.list_organization_databases(organization="acme", limit=100, cursor="2")

    while res is not None:
        # Handle items

        res = res.next()

```
### Example Usage: planetscaleUnavailable

<!-- UsageSnippet language="python" operationID="integrations.planetscale.listOrganizationDatabases" method="post" path="/v2/integrations/planetscale.listOrganizationDatabases" example="planetscaleUnavailable" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.integrations.planetscale.list_organization_databases(organization="acme", limit=100, cursor="2")

    while res is not None:
        # Handle items

        res = res.next()

```
### Example Usage: reconnectRequired

<!-- UsageSnippet language="python" operationID="integrations.planetscale.listOrganizationDatabases" method="post" path="/v2/integrations/planetscale.listOrganizationDatabases" example="reconnectRequired" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.integrations.planetscale.list_organization_databases(organization="acme", limit=100, cursor="2")

    while res is not None:
        # Handle items

        res = res.next()

```

### Parameters

| Parameter                                                                                                                                                                                                                                                          | Type                                                                                                                                                                                                                                                               | Required                                                                                                                                                                                                                                                           | Description                                                                                                                                                                                                                                                        | Example                                                                                                                                                                                                                                                            |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `organization`                                                                                                                                                                                                                                                     | *str*                                                                                                                                                                                                                                                              | :heavy_check_mark:                                                                                                                                                                                                                                                 | The name of the PlanetScale organization, from `integrations.planetscale.listOrganizations`.                                                                                                                                                                       | acme                                                                                                                                                                                                                                                               |
| `limit`                                                                                                                                                                                                                                                            | *Optional[int]*                                                                                                                                                                                                                                                    | :heavy_minus_sign:                                                                                                                                                                                                                                                 | Maximum number of databases to return per request.                                                                                                                                                                                                                 |                                                                                                                                                                                                                                                                    |
| `cursor`                                                                                                                                                                                                                                                           | *Optional[str]*                                                                                                                                                                                                                                                    | :heavy_minus_sign:                                                                                                                                                                                                                                                 | Pagination cursor from a previous response to fetch the next page.<br/>Use when `hasMore: true` in the previous response, and send the same<br/>`limit` again. If a database is created or deleted between two requests,<br/>the next page can skip a database or repeat one.<br/> | 2                                                                                                                                                                                                                                                                  |
| `retries`                                                                                                                                                                                                                                                          | [Optional[utils.RetryConfig]](../../models/utils/retryconfig.md)                                                                                                                                                                                                   | :heavy_minus_sign:                                                                                                                                                                                                                                                 | Configuration to override the default retry behavior of the client.                                                                                                                                                                                                |                                                                                                                                                                                                                                                                    |

### Response

**[models.IntegrationsPlanetscaleListOrganizationDatabasesResponse](../../models/integrationsplanetscalelistorganizationdatabasesresponse.md)**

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

## list_organizations

List the PlanetScale organizations that the connected PlanetScale account can see. The list has every organization the PlanetScale user belongs to, also the ones they did not share with Unkey. `integrations.planetscale.listOrganizationDatabases` answers `403` for an organization that is not shared.

Use it to get the `organization` name for `databases.connectDatabase` and `databases.createDatabase` when no database is connected yet. Then every database in `databases.listDatabases` has it.

The organizations come from PlanetScale at the time of the request. Nothing is cached. Results are paginated; when `hasMore` is true, pass the returned `cursor` to fetch the next page.

**Important**: the workspace must have a PlanetScale account connected. Without one you get a `404`. If PlanetScale refuses the connection, you get a `412` and must connect PlanetScale again.

The workspace must have the `databases`, `connections` and `app_v2` flags. Without them you get a `403`.

**Required Permissions**

Your root key must have one of the following permissions:
- `unkey:v1:<workspace_id>:planetscale/accounts/*#read` (any PlanetScale account of the workspace)
- `unkey:v1:<workspace_id>:planetscale/accounts/<account_id>#read` (the connected account)

Replace `<workspace_id>` with the authenticated workspace ID. A key that cannot read the account gets a `404`, as if no account were connected.


### Example Usage: firstPage

<!-- UsageSnippet language="python" operationID="integrations.planetscale.listOrganizations" method="post" path="/v2/integrations/planetscale.listOrganizations" example="firstPage" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.integrations.planetscale.list_organizations(limit=100, cursor="2")

    while res is not None:
        # Handle items

        res = res.next()

```
### Example Usage: notConnected

<!-- UsageSnippet language="python" operationID="integrations.planetscale.listOrganizations" method="post" path="/v2/integrations/planetscale.listOrganizations" example="notConnected" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.integrations.planetscale.list_organizations(limit=100, cursor="2")

    while res is not None:
        # Handle items

        res = res.next()

```
### Example Usage: organizations

<!-- UsageSnippet language="python" operationID="integrations.planetscale.listOrganizations" method="post" path="/v2/integrations/planetscale.listOrganizations" example="organizations" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.integrations.planetscale.list_organizations(limit=100, cursor="2")

    while res is not None:
        # Handle items

        res = res.next()

```
### Example Usage: paginated

<!-- UsageSnippet language="python" operationID="integrations.planetscale.listOrganizations" method="post" path="/v2/integrations/planetscale.listOrganizations" example="paginated" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.integrations.planetscale.list_organizations(limit=20, cursor="2")

    while res is not None:
        # Handle items

        res = res.next()

```
### Example Usage: planetscaleRateLimited

<!-- UsageSnippet language="python" operationID="integrations.planetscale.listOrganizations" method="post" path="/v2/integrations/planetscale.listOrganizations" example="planetscaleRateLimited" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.integrations.planetscale.list_organizations(limit=100, cursor="2")

    while res is not None:
        # Handle items

        res = res.next()

```
### Example Usage: planetscaleUnavailable

<!-- UsageSnippet language="python" operationID="integrations.planetscale.listOrganizations" method="post" path="/v2/integrations/planetscale.listOrganizations" example="planetscaleUnavailable" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.integrations.planetscale.list_organizations(limit=100, cursor="2")

    while res is not None:
        # Handle items

        res = res.next()

```
### Example Usage: reconnectRequired

<!-- UsageSnippet language="python" operationID="integrations.planetscale.listOrganizations" method="post" path="/v2/integrations/planetscale.listOrganizations" example="reconnectRequired" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.integrations.planetscale.list_organizations(limit=100, cursor="2")

    while res is not None:
        # Handle items

        res = res.next()

```

### Parameters

| Parameter                                                                                                                                               | Type                                                                                                                                                    | Required                                                                                                                                                | Description                                                                                                                                             | Example                                                                                                                                                 |
| ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `limit`                                                                                                                                                 | *Optional[int]*                                                                                                                                         | :heavy_minus_sign:                                                                                                                                      | Maximum number of organizations to return per request.                                                                                                  |                                                                                                                                                         |
| `cursor`                                                                                                                                                | *Optional[str]*                                                                                                                                         | :heavy_minus_sign:                                                                                                                                      | Pagination cursor from a previous response to fetch the next page.<br/>Use when `hasMore: true` in the previous response, and send the same<br/>`limit` again.<br/> | 2                                                                                                                                                       |
| `retries`                                                                                                                                               | [Optional[utils.RetryConfig]](../../models/utils/retryconfig.md)                                                                                        | :heavy_minus_sign:                                                                                                                                      | Configuration to override the default retry behavior of the client.                                                                                     |                                                                                                                                                         |

### Response

**[models.IntegrationsPlanetscaleListOrganizationsResponse](../../models/integrationsplanetscalelistorganizationsresponse.md)**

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

## list_regions

List the AWS regions of a PlanetScale organization. Pass `slug` as `region` to `databases.createDatabase` and `integrations.planetscale.listClusterSizes`.

Needs a connected PlanetScale account.

**Required Permissions**

One of:
- `unkey:v1:<workspace_id>:planetscale/accounts/*#read`
- `unkey:v1:<workspace_id>:planetscale/accounts/<account_id>#read`

Without one you get a `404`.


### Example Usage: notConnected

<!-- UsageSnippet language="python" operationID="integrations.planetscale.listRegions" method="post" path="/v2/integrations/planetscale.listRegions" example="notConnected" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.integrations.planetscale.list_regions(organization="acme")

    # Handle response
    print(res)

```
### Example Usage: planetscaleRateLimited

<!-- UsageSnippet language="python" operationID="integrations.planetscale.listRegions" method="post" path="/v2/integrations/planetscale.listRegions" example="planetscaleRateLimited" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.integrations.planetscale.list_regions(organization="acme")

    # Handle response
    print(res)

```
### Example Usage: planetscaleUnavailable

<!-- UsageSnippet language="python" operationID="integrations.planetscale.listRegions" method="post" path="/v2/integrations/planetscale.listRegions" example="planetscaleUnavailable" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.integrations.planetscale.list_regions(organization="acme")

    # Handle response
    print(res)

```
### Example Usage: reconnectRequired

<!-- UsageSnippet language="python" operationID="integrations.planetscale.listRegions" method="post" path="/v2/integrations/planetscale.listRegions" example="reconnectRequired" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.integrations.planetscale.list_regions(organization="acme")

    # Handle response
    print(res)

```
### Example Usage: regions

<!-- UsageSnippet language="python" operationID="integrations.planetscale.listRegions" method="post" path="/v2/integrations/planetscale.listRegions" example="regions" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.integrations.planetscale.list_regions(organization="acme")

    # Handle response
    print(res)

```

### Parameters

| Parameter                                                                                    | Type                                                                                         | Required                                                                                     | Description                                                                                  | Example                                                                                      |
| -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `organization`                                                                               | *str*                                                                                        | :heavy_check_mark:                                                                           | The name of the PlanetScale organization, from `integrations.planetscale.listOrganizations`. | acme                                                                                         |
| `retries`                                                                                    | [Optional[utils.RetryConfig]](../../models/utils/retryconfig.md)                             | :heavy_minus_sign:                                                                           | Configuration to override the default retry behavior of the client.                          |                                                                                              |

### Response

**[models.V2IntegrationsPlanetscaleListRegionsResponseBody](../../models/v2integrationsplanetscalelistregionsresponsebody.md)**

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