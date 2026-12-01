# DatabaseBranchCluster

The cluster the branch runs on.

## Example Usage

```typescript
import { DatabaseBranchCluster } from "@unkey/api/models/components";

let value: DatabaseBranchCluster = {
  size: "PS_10_AWS_ARM",
  replicas: {
    enabled: true,
    readOnly: false,
  },
};
```

## Fields

| Field                                                                                  | Type                                                                                   | Required                                                                               | Description                                                                            | Example                                                                                |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `size`                                                                                 | *string*                                                                               | :heavy_check_mark:                                                                     | A PlanetScale cluster size, from `integrations.planetscale.listClusterSizes`.          | PS_10_AWS_ARM                                                                          |
| `replicas`                                                                             | [components.DatabaseBranchReplicas](../../models/components/databasebranchreplicas.md) | :heavy_check_mark:                                                                     | The replicas of the branch.                                                            |                                                                                        |