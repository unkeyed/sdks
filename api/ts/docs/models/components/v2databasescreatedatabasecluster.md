# V2DatabasesCreateDatabaseCluster

The cluster the new database runs on.

## Example Usage

```typescript
import { V2DatabasesCreateDatabaseCluster } from "@unkey/api/models/components";

let value: V2DatabasesCreateDatabaseCluster = {
  type: "ha",
  size: "PS_10_AWS_ARM",
};
```

## Fields

| Field                                                                                                                                              | Type                                                                                                                                               | Required                                                                                                                                           | Description                                                                                                                                        | Example                                                                                                                                            |
| -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `type`                                                                                                                                             | [components.DatabaseCluster](../../models/components/databasecluster.md)                                                                           | :heavy_check_mark:                                                                                                                                 | The number of nodes.<br/>- `single`: one node, without replicas. Only a `postgresql` database can be a single node.<br/>- `ha`: a primary and 2 replicas.<br/> | ha                                                                                                                                                 |
| `size`                                                                                                                                             | *string*                                                                                                                                           | :heavy_check_mark:                                                                                                                                 | A PlanetScale cluster size, from `integrations.planetscale.listClusterSizes`.                                                                      | PS_10_AWS_ARM                                                                                                                                      |