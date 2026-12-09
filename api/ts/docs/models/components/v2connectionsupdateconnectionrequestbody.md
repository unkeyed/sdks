# V2ConnectionsUpdateConnectionRequestBody

## Example Usage

```typescript
import { V2ConnectionsUpdateConnectionRequestBody } from "@unkey/api/models/components";

let value: V2ConnectionsUpdateConnectionRequestBody = {
  connectionId: "conn_1234abcd",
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

| Field                                                                                           | Type                                                                                            | Required                                                                                        | Description                                                                                     | Example                                                                                         |
| ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `connectionId`                                                                                  | *string*                                                                                        | :heavy_check_mark:                                                                              | The id of the connection, from `connections.listConnections` or `connections.createConnection`. | conn_1234abcd                                                                                   |
| `config`                                                                                        | *components.ConnectionConfigUnion*                                                              | :heavy_check_mark:                                                                              | The config of a connection. It has exactly one member, named after the type of the resource.    |                                                                                                 |