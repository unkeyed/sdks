# Connection

A connection of an environment to a resource.

## Example Usage

```typescript
import { Connection } from "@unkey/api/models/components";

let value: Connection = {
  id: "conn_1234abcd",
  resourceType: "planetscale_database",
  resourceId: "psdb_1234abcd",
  appId: "app_1234abcd",
  environmentId: "env_1234abcd",
  createdAt: 1762189200000,
  config: {
    planetscaleDatabase: {
      branch: "b4n8w2yc6rtv",
      envVars: {
        url: "PAYMENTS_URL",
        unpooledUrl: "PAYMENTS_UNPOOLED_URL",
        replicaUrl: "PAYMENTS_REPLICA_URL",
      },
    },
    app: {
      envVars: {
        host: "PAYMENTS_HOST",
      },
      target: {
        type: "automatic",
        environmentId: "env_1234abcd",
      },
    },
  },
};
```

## Fields

| Field                                                                                                                                | Type                                                                                                                                 | Required                                                                                                                             | Description                                                                                                                          | Example                                                                                                                              |
| ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `id`                                                                                                                                 | *string*                                                                                                                             | :heavy_check_mark:                                                                                                                   | The id of the connection.                                                                                                            | conn_1234abcd                                                                                                                        |
| `resourceType`                                                                                                                       | [components.ConnectionResourceType](../../models/components/connectionresourcetype.md)                                               | :heavy_check_mark:                                                                                                                   | The type of the resource that an environment connects to. `app` is another app in the same project, reached over private networking. | planetscale_database                                                                                                                 |
| `resourceId`                                                                                                                         | *string*                                                                                                                             | :heavy_check_mark:                                                                                                                   | The id of the resource that the environment is connected to.                                                                         | psdb_1234abcd                                                                                                                        |
| `appId`                                                                                                                              | *string*                                                                                                                             | :heavy_check_mark:                                                                                                                   | The id of the app of the environment.                                                                                                | app_1234abcd                                                                                                                         |
| `environmentId`                                                                                                                      | *string*                                                                                                                             | :heavy_check_mark:                                                                                                                   | The id of the environment that is connected.                                                                                         | env_1234abcd                                                                                                                         |
| `createdAt`                                                                                                                          | *number*                                                                                                                             | :heavy_check_mark:                                                                                                                   | Unix timestamp in milliseconds when the connection was created.                                                                      | 1762189200000                                                                                                                        |
| `config`                                                                                                                             | *components.ConnectionConfigUnion*                                                                                                   | :heavy_check_mark:                                                                                                                   | The config of a connection. It has exactly one member, named after the type of the resource.                                         |                                                                                                                                      |