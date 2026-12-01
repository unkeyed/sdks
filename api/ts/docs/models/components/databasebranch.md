# DatabaseBranch

A branch of a PlanetScale database, as PlanetScale reports it at the time of the request.

## Example Usage

```typescript
import { DatabaseBranch } from "@unkey/api/models/components";

let value: DatabaseBranch = {
  id: "b4n8w2yc6rtv",
  name: "main",
  production: true,
  ready: true,
  cluster: {
    size: "PS_10_AWS_ARM",
    replicas: {
      enabled: true,
      readOnly: false,
    },
  },
  safeMigrations: true,
};
```

## Fields

| Field                                                                                                                                     | Type                                                                                                                                      | Required                                                                                                                                  | Description                                                                                                                               | Example                                                                                                                                   |
| ----------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `id`                                                                                                                                      | *string*                                                                                                                                  | :heavy_check_mark:                                                                                                                        | The id of the branch in PlanetScale.                                                                                                      | b4n8w2yc6rtv                                                                                                                              |
| `name`                                                                                                                                    | *string*                                                                                                                                  | :heavy_check_mark:                                                                                                                        | The name of the branch in PlanetScale.                                                                                                    | main                                                                                                                                      |
| `production`                                                                                                                              | *boolean*                                                                                                                                 | :heavy_check_mark:                                                                                                                        | Whether this is a production branch.                                                                                                      | true                                                                                                                                      |
| `ready`                                                                                                                                   | *boolean*                                                                                                                                 | :heavy_check_mark:                                                                                                                        | Whether the branch can take connections. `false` means PlanetScale is still creating it. List the branches again to see when it is ready. | true                                                                                                                                      |
| `cluster`                                                                                                                                 | [components.DatabaseBranchCluster](../../models/components/databasebranchcluster.md)                                                      | :heavy_check_mark:                                                                                                                        | The cluster the branch runs on.                                                                                                           |                                                                                                                                           |
| `safeMigrations`                                                                                                                          | *boolean*                                                                                                                                 | :heavy_minus_sign:                                                                                                                        | Whether safe migrations are on for the branch. Omitted when PlanetScale does not report it for this branch.                               | true                                                                                                                                      |