# Portal

## Overview

Customer Portal session management

### Available Operations

* [create_domain](#create_domain) - Create portal domain
* [create_key](#create_key) - Create portal key
* [create_portal](#create_portal) - Create portal
* [create_session](#create_session) - Create portal session
* [delete_domain](#delete_domain) - Delete portal domain
* [delete_key](#delete_key) - Delete portal key
* [delete_portal](#delete_portal) - Delete portal
* [exchange_code](#exchange_code) - Exchange portal code
* [get_domain](#get_domain) - Get portal domain
* [get_portal](#get_portal) - Get portal
* [get_verifications](#get_verifications) - Get portal verifications
* [list_domains](#list_domains) - List portal domains
* [list_keys](#list_keys) - List portal keys
* [list_sessions](#list_sessions) - List portal sessions
* [reroll_key](#reroll_key) - Reroll portal key
* [revoke_session](#revoke_session) - Revoke portal sessions
* [update_portal](#update_portal) - Update portal
* [verify_domain](#verify_domain) - Verify portal domain

## create_domain

Attach a custom domain to a portal and start verifying it.

The domain is created in the `pending` state and does not serve the portal until
verification succeeds. The response returns `dnsRecords`: create every entry exactly as
given. Verification runs in the background; poll `portal.getDomain` for the result.

A name already attached to one of your portals or environments returns a 409.

Requires `unkey:v1:<workspace_id>:projects/<project_id>/portals/<portal_id>/domains/*#write`.
Use `portals/*/domains/*#write` to attach domains to any portal in the project.
Without the permission this returns **404**, not 403, unless the key can read
the portal or its domains.


### Example Usage

<!-- UsageSnippet language="python" operationID="portal.createDomain" method="post" path="/v2/portal.createDomain" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.portal.create_domain(portal="proj_1234abcd", domain="portal.acme.com")

    # Handle response
    print(res)

```

### Parameters

| Parameter                                                                                                                                                                                                       | Type                                                                                                                                                                                                            | Required                                                                                                                                                                                                        | Description                                                                                                                                                                                                     | Example                                                                                                                                                                                                         |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `portal`                                                                                                                                                                                                        | *str*                                                                                                                                                                                                           | :heavy_check_mark:                                                                                                                                                                                              | Identifies a resource by either its unique ID or its slug.<br/>Accepts a prefixed ID (such as 'proj_' or 'app_') or a slug.<br/>                                                                                | proj_1234abcd                                                                                                                                                                                                   |
| `domain`                                                                                                                                                                                                        | *str*                                                                                                                                                                                                           | :heavy_check_mark:                                                                                                                                                                                              | Fully qualified domain name to attach to the portal, without a scheme, port, or path.<br/>Must be unique across your workspace: a name already attached to a portal or to an<br/>environment cannot be attached again.<br/> | portal.acme.com                                                                                                                                                                                                 |
| `retries`                                                                                                                                                                                                       | [Optional[utils.RetryConfig]](../../models/utils/retryconfig.md)                                                                                                                                                | :heavy_minus_sign:                                                                                                                                                                                              | Configuration to override the default retry behavior of the client.                                                                                                                                             |                                                                                                                                                                                                                 |

### Response

**[models.V2PortalCreateDomainResponseBody](../../models/v2portalcreatedomainresponsebody.md)**

### Errors

| Error Type                          | Status Code                         | Content Type                        |
| ----------------------------------- | ----------------------------------- | ----------------------------------- |
| errors.BadRequestErrorResponse      | 400                                 | application/json                    |
| errors.UnauthorizedErrorResponse    | 401                                 | application/json                    |
| errors.ForbiddenErrorResponse       | 403                                 | application/json                    |
| errors.NotFoundErrorResponse        | 404                                 | application/json                    |
| errors.ConflictErrorResponse        | 409                                 | application/json                    |
| errors.TooManyRequestsErrorResponse | 429                                 | application/json                    |
| errors.InternalServerErrorResponse  | 500                                 | application/json                    |
| errors.APIError                     | 4XX, 5XX                            | \*/\*                               |

## create_key

Create an API key for the authenticated portal session's end user, within
the key-creation policy the session was created with.

The key is owned by the session's external identity and lives in the
session's keyspace, so the request has no `externalId` or `apiId` field.
Rate limits, expiry, permissions, and roles must stay within the policy;
a value outside it is refused rather than adjusted.


### Example Usage

<!-- UsageSnippet language="python" operationID="portal.createKey" method="post" path="/v2/portal.createKey" -->
```python
from unkey.py import Unkey, models


with Unkey() as unkey:

    res = unkey.portal.create_key(security=models.PortalCreateKeySecurity(
        portal_session="<YOUR_API_KEY_HERE>",
    ), name="Production server", ratelimits=[
        {
            "name": "requests",
            "limit": 50,
            "duration": 60000,
        },
    ], expires_in=2592000000, permissions=[
        "documents.write",
    ], roles=[
        "editor",
    ])

    # Handle response
    print(res)

```

### Parameters

| Parameter                                                                                                                                                                                                                   | Type                                                                                                                                                                                                                        | Required                                                                                                                                                                                                                    | Description                                                                                                                                                                                                                 | Example                                                                                                                                                                                                                     |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `security`                                                                                                                                                                                                                  | [models.PortalCreateKeySecurity](../../models/portalcreatekeysecurity.md)                                                                                                                                                   | :heavy_check_mark:                                                                                                                                                                                                          | N/A                                                                                                                                                                                                                         |                                                                                                                                                                                                                             |
| `name`                                                                                                                                                                                                                      | *Optional[str]*                                                                                                                                                                                                             | :heavy_minus_sign:                                                                                                                                                                                                          | A label for the key, shown to the end user and in the dashboard.                                                                                                                                                            | Production server                                                                                                                                                                                                           |
| `ratelimits`                                                                                                                                                                                                                | List[[models.V2PortalCreateKeyRatelimit](../../models/v2portalcreatekeyratelimit.md)]                                                                                                                                       | :heavy_minus_sign:                                                                                                                                                                                                          | Tightens rate limits the policy defines. Each entry must name a policy<br/>rate limit and may only lower its limit or lengthen its duration. Policy<br/>rate limits left out are applied at the policy's values.<br/>       |                                                                                                                                                                                                                             |
| `expires_in`                                                                                                                                                                                                                | *Optional[int]*                                                                                                                                                                                                             | :heavy_minus_sign:                                                                                                                                                                                                          | How long the key lives, in milliseconds from creation. At least one hour,<br/>and at most the policy's maximum lifetime. Omitted, the key lives for the<br/>policy's maximum lifetime, or never expires when the policy sets none.<br/> | 2592000000                                                                                                                                                                                                                  |
| `permissions`                                                                                                                                                                                                               | List[*str*]                                                                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                                                                          | Optional permission slugs the policy allows. Permissions the policy<br/>requires are always attached.<br/>                                                                                                                  | [<br/>"documents.write"<br/>]                                                                                                                                                                                               |
| `roles`                                                                                                                                                                                                                     | List[*str*]                                                                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                                                                          | Optional role names the policy allows. Roles the policy requires are<br/>always attached.<br/>                                                                                                                              | [<br/>"editor"<br/>]                                                                                                                                                                                                        |
| `retries`                                                                                                                                                                                                                   | [Optional[utils.RetryConfig]](../../models/utils/retryconfig.md)                                                                                                                                                            | :heavy_minus_sign:                                                                                                                                                                                                          | Configuration to override the default retry behavior of the client.                                                                                                                                                         |                                                                                                                                                                                                                             |

### Response

**[models.V2KeysCreateKeyResponseBody](../../models/v2keyscreatekeyresponsebody.md)**

### Errors

| Error Type                             | Status Code                            | Content Type                           |
| -------------------------------------- | -------------------------------------- | -------------------------------------- |
| errors.BadRequestErrorResponse         | 400                                    | application/json                       |
| errors.UnauthorizedErrorResponse       | 401                                    | application/json                       |
| errors.ForbiddenErrorResponse          | 403                                    | application/json                       |
| errors.PreconditionFailedErrorResponse | 412                                    | application/json                       |
| errors.TooManyRequestsErrorResponse    | 429                                    | application/problem+json               |
| errors.InternalServerErrorResponse     | 500                                    | application/json                       |
| errors.APIError                        | 4XX, 5XX                               | \*/\*                                  |

## create_portal

Create a portal for one app or keyspace in your workspace.

Unreleased and subject to change without notice.

Send exactly one of `keyspaceId` or `appId`. That resource must belong to your
workspace, and it can back only one portal, so a second portal for the same
resource is a **409**.

`displayName` is what your end users see. It is yours to set and change
independently of the resource the portal serves.

**Required Permissions**

Your root key must have `unkey:v1:<workspace_id>:projects/<project_id>/portals/*#write`
for the project that owns the app or keyspace. A grant scoped to a specific
portal ID does not authorize creation, because the ID does not exist yet.

You must also have read permission on the resource the portal serves:

- `unkey:v1:<workspace_id>:projects/<project_id>/apps/<app_id>#read` for an app.
- `unkey:v1:<workspace_id>:projects/<project_id>/keyspaces/<keyspace_id>#read` for a keyspace.

Broader grants that cover these resources and actions also authorize the request.
A missing permission returns **403**. An app or keyspace outside your workspace
returns **404**, the same as a resource that does not exist.


### Example Usage

<!-- UsageSnippet language="python" operationID="portal.createPortal" method="post" path="/v2/portal.createPortal" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.portal.create_portal(request={
        "slug": "acme-portal",
        "display_name": "Acme",
        "keyspace_id": "ks_1234abcd",
        "app_id": "app_1234abcd",
        "enabled": True,
        "logo_url": "https://cdn.example.com/logo.svg",
        "primary_color": "#6366f1",
    })

    # Handle response
    print(res)

```

### Parameters

| Parameter                                                                                           | Type                                                                                                | Required                                                                                            | Description                                                                                         |
| --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `request`                                                                                           | [models.V2PortalCreatePortalRequestBodyUnion](../../models/v2portalcreateportalrequestbodyunion.md) | :heavy_check_mark:                                                                                  | The request object to use for the request.                                                          |
| `retries`                                                                                           | [Optional[utils.RetryConfig]](../../models/utils/retryconfig.md)                                    | :heavy_minus_sign:                                                                                  | Configuration to override the default retry behavior of the client.                                 |

### Response

**[models.V2PortalCreatePortalResponseBody](../../models/v2portalcreateportalresponsebody.md)**

### Errors

| Error Type                          | Status Code                         | Content Type                        |
| ----------------------------------- | ----------------------------------- | ----------------------------------- |
| errors.BadRequestErrorResponse      | 400                                 | application/json                    |
| errors.UnauthorizedErrorResponse    | 401                                 | application/json                    |
| errors.ForbiddenErrorResponse       | 403                                 | application/json                    |
| errors.NotFoundErrorResponse        | 404                                 | application/json                    |
| errors.ConflictErrorResponse        | 409                                 | application/json                    |
| errors.TooManyRequestsErrorResponse | 429                                 | application/problem+json            |
| errors.InternalServerErrorResponse  | 500                                 | application/json                    |
| errors.APIError                     | 4XX, 5XX                            | \*/\*                               |

## create_session

Create a portal session for an end user and get the URL to redirect them to.

The URL carries a single-use exchange code valid for 15 minutes, which the portal
redeems exactly once for a 24-hour access token via `portal.exchangeCode`.

**Required Permissions**

Authorization runs in two stages, and both must pass.

First, your root key must have
`unkey:v1:<workspace_id>:projects/<project_id>/portals/<portal_id>/sessions/*#write`.
Write permission on the portal itself does not grant permission to mint sessions.

Second, a session can never carry a capability your root key does not itself
hold. Each requested scope additionally requires the equivalent permission on
every keyspace the portal resolves to:
- `keys:read` requires `unkey:v1:<workspace_id>:projects/<project_id>/keyspaces/<keyspace_id>/keys/*#read`
  and `unkey:v1:<workspace_id>:projects/<project_id>/keyspaces/<keyspace_id>#read`.
- `keys:reroll` requires `unkey:v1:<workspace_id>:projects/<project_id>/keyspaces/<keyspace_id>/keys/*#write`,
  including when the keyspace stores encrypted keys.
- `keys:create` requires `unkey:v1:<workspace_id>:projects/<project_id>/keyspaces/<keyspace_id>/keys/*#write`,
  the same permission creating a key with `keys.createKey` requires.
- `keys:delete` requires `unkey:v1:<workspace_id>:projects/<project_id>/keyspaces/<keyspace_id>/keys/*#delete`,
  the same permission deleting a key with `keys.deleteKey` requires.
- `analytics:read` requires `unkey:v1:<workspace_id>:projects/<project_id>/keyspaces/<keyspace_id>/logs#read`.

Broader URN grants that cover these resources and actions are also accepted.
A grant on one concrete key cannot satisfy the `keys/*` requirement.
Requesting a scope you do not hold
returns 403 for the whole request rather than minting a reduced session, so a
missing grant is visible instead of surfacing later as a broken portal.

Missing the portal permission itself returns **404** when your root key
cannot read the portal or its sessions, so a caller who cannot see a portal
is not told whether it exists. A root key that can read the portal but lacks
the permission gets **403**.

Your root key must also be associated with a workspace that has an enabled portal.


### Example Usage

<!-- UsageSnippet language="python" operationID="portal.createSession" method="post" path="/v2/portal.createSession" -->
```python
from unkey.py import Unkey, models


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.portal.create_session(portal="proj_1234abcd", external_id="user_123", scopes=[
        models.Scope.KEYS_READ,
        models.Scope.KEYS_REROLL,
        models.Scope.ANALYTICS_READ,
    ], key_creation={
        "max_keys": 5,
        "ratelimits": [
            {
                "name": "requests",
                "limit": 100,
                "duration": 60000,
            },
        ],
        "max_lifetime": 2592000000,
        "permissions": {
            "required": [
                "documents.read",
            ],
            "allowed": [
                "documents.write",
            ],
        },
        "roles": {
            "required": [
                "reader",
            ],
            "allowed": [
                "editor",
            ],
        },
    }, return_url="https://app.example.com/settings/api-keys", hostname="developers.example.com")

    # Handle response
    print(res)

```

### Parameters

| Parameter                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Type                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Required                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Example                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `portal`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | *str*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | :heavy_check_mark:                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Identifies a resource by either its unique ID or its slug.<br/>Accepts a prefixed ID (such as 'proj_' or 'app_') or a slug.<br/>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | proj_1234abcd                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `external_id`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | *str*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | :heavy_check_mark:                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | The end user's identifier in the customer's system.<br/>Accepts arbitrary string values (user IDs, emails, UUIDs, etc.).<br/>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | user_123                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `scopes`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | List[[models.Scope](../../models/scope.md)]                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | :heavy_check_mark:                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | The capabilities granted to the end user in the Portal, from a fixed<br/>vocabulary. All capabilities are scoped to this end user: key capabilities<br/>(`keys:*`) apply only to keys the end user owns within the keyspace<br/>configured on the portal. An end user can never see another identity's<br/>keys.<br/><br/>Rerolling, key creation, key deletion, and usage analytics are all reached<br/>from the keys page, so `keys:reroll`, `keys:create`, `keys:delete`, and<br/>`analytics:read` each require `keys:read` in the same session; requesting<br/>any of them without it is rejected.<br/><br/>`keys:create` lets the end user create keys for themselves, bounded by the<br/>`keyCreation` policy, which it requires. It is not available on a portal<br/>mapped to an app. Created keys never carry credits, so do not grant it if<br/>you bill on credits. Created keys are ordinary keys in your keyspace: they<br/>keep working after the session ends, until they expire or you revoke them.<br/><br/>`keys:delete` lets the end user delete their own keys. The key stops<br/>verifying and can't be restored, but its record is kept for audit logs and<br/>analytics. It is not available on a portal mapped to an app.<br/><br/>Each scope requires the equivalent permission on your own root key. See<br/>Required Permissions on this operation.<br/> | [<br/>"keys:read",<br/>"keys:reroll"<br/>]                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `key_creation`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | [Optional[models.V2PortalCreateSessionKeyCreation]](../../models/v2portalcreatesessionkeycreation.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | :heavy_minus_sign:                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | What the end user may create through the portal. Required with the<br/>`keys:create` scope and rejected without it. The policy is fixed for the<br/>session's lifetime.<br/><br/>Created keys never carry credits, so do not grant `keys:create` if you bill<br/>on credits.<br/><br/>Created keys are recoverable when the keyspace stores encrypted keys, and<br/>not recoverable otherwise. This differs from `keys.createKey`, where<br/>recoverability is opt-in per key.<br/>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `return_url`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | *Optional[str]*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | :heavy_minus_sign:                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Absolute URL the end user is sent back to when they leave the portal, or<br/>when their session expires mid-visit. Set per session rather than per<br/>portal, so one portal can serve several entry points and return each user<br/>to the page they came from.<br/><br/>When omitted, the portal shows no return link.<br/>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | https://app.example.com/settings/api-keys                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| `hostname`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | *Optional[str]*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | :heavy_minus_sign:                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | A verified custom domain of this portal to build the session URL on, so<br/>end users stay on your domain. The domain must be verified on this<br/>portal; any other value is rejected.<br/><br/>When omitted, the URL uses Unkey's portal host.<br/>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | developers.example.com                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `retries`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | [Optional[utils.RetryConfig]](../../models/utils/retryconfig.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | :heavy_minus_sign:                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Configuration to override the default retry behavior of the client.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |

### Response

**[models.PortalCreateSessionResponse](../../models/portalcreatesessionresponse.md)**

### Errors

| Error Type                          | Status Code                         | Content Type                        |
| ----------------------------------- | ----------------------------------- | ----------------------------------- |
| errors.BadRequestErrorResponse      | 400                                 | application/json                    |
| errors.UnauthorizedErrorResponse    | 401                                 | application/json                    |
| errors.ForbiddenErrorResponse       | 403                                 | application/json                    |
| errors.NotFoundErrorResponse        | 404                                 | application/json                    |
| errors.ConflictErrorResponse        | 409                                 | application/json                    |
| errors.TooManyRequestsErrorResponse | 429                                 | application/problem+json            |
| errors.InternalServerErrorResponse  | 500                                 | application/json                    |
| errors.APIError                     | 4XX, 5XX                            | \*/\*                               |

## delete_domain

Detach a custom domain from a portal. A verified domain stops serving the portal.

Requires `unkey:v1:<workspace_id>:projects/<project_id>/portals/<portal_id>/domains/<domain_id>#delete`.
Use `portals/<portal_id>/domains/*#delete` to delete any domain on the portal.
Without the permission this returns **404**, not 403, unless the key can read
the portal or the domain.


### Example Usage

<!-- UsageSnippet language="python" operationID="portal.deleteDomain" method="post" path="/v2/portal.deleteDomain" example="accepted" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.portal.delete_domain(portal="proj_1234abcd", domain_id="pdom_1234abcd")

    # Handle response
    print(res)

```

### Parameters

| Parameter                                                                                                                | Type                                                                                                                     | Required                                                                                                                 | Description                                                                                                              | Example                                                                                                                  |
| ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| `portal`                                                                                                                 | *str*                                                                                                                    | :heavy_check_mark:                                                                                                       | Identifies a resource by either its unique ID or its slug.<br/>Accepts a prefixed ID (such as 'proj_' or 'app_') or a slug.<br/> | proj_1234abcd                                                                                                            |
| `domain_id`                                                                                                              | *str*                                                                                                                    | :heavy_check_mark:                                                                                                       | The portal domain ID that `portal.createDomain` returned.                                                                | pdom_1234abcd                                                                                                            |
| `retries`                                                                                                                | [Optional[utils.RetryConfig]](../../models/utils/retryconfig.md)                                                         | :heavy_minus_sign:                                                                                                       | Configuration to override the default retry behavior of the client.                                                      |                                                                                                                          |

### Response

**[models.V2PortalDeleteDomainResponseBody](../../models/v2portaldeletedomainresponsebody.md)**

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

## delete_key

Delete an API key owned by the authenticated portal session's end user.
The key stops verifying immediately.

This is the portal-scoped variant of `keys.deleteKey`. It authenticates only
with a portal session cookie, always soft deletes, and may only delete keys
owned by the session's external identity; any other key returns 404.


### Example Usage

<!-- UsageSnippet language="python" operationID="portal.deleteKey" method="post" path="/v2/portal.deleteKey" -->
```python
from unkey.py import Unkey, models


with Unkey() as unkey:

    res = unkey.portal.delete_key(security=models.PortalDeleteKeySecurity(
        portal_session="<YOUR_API_KEY_HERE>",
    ), key_id="key_2cGKbMxRyIzhCxo1Idjz8q")

    # Handle response
    print(res)

```

### Parameters

| Parameter                                                                                                                              | Type                                                                                                                                   | Required                                                                                                                               | Description                                                                                                                            | Example                                                                                                                                |
| -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `security`                                                                                                                             | [models.PortalDeleteKeySecurity](../../models/portaldeletekeysecurity.md)                                                              | :heavy_check_mark:                                                                                                                     | N/A                                                                                                                                    |                                                                                                                                        |
| `key_id`                                                                                                                               | *str*                                                                                                                                  | :heavy_check_mark:                                                                                                                     | The database identifier of the key to delete, as returned by `portal.listKeys`.<br/>The key must belong to the portal session's end user.<br/> | key_2cGKbMxRyIzhCxo1Idjz8q                                                                                                             |
| `retries`                                                                                                                              | [Optional[utils.RetryConfig]](../../models/utils/retryconfig.md)                                                                       | :heavy_minus_sign:                                                                                                                     | Configuration to override the default retry behavior of the client.                                                                    |                                                                                                                                        |

### Response

**[models.V2KeysDeleteKeyResponseBody](../../models/v2keysdeletekeyresponsebody.md)**

### Errors

| Error Type                          | Status Code                         | Content Type                        |
| ----------------------------------- | ----------------------------------- | ----------------------------------- |
| errors.BadRequestErrorResponse      | 400                                 | application/json                    |
| errors.UnauthorizedErrorResponse    | 401                                 | application/json                    |
| errors.ForbiddenErrorResponse       | 403                                 | application/json                    |
| errors.NotFoundErrorResponse        | 404                                 | application/json                    |
| errors.TooManyRequestsErrorResponse | 429                                 | application/problem+json            |
| errors.InternalServerErrorResponse  | 500                                 | application/json                    |
| errors.APIError                     | 4XX, 5XX                            | \*/\*                               |

## delete_portal

Delete a portal and revoke the sessions it minted.

Unreleased and subject to change without notice.

Its end users lose access rather than keeping it until their tokens expire.
Revocation is not instantaneous: session lookups are cached briefly, so a
request already in flight may still succeed.

The app or keyspace it served is untouched, and its slug becomes free for a
new portal.

Its custom domains are deleted with it: they stop serving and their DNS
records can be removed. Their certificates are not revoked.

**Required Permissions**

Your root key must have `delete` permission on
`unkey:v1:<workspace_id>:projects/<project_id>/portals/<portal_id>`.
A broader grant, such as `unkey:v1:<workspace_id>:**#delete`, also permits deletion.

A root key that cannot read the portal gets **404**. One that can read it
but lacks the permission gets **403**.


### Example Usage

<!-- UsageSnippet language="python" operationID="portal.deletePortal" method="post" path="/v2/portal.deletePortal" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.portal.delete_portal(portal="proj_1234abcd")

    # Handle response
    print(res)

```

### Parameters

| Parameter                                                                                                                | Type                                                                                                                     | Required                                                                                                                 | Description                                                                                                              | Example                                                                                                                  |
| ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| `portal`                                                                                                                 | *str*                                                                                                                    | :heavy_check_mark:                                                                                                       | Identifies a resource by either its unique ID or its slug.<br/>Accepts a prefixed ID (such as 'proj_' or 'app_') or a slug.<br/> | proj_1234abcd                                                                                                            |
| `retries`                                                                                                                | [Optional[utils.RetryConfig]](../../models/utils/retryconfig.md)                                                         | :heavy_minus_sign:                                                                                                       | Configuration to override the default retry behavior of the client.                                                      |                                                                                                                          |

### Response

**[models.V2PortalDeletePortalResponseBody](../../models/v2portaldeleteportalresponsebody.md)**

### Errors

| Error Type                          | Status Code                         | Content Type                        |
| ----------------------------------- | ----------------------------------- | ----------------------------------- |
| errors.BadRequestErrorResponse      | 400                                 | application/json                    |
| errors.UnauthorizedErrorResponse    | 401                                 | application/json                    |
| errors.ForbiddenErrorResponse       | 403                                 | application/json                    |
| errors.NotFoundErrorResponse        | 404                                 | application/json                    |
| errors.TooManyRequestsErrorResponse | 429                                 | application/problem+json            |
| errors.InternalServerErrorResponse  | 500                                 | application/json                    |
| errors.APIError                     | 4XX, 5XX                            | \*/\*                               |

## exchange_code

Exchange a short-lived code for a long-lived portal access token.

This endpoint is unauthenticated. The code itself serves as proof of authorization.
Each code can only be redeemed once; subsequent attempts return 401.

The returned access token is valid for 24 hours and should be stored as an
httpOnly cookie or used in the Authorization header for subsequent API calls.


### Example Usage

<!-- UsageSnippet language="python" operationID="portal.exchangeCode" method="post" path="/v2/portal.exchangeCode" -->
```python
from unkey.py import Unkey


with Unkey() as unkey:

    res = unkey.portal.exchange_code(code="pst_abc123def456", host="developers.example.com")

    # Handle response
    print(res)

```

### Parameters

| Parameter                                                                                                                                                                | Type                                                                                                                                                                     | Required                                                                                                                                                                 | Description                                                                                                                                                              | Example                                                                                                                                                                  |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `code`                                                                                                                                                                   | *str*                                                                                                                                                                    | :heavy_check_mark:                                                                                                                                                       | The exchange code carried by the portal URL from `portal.createSession`.<br/>Must be valid, unexpired, and not previously redeemed.<br/>                                 | pec_abc123def456                                                                                                                                                         |
| `host`                                                                                                                                                                   | *str*                                                                                                                                                                    | :heavy_check_mark:                                                                                                                                                       | The domain the end user is visiting, such as `developers.example.com`.<br/>The code only works on Unkey's portal domain or on one of this portal's<br/>verified custom domains.<br/> | developers.example.com                                                                                                                                                   |
| `retries`                                                                                                                                                                | [Optional[utils.RetryConfig]](../../models/utils/retryconfig.md)                                                                                                         | :heavy_minus_sign:                                                                                                                                                       | Configuration to override the default retry behavior of the client.                                                                                                      |                                                                                                                                                                          |

### Response

**[models.PortalExchangeCodeResponse](../../models/portalexchangecoderesponse.md)**

### Errors

| Error Type                          | Status Code                         | Content Type                        |
| ----------------------------------- | ----------------------------------- | ----------------------------------- |
| errors.BadRequestErrorResponse      | 400                                 | application/json                    |
| errors.UnauthorizedErrorResponse    | 401                                 | application/json                    |
| errors.TooManyRequestsErrorResponse | 429                                 | application/problem+json            |
| errors.InternalServerErrorResponse  | 500                                 | application/json                    |
| errors.APIError                     | 4XX, 5XX                            | \*/\*                               |

## get_domain

Read one custom domain attached to a portal, with its verification status and DNS records.

Requires `unkey:v1:<workspace_id>:projects/<project_id>/portals/<portal_id>/domains/<domain_id>#read`.
Use `portals/<portal_id>/domains/*#read` to read every domain on the portal.
Without the permission this returns **404**, not 403, unless the key can read
the portal itself.


### Example Usage: failed

<!-- UsageSnippet language="python" operationID="portal.getDomain" method="post" path="/v2/portal.getDomain" example="failed" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.portal.get_domain(portal="proj_1234abcd", domain_id="pdom_1234abcd")

    # Handle response
    print(res)

```
### Example Usage: verified

<!-- UsageSnippet language="python" operationID="portal.getDomain" method="post" path="/v2/portal.getDomain" example="verified" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.portal.get_domain(portal="proj_1234abcd", domain_id="pdom_1234abcd")

    # Handle response
    print(res)

```

### Parameters

| Parameter                                                                                                                | Type                                                                                                                     | Required                                                                                                                 | Description                                                                                                              | Example                                                                                                                  |
| ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| `portal`                                                                                                                 | *str*                                                                                                                    | :heavy_check_mark:                                                                                                       | Identifies a resource by either its unique ID or its slug.<br/>Accepts a prefixed ID (such as 'proj_' or 'app_') or a slug.<br/> | proj_1234abcd                                                                                                            |
| `domain_id`                                                                                                              | *str*                                                                                                                    | :heavy_check_mark:                                                                                                       | The portal domain ID that `portal.createDomain` returned.                                                                | pdom_1234abcd                                                                                                            |
| `retries`                                                                                                                | [Optional[utils.RetryConfig]](../../models/utils/retryconfig.md)                                                         | :heavy_minus_sign:                                                                                                       | Configuration to override the default retry behavior of the client.                                                      |                                                                                                                          |

### Response

**[models.V2PortalGetDomainResponseBody](../../models/v2portalgetdomainresponsebody.md)**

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

## get_portal

Read one portal, by its id or slug, or by the resource it serves.

Unreleased and subject to change without notice.

Send exactly one of `portal`, `keyspaceId`, or `appId`. Sending more than one
is a **400**.

**Required Permissions**

Your root key must have one of:
- `portal.*.read_portal` (to read any portal in the workspace)
- `portal.<portal_id>.read_portal` (to read a specific portal)

Without the permission this returns **404**, not 403.


### Example Usage

<!-- UsageSnippet language="python" operationID="portal.getPortal" method="post" path="/v2/portal.getPortal" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.portal.get_portal(request={
        "portal": "proj_1234abcd",
        "keyspace_id": "ks_1234abcd",
        "app_id": "app_1234abcd",
    })

    # Handle response
    print(res)

```

### Parameters

| Parameter                                                                                     | Type                                                                                          | Required                                                                                      | Description                                                                                   |
| --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| `request`                                                                                     | [models.V2PortalGetPortalRequestBodyUnion](../../models/v2portalgetportalrequestbodyunion.md) | :heavy_check_mark:                                                                            | The request object to use for the request.                                                    |
| `retries`                                                                                     | [Optional[utils.RetryConfig]](../../models/utils/retryconfig.md)                              | :heavy_minus_sign:                                                                            | Configuration to override the default retry behavior of the client.                           |

### Response

**[models.V2PortalGetPortalResponseBody](../../models/v2portalgetportalresponsebody.md)**

### Errors

| Error Type                          | Status Code                         | Content Type                        |
| ----------------------------------- | ----------------------------------- | ----------------------------------- |
| errors.BadRequestErrorResponse      | 400                                 | application/json                    |
| errors.UnauthorizedErrorResponse    | 401                                 | application/json                    |
| errors.NotFoundErrorResponse        | 404                                 | application/json                    |
| errors.TooManyRequestsErrorResponse | 429                                 | application/problem+json            |
| errors.InternalServerErrorResponse  | 500                                 | application/json                    |
| errors.APIError                     | 4XX, 5XX                            | \*/\*                               |

## get_verifications

Return a verification analytics timeseries for the authenticated portal
session's end user.

Authenticates only with a portal session cookie and always restricts results
to verification events attributed to the session's external identity. Unlike
`analytics.getVerifications`, this endpoint takes a fixed time window (no
query language) and returns outcome-broken-out counts. Bucket granularity is
chosen automatically from the window size.

The response carries one zero-filled series per key the end user has
verifications for, so a client can render both a per-key table and an
account-wide chart from one call by summing them. Pass `keyId` to narrow the
window to a single key.


### Example Usage

<!-- UsageSnippet language="python" operationID="portal.getVerifications" method="post" path="/v2/portal.getVerifications" -->
```python
from unkey.py import Unkey, models


with Unkey() as unkey:

    res = unkey.portal.get_verifications(security=models.PortalGetVerificationsSecurity(
        portal_session="<YOUR_API_KEY_HERE>",
    ), start_time=1704067200000, end_time=1704672000000, key_id="key_1234abcd")

    # Handle response
    print(res)

```

### Parameters

| Parameter                                                                                                                                                                   | Type                                                                                                                                                                        | Required                                                                                                                                                                    | Description                                                                                                                                                                 | Example                                                                                                                                                                     |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `security`                                                                                                                                                                  | [models.PortalGetVerificationsSecurity](../../models/portalgetverificationssecurity.md)                                                                                     | :heavy_check_mark:                                                                                                                                                          | N/A                                                                                                                                                                         |                                                                                                                                                                             |
| `start_time`                                                                                                                                                                | *int*                                                                                                                                                                       | :heavy_check_mark:                                                                                                                                                          | Start of the query window as a unix timestamp in milliseconds (inclusive).<br/>                                                                                             | 1704067200000                                                                                                                                                               |
| `end_time`                                                                                                                                                                  | *int*                                                                                                                                                                       | :heavy_check_mark:                                                                                                                                                          | End of the query window as a unix timestamp in milliseconds (exclusive).<br/>Bucket granularity (minute, hour, or day) is chosen automatically from the<br/>window size.<br/> | 1704672000000                                                                                                                                                               |
| `key_id`                                                                                                                                                                    | *Optional[str]*                                                                                                                                                             | :heavy_minus_sign:                                                                                                                                                          | Optional. Restrict results to a single key. The key must belong to the<br/>authenticated end user; results are always scoped to the session identity<br/>regardless of this value.<br/> | key_1234abcd                                                                                                                                                                |
| `retries`                                                                                                                                                                   | [Optional[utils.RetryConfig]](../../models/utils/retryconfig.md)                                                                                                            | :heavy_minus_sign:                                                                                                                                                          | Configuration to override the default retry behavior of the client.                                                                                                         |                                                                                                                                                                             |

### Response

**[models.V2PortalGetVerificationsResponseBody](../../models/v2portalgetverificationsresponsebody.md)**

### Errors

| Error Type                              | Status Code                             | Content Type                            |
| --------------------------------------- | --------------------------------------- | --------------------------------------- |
| errors.BadRequestErrorResponse          | 400                                     | application/json                        |
| errors.UnauthorizedErrorResponse        | 401                                     | application/json                        |
| errors.ForbiddenErrorResponse           | 403                                     | application/json                        |
| errors.NotFoundErrorResponse            | 404                                     | application/json                        |
| errors.UnprocessableEntityErrorResponse | 422                                     | application/json                        |
| errors.TooManyRequestsErrorResponse     | 429                                     | application/problem+json                |
| errors.InternalServerErrorResponse      | 500                                     | application/json                        |
| errors.APIError                         | 4XX, 5XX                                | \*/\*                                   |

## list_domains

List the custom domains attached to a portal, with their verification status and DNS records.

Requires `unkey:v1:<workspace_id>:projects/<project_id>/portals/<portal_id>/domains/*#read`.
Without the permission this returns **404**, not 403, unless the key can read
the portal itself.


### Example Usage: empty

<!-- UsageSnippet language="python" operationID="portal.listDomains" method="post" path="/v2/portal.listDomains" example="empty" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.portal.list_domains(portal="proj_1234abcd")

    # Handle response
    print(res)

```
### Example Usage: twoDomains

<!-- UsageSnippet language="python" operationID="portal.listDomains" method="post" path="/v2/portal.listDomains" example="twoDomains" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.portal.list_domains(portal="proj_1234abcd")

    # Handle response
    print(res)

```

### Parameters

| Parameter                                                                                                                | Type                                                                                                                     | Required                                                                                                                 | Description                                                                                                              | Example                                                                                                                  |
| ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| `portal`                                                                                                                 | *str*                                                                                                                    | :heavy_check_mark:                                                                                                       | Identifies a resource by either its unique ID or its slug.<br/>Accepts a prefixed ID (such as 'proj_' or 'app_') or a slug.<br/> | proj_1234abcd                                                                                                            |
| `retries`                                                                                                                | [Optional[utils.RetryConfig]](../../models/utils/retryconfig.md)                                                         | :heavy_minus_sign:                                                                                                       | Configuration to override the default retry behavior of the client.                                                      |                                                                                                                          |

### Response

**[models.V2PortalListDomainsResponseBody](../../models/v2portallistdomainsresponsebody.md)**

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

## list_keys

Retrieve a paginated list of API keys owned by the authenticated portal
session's end user.

This is the portal-scoped variant of `apis.listKeys`. It authenticates only
with a portal session cookie and always restricts results to the keys owned
by the session's external identity, within the keyspaces configured on the
portal configuration. Both the identity and the keyspaces come from the
session, so the request body has no `externalId` or `apiId` field.


### Example Usage

<!-- UsageSnippet language="python" operationID="portal.listKeys" method="post" path="/v2/portal.listKeys" -->
```python
from unkey.py import Unkey, models


with Unkey() as unkey:

    res = unkey.portal.list_keys(security=models.PortalListKeysSecurity(
        portal_session="<YOUR_API_KEY_HERE>",
    ), limit=100, cursor="key_1234abcd")

    while res is not None:
        # Handle items

        res = res.next()

```

### Parameters

| Parameter                                                                                                              | Type                                                                                                                   | Required                                                                                                               | Description                                                                                                            | Example                                                                                                                |
| ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `security`                                                                                                             | [models.PortalListKeysSecurity](../../models/portallistkeyssecurity.md)                                                | :heavy_check_mark:                                                                                                     | N/A                                                                                                                    |                                                                                                                        |
| `limit`                                                                                                                | *Optional[int]*                                                                                                        | :heavy_minus_sign:                                                                                                     | Maximum number of keys to return per request.<br/>Balance between response size and number of pagination calls needed.<br/> |                                                                                                                        |
| `cursor`                                                                                                               | *Optional[str]*                                                                                                        | :heavy_minus_sign:                                                                                                     | Pagination cursor from a previous response to fetch the next page.<br/>Use when `hasMore: true` in the previous response.<br/> | key_1234abcd                                                                                                           |
| `retries`                                                                                                              | [Optional[utils.RetryConfig]](../../models/utils/retryconfig.md)                                                       | :heavy_minus_sign:                                                                                                     | Configuration to override the default retry behavior of the client.                                                    |                                                                                                                        |

### Response

**[models.PortalListKeysResponse](../../models/portallistkeysresponse.md)**

### Errors

| Error Type                          | Status Code                         | Content Type                        |
| ----------------------------------- | ----------------------------------- | ----------------------------------- |
| errors.BadRequestErrorResponse      | 400                                 | application/json                    |
| errors.UnauthorizedErrorResponse    | 401                                 | application/json                    |
| errors.ForbiddenErrorResponse       | 403                                 | application/json                    |
| errors.NotFoundErrorResponse        | 404                                 | application/json                    |
| errors.TooManyRequestsErrorResponse | 429                                 | application/problem+json            |
| errors.InternalServerErrorResponse  | 500                                 | application/json                    |
| errors.APIError                     | 4XX, 5XX                            | \*/\*                               |

## list_sessions

List the end users holding a revocable session on a portal, with each
end user's sessions.

Unreleased and subject to change without notice.

A session is revocable until it expires or is revoked. That includes
sessions whose portal URL was created but not opened yet. Pass an end
user's `externalId` to `portal.revokeSession` to end their sessions.

**Required Permissions**

Your root key must have `unkey:v1:<workspace_id>:projects/<project_id>/portals/<portal_id>/sessions/*`
with `#read` or `#write`. Reading the portal itself is not enough.

Without the permission this returns **404**, not 403.


### Example Usage

<!-- UsageSnippet language="python" operationID="portal.listSessions" method="post" path="/v2/portal.listSessions" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.portal.list_sessions(portal="proj_1234abcd", limit=100, cursor="user_123", search="user_")

    while res is not None:
        # Handle items

        res = res.next()

```

### Parameters

| Parameter                                                                                                                        | Type                                                                                                                             | Required                                                                                                                         | Description                                                                                                                      | Example                                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `portal`                                                                                                                         | *str*                                                                                                                            | :heavy_check_mark:                                                                                                               | Identifies a resource by either its unique ID or its slug.<br/>Accepts a prefixed ID (such as 'proj_' or 'app_') or a slug.<br/> | proj_1234abcd                                                                                                                    |
| `limit`                                                                                                                          | *Optional[int]*                                                                                                                  | :heavy_minus_sign:                                                                                                               | Maximum number of end users to return per request.                                                                               |                                                                                                                                  |
| `cursor`                                                                                                                         | *Optional[str]*                                                                                                                  | :heavy_minus_sign:                                                                                                               | Pagination cursor from a previous response to fetch the next page.<br/>Use when `hasMore: true` in the previous response.<br/>   | user_123                                                                                                                         |
| `search`                                                                                                                         | *Optional[str]*                                                                                                                  | :heavy_minus_sign:                                                                                                               | Returns only end users whose `externalId` starts with this string.<br/>Matching is case-sensitive, and `%` and `_` match literally.<br/> | user_                                                                                                                            |
| `retries`                                                                                                                        | [Optional[utils.RetryConfig]](../../models/utils/retryconfig.md)                                                                 | :heavy_minus_sign:                                                                                                               | Configuration to override the default retry behavior of the client.                                                              |                                                                                                                                  |

### Response

**[models.PortalListSessionsResponse](../../models/portallistsessionsresponse.md)**

### Errors

| Error Type                          | Status Code                         | Content Type                        |
| ----------------------------------- | ----------------------------------- | ----------------------------------- |
| errors.BadRequestErrorResponse      | 400                                 | application/json                    |
| errors.UnauthorizedErrorResponse    | 401                                 | application/json                    |
| errors.NotFoundErrorResponse        | 404                                 | application/json                    |
| errors.TooManyRequestsErrorResponse | 429                                 | application/problem+json            |
| errors.InternalServerErrorResponse  | 500                                 | application/json                    |
| errors.APIError                     | 4XX, 5XX                            | \*/\*                               |

## reroll_key

Reroll an API key owned by the authenticated portal session's end user,
issuing a new key while preserving its configuration.

This is the portal-scoped variant of `keys.rerollKey`. It authenticates only
with a portal session cookie and may only reroll keys owned by the session's
external identity; any other key returns 404.


### Example Usage

<!-- UsageSnippet language="python" operationID="portal.rerollKey" method="post" path="/v2/portal.rerollKey" -->
```python
from unkey.py import Unkey, models


with Unkey() as unkey:

    res = unkey.portal.reroll_key(security=models.PortalRerollKeySecurity(
        portal_session="<YOUR_API_KEY_HERE>",
    ), key_id="key_2cGKbMxRyIzhCxo1Idjz8q", expiration=86400000)

    # Handle response
    print(res)

```

### Parameters

| Parameter                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Type                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Required                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Example                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `security`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                | [models.PortalRerollKeySecurity](../../models/portalrerollkeysecurity.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | :heavy_check_mark:                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | N/A                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `key_id`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | *str*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | :heavy_check_mark:                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | The database identifier of the key to reroll.<br/><br/>This is the unique ID returned when creating or listing keys, NOT the actual API key token.<br/>You can find this ID in:<br/>- The response from `keys.createKey`<br/>- Key verification responses<br/>- The Unkey dashboard<br/>- API key listing endpoints<br/>                                                                                                                                                                                                                                                                                                                  | key_2cGKbMxRyIzhCxo1Idjz8q                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `expiration`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | *Nullable[int]*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | :heavy_check_mark:                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Duration in milliseconds until the ORIGINAL key is revoked, starting from now.<br/><br/>This parameter controls the overlap period for key rotation:<br/>- Set to `0` to revoke the original key immediately<br/>- Positive values keep the original key active for the specified duration<br/>- Set to `null` to keep the original key active; it keeps its current expiration, if any<br/>- Allows graceful migration by giving users time to update their credentials<br/><br/>Common overlap periods:<br/>- Immediate revocation: 0<br/>- 1 hour grace period: 3600000<br/>- 24 hours grace period: 86400000<br/>- 7 days grace period: 604800000<br/>- 30 days grace period: 2592000000<br/> | 86400000                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `retries`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | [Optional[utils.RetryConfig]](../../models/utils/retryconfig.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | :heavy_minus_sign:                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Configuration to override the default retry behavior of the client.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |

### Response

**[models.V2KeysRerollKeyResponseBody](../../models/v2keysrerollkeyresponsebody.md)**

### Errors

| Error Type                          | Status Code                         | Content Type                        |
| ----------------------------------- | ----------------------------------- | ----------------------------------- |
| errors.BadRequestErrorResponse      | 400                                 | application/json                    |
| errors.UnauthorizedErrorResponse    | 401                                 | application/json                    |
| errors.ForbiddenErrorResponse       | 403                                 | application/json                    |
| errors.NotFoundErrorResponse        | 404                                 | application/json                    |
| errors.TooManyRequestsErrorResponse | 429                                 | application/problem+json            |
| errors.InternalServerErrorResponse  | 500                                 | application/json                    |
| errors.APIError                     | 4XX, 5XX                            | \*/\*                               |

## revoke_session

Revoke every live session an end user holds on a portal.

Unreleased and subject to change without notice.

Sessions that were created but not yet opened are revoked too, so their
portal URLs stop working. Revocation is not instantaneous: session lookups
are cached briefly, so a request already in flight may still succeed.

Revoking ends existing sessions only. To keep the end user out, also stop
calling `portal.createSession` for them.

Calling this again for the same end user is safe and revokes nothing.

**Required Permissions**

Your root key must have
`unkey:v1:<workspace_id>:projects/<project_id>/portals/<portal_id>/sessions/*#write`
or a broader grant that includes it. Dashboard roles can grant this permission.
Unlike `portal.createSession`, a dashboard session with this permission can
also call this endpoint.

A root key that cannot read the portal's sessions gets **404**. One that can
read them but lacks the permission gets **403**.


### Example Usage

<!-- UsageSnippet language="python" operationID="portal.revokeSession" method="post" path="/v2/portal.revokeSession" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.portal.revoke_session(portal="proj_1234abcd", external_id="user_123")

    # Handle response
    print(res)

```

### Parameters

| Parameter                                                                                                                                        | Type                                                                                                                                             | Required                                                                                                                                         | Description                                                                                                                                      | Example                                                                                                                                          |
| ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `portal`                                                                                                                                         | *str*                                                                                                                                            | :heavy_check_mark:                                                                                                                               | Identifies a resource by either its unique ID or its slug.<br/>Accepts a prefixed ID (such as 'proj_' or 'app_') or a slug.<br/>                 | proj_1234abcd                                                                                                                                    |
| `external_id`                                                                                                                                    | *str*                                                                                                                                            | :heavy_check_mark:                                                                                                                               | The end user's identifier in your system, as passed to<br/>`portal.createSession`. Every live session this end user holds on the<br/>portal is revoked.<br/> | user_123                                                                                                                                         |
| `retries`                                                                                                                                        | [Optional[utils.RetryConfig]](../../models/utils/retryconfig.md)                                                                                 | :heavy_minus_sign:                                                                                                                               | Configuration to override the default retry behavior of the client.                                                                              |                                                                                                                                                  |

### Response

**[models.V2PortalRevokeSessionResponseBody](../../models/v2portalrevokesessionresponsebody.md)**

### Errors

| Error Type                          | Status Code                         | Content Type                        |
| ----------------------------------- | ----------------------------------- | ----------------------------------- |
| errors.BadRequestErrorResponse      | 400                                 | application/json                    |
| errors.UnauthorizedErrorResponse    | 401                                 | application/json                    |
| errors.ForbiddenErrorResponse       | 403                                 | application/json                    |
| errors.NotFoundErrorResponse        | 404                                 | application/json                    |
| errors.TooManyRequestsErrorResponse | 429                                 | application/problem+json            |
| errors.InternalServerErrorResponse  | 500                                 | application/json                    |
| errors.APIError                     | 4XX, 5XX                            | \*/\*                               |

## update_portal

Change a portal's slug, display name, the resource it serves, its enabled
state, or its branding.

Unreleased and subject to change without notice.

Only the fields you send change. Omitting a field leaves it as it is, and for
branding, sending null clears it. Send at most one of `keyspaceId` or `appId`.

Two changes affect your end users immediately:
- Re-pointing at a different resource revokes the portal's live sessions,
  because a session carries the scope it was minted with.
- Disabling stops new sessions and revokes the live ones. Re-enabling does
  not restore them.

**Required Permissions**

Your root key must have `write` permission on
`unkey:v1:<workspace_id>:projects/<project_id>/portals/<portal_id>`.
A broader grant, such as `unkey:v1:<workspace_id>:**#write`, also permits updates.

To change the mapped resource, your root key must also have `read` permission
on the target:
- `unkey:v1:<workspace_id>:projects/<project_id>/keyspaces/<keyspace_id>#read`
  for a keyspace.
- `unkey:v1:<workspace_id>:projects/<project_id>/apps/<app_id>#read` for an app.

A root key that cannot read the portal gets **404**. One that can read it
but lacks the permission gets **403**.


### Example Usage

<!-- UsageSnippet language="python" operationID="portal.updatePortal" method="post" path="/v2/portal.updatePortal" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.portal.update_portal(portal="proj_1234abcd", slug="acme-portal", display_name="Acme", keyspace_id="ks_1234abcd", app_id="app_1234abcd", enabled=False, logo_url="https://cdn.example.com/logo.svg", primary_color="#6366f1")

    # Handle response
    print(res)

```

### Parameters

| Parameter                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Type                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | Required                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Example                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `portal`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | *str*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | :heavy_check_mark:                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Identifies a resource by either its unique ID or its slug.<br/>Accepts a prefixed ID (such as 'proj_' or 'app_') or a slug.<br/>                                                                                                                                                                                                                                                                                                                                                                                                                                                 | proj_1234abcd                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `slug`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           | *Optional[str]*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | New handle for this portal. Omit to leave unchanged.<br/>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | acme-portal                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `display_name`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | *Optional[str]*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | New human-readable name shown to your end users. Omit to leave unchanged.<br/>                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Acme                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `keyspace_id`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | *Optional[str]*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Re-point the portal at a different keyspace. Omit to leave the resource it<br/>serves alone.<br/><br/>Re-pointing revokes the portal's live sessions, because a session carries<br/>the keyspace scope it was minted with and would otherwise keep reaching the<br/>resource the portal no longer serves.<br/><br/>The new keyspace must belong to the same project as the portal's current<br/>resource. A portal cannot move between projects, because its permissions<br/>are addressed under the project it belongs to. Re-pointing across projects<br/>returns 412; create a portal in the target project instead.<br/> | ks_1234abcd                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `app_id`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | *Optional[str]*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | :heavy_minus_sign:                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Re-point the portal at a different app. Omit to leave the resource it<br/>serves alone.<br/><br/>Re-pointing revokes the portal's live sessions, for the same reason as<br/>`keyspaceId`.<br/><br/>The same project restriction applies, and it is easy to hit when switching<br/>between an app and a keyspace: keyspaces are created in the workspace's<br/>default project, while an app belongs to the project you created it in.<br/>                                                                                                                                       | app_1234abcd                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `enabled`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | *Optional[bool]*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Whether new sessions can be minted. Omit to leave unchanged.<br/><br/>Disabling also revokes the portal's live sessions. Re-enabling does not<br/>restore them.<br/>                                                                                                                                                                                                                                                                                                                                                                                                             | false                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| `logo_url`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | *OptionalNullable[str]*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | :heavy_minus_sign:                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Absolute `https://` URL of the portal logo. Omit to leave unchanged, or set<br/>null to remove the logo.<br/>                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | https://cdn.example.com/logo.svg                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `primary_color`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | *OptionalNullable[str]*                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | :heavy_minus_sign:                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Six-digit hex colour for primary actions. Omit to leave unchanged, or set<br/>null to fall back to default styling.<br/>                                                                                                                                                                                                                                                                                                                                                                                                                                                         | #6366f1                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `retries`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | [Optional[utils.RetryConfig]](../../models/utils/retryconfig.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | :heavy_minus_sign:                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               | Configuration to override the default retry behavior of the client.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |

### Response

**[models.V2PortalUpdatePortalResponseBody](../../models/v2portalupdateportalresponsebody.md)**

### Errors

| Error Type                          | Status Code                         | Content Type                        |
| ----------------------------------- | ----------------------------------- | ----------------------------------- |
| errors.BadRequestErrorResponse      | 400                                 | application/json                    |
| errors.UnauthorizedErrorResponse    | 401                                 | application/json                    |
| errors.ForbiddenErrorResponse       | 403                                 | application/json                    |
| errors.NotFoundErrorResponse        | 404                                 | application/json                    |
| errors.ConflictErrorResponse        | 409                                 | application/json                    |
| errors.TooManyRequestsErrorResponse | 429                                 | application/problem+json            |
| errors.InternalServerErrorResponse  | 500                                 | application/json                    |
| errors.APIError                     | 4XX, 5XX                            | \*/\*                               |

## verify_domain

Restart verification for a portal domain.

Call this after you correct the DNS records of a domain that shows `failed`, or to give a
`pending` domain a new 24-hour verification period. The endpoint returns when Unkey accepts
the retry. Poll `portal.getDomain` for the result.

A domain that is already `verified` returns a 202 and starts nothing.

Requires `unkey:v1:<workspace_id>:projects/<project_id>/portals/<portal_id>/domains/<domain_id>#write`.
Use `portals/<portal_id>/domains/*#write` to manage every domain on the portal.
Without the permission this returns **404**, not 403, unless the key can read
the portal or the domain.


### Example Usage

<!-- UsageSnippet language="python" operationID="portal.verifyDomain" method="post" path="/v2/portal.verifyDomain" example="accepted" -->
```python
from unkey.py import Unkey


with Unkey(
    root_key="<YOUR_BEARER_TOKEN_HERE>",
) as unkey:

    res = unkey.portal.verify_domain(portal="proj_1234abcd", domain_id="pdom_1234abcd")

    # Handle response
    print(res)

```

### Parameters

| Parameter                                                                                                                | Type                                                                                                                     | Required                                                                                                                 | Description                                                                                                              | Example                                                                                                                  |
| ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| `portal`                                                                                                                 | *str*                                                                                                                    | :heavy_check_mark:                                                                                                       | Identifies a resource by either its unique ID or its slug.<br/>Accepts a prefixed ID (such as 'proj_' or 'app_') or a slug.<br/> | proj_1234abcd                                                                                                            |
| `domain_id`                                                                                                              | *str*                                                                                                                    | :heavy_check_mark:                                                                                                       | The portal domain ID that `portal.createDomain` returned.                                                                | pdom_1234abcd                                                                                                            |
| `retries`                                                                                                                | [Optional[utils.RetryConfig]](../../models/utils/retryconfig.md)                                                         | :heavy_minus_sign:                                                                                                       | Configuration to override the default retry behavior of the client.                                                      |                                                                                                                          |

### Response

**[models.V2PortalVerifyDomainResponseBody](../../models/v2portalverifydomainresponsebody.md)**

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