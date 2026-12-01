# DatabaseBranchReplicas

The replicas of the branch.


## Fields

| Field                                                        | Type                                                         | Required                                                     | Description                                                  | Example                                                      |
| ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| `Enabled`                                                    | `bool`                                                       | :heavy_check_mark:                                           | Whether the branch has high availability replicas.           | true                                                         |
| `ReadOnly`                                                   | `bool`                                                       | :heavy_check_mark:                                           | Whether the branch has extra replicas that serve only reads. | false                                                        |