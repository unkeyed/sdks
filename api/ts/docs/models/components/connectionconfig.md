# ConnectionConfig

The config of a connection. It has one member, named after the type of the resource.

## Example Usage

```typescript
import { ConnectionConfig } from "@unkey/api/models/components";

let value: ConnectionConfig = {
  planetscaleDatabase: {
    branch: "b4n8w2yc6rtv",
    envVars: {
      url: "PAYMENTS_URL",
      unpooledUrl: "PAYMENTS_UNPOOLED_URL",
      replicaUrl: "PAYMENTS_REPLICA_URL",
    },
  },
};
```

## Fields

| Field                                                                                                            | Type                                                                                                             | Required                                                                                                         | Description                                                                                                      |
| ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `planetscaleDatabase`                                                                                            | [components.PlanetscaleDatabaseConnectionConfig](../../models/components/planetscaledatabaseconnectionconfig.md) | :heavy_minus_sign:                                                                                               | How an environment connects to a PlanetScale database.                                                           |