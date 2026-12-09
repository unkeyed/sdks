# ConnectionConfig1

## Example Usage

```typescript
import { ConnectionConfig1 } from "@unkey/api/models/components";

let value: ConnectionConfig1 = {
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
};
```

## Fields

| Field                                                                                                            | Type                                                                                                             | Required                                                                                                         | Description                                                                                                      |
| ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `planetscaleDatabase`                                                                                            | [components.PlanetscaleDatabaseConnectionConfig](../../models/components/planetscaledatabaseconnectionconfig.md) | :heavy_check_mark:                                                                                               | How an environment connects to a PlanetScale database.                                                           |
| `app`                                                                                                            | [components.AppConnectionConfig](../../models/components/appconnectionconfig.md)                                 | :heavy_minus_sign:                                                                                               | How an environment connects to another app of the project over private networking.                               |