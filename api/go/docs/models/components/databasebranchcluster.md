# DatabaseBranchCluster

The cluster the branch runs on.


## Fields

| Field                                                                                  | Type                                                                                   | Required                                                                               | Description                                                                            | Example                                                                                |
| -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `Size`                                                                                 | `string`                                                                               | :heavy_check_mark:                                                                     | A PlanetScale cluster size, from `integrations.planetscale.listClusterSizes`.          | PS_10_AWS_ARM                                                                          |
| `Replicas`                                                                             | [components.DatabaseBranchReplicas](../../models/components/databasebranchreplicas.md) | :heavy_check_mark:                                                                     | The replicas of the branch.                                                            |                                                                                        |