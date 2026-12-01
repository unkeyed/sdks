# PlanetscaleDatabaseConnectionConfig

How an environment connects to a PlanetScale database.

## Example Usage

```typescript
import { PlanetscaleDatabaseConnectionConfig } from "@unkey/api/models/components";

let value: PlanetscaleDatabaseConnectionConfig = {
  branch: "b4n8w2yc6rtv",
  envVars: {
    url: "PAYMENTS_URL",
    unpooledUrl: "PAYMENTS_UNPOOLED_URL",
    replicaUrl: "PAYMENTS_REPLICA_URL",
  },
};
```

## Fields

| Field                                                                                                                                                                                                                | Type                                                                                                                                                                                                                 | Required                                                                                                                                                                                                             | Description                                                                                                                                                                                                          | Example                                                                                                                                                                                                              |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `branch`                                                                                                                                                                                                             | *string*                                                                                                                                                                                                             | :heavy_check_mark:                                                                                                                                                                                                   | The branch in PlanetScale that the environment connects to. A request takes its id or its name, such as `main`. A response has its id, so a renamed branch keeps its connection. `databases.listBranches` has both.<br/> | b4n8w2yc6rtv                                                                                                                                                                                                         |
| `envVars`                                                                                                                                                                                                            | [components.PlanetscaleConnectionEnvVars](../../models/components/planetscaleconnectionenvvars.md)                                                                                                                   | :heavy_check_mark:                                                                                                                                                                                                   | The names of the environment variables that each deployment of the environment gets. Each one has a connection URL. Leave out an optional member and deployments do not get that URL.<br/>                           |                                                                                                                                                                                                                      |