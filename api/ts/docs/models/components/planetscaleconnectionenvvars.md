# PlanetscaleConnectionEnvVars

The names of the environment variables that each deployment of the environment gets. Each one has a connection URL. Leave out an optional member and deployments do not get that URL.


## Example Usage

```typescript
import { PlanetscaleConnectionEnvVars } from "@unkey/api/models/components";

let value: PlanetscaleConnectionEnvVars = {
  url: "PAYMENTS_URL",
  unpooledUrl: "PAYMENTS_UNPOOLED_URL",
  replicaUrl: "PAYMENTS_REPLICA_URL",
};
```

## Fields

| Field                                                                                            | Type                                                                                             | Required                                                                                         | Description                                                                                      | Example                                                                                          |
| ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------ |
| `url`                                                                                            | *string*                                                                                         | :heavy_check_mark:                                                                               | The variable with the read-write URL. On Postgres it goes through PgBouncer.                     | PAYMENTS_URL                                                                                     |
| `unpooledUrl`                                                                                    | *string*                                                                                         | :heavy_minus_sign:                                                                               | The variable with the read-write URL that skips PgBouncer. Only Postgres databases have it.      | PAYMENTS_UNPOOLED_URL                                                                            |
| `replicaUrl`                                                                                     | *string*                                                                                         | :heavy_minus_sign:                                                                               | The variable with the read-only URL that reads from the replicas. The branch must have replicas. | PAYMENTS_REPLICA_URL                                                                             |