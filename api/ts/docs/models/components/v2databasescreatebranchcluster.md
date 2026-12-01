# V2DatabasesCreateBranchCluster

The cluster the new branch runs on.

## Example Usage

```typescript
import { V2DatabasesCreateBranchCluster } from "@unkey/api/models/components";

let value: V2DatabasesCreateBranchCluster = {
  size: "PS_10_AWS_ARM",
};
```

## Fields

| Field                                                                         | Type                                                                          | Required                                                                      | Description                                                                   | Example                                                                       |
| ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `size`                                                                        | *string*                                                                      | :heavy_check_mark:                                                            | A PlanetScale cluster size, from `integrations.planetscale.listClusterSizes`. | PS_10_AWS_ARM                                                                 |