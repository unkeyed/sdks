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
  },
};
```

## Fields

| Field                                                                                           | Type                                                                                            | Required                                                                                        | Description                                                                                     | Example                                                                                         |
| ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `connectionId`                                                                                  | *string*                                                                                        | :heavy_check_mark:                                                                              | The id of the connection, from `connections.listConnections` or `connections.createConnection`. | conn_1234abcd                                                                                   |
| `config`                                                                                        | [components.ConnectionConfig](../../models/components/connectionconfig.md)                      | :heavy_check_mark:                                                                              | The config of a connection. It has one member, named after the type of the resource.            |                                                                                                 |