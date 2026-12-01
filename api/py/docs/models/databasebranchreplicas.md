# DatabaseBranchReplicas

The replicas of the branch.


## Fields

| Field                                                        | Type                                                         | Required                                                     | Description                                                  | Example                                                      |
| ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ | ------------------------------------------------------------ |
| `enabled`                                                    | *bool*                                                       | :heavy_check_mark:                                           | Whether the branch has high availability replicas.           | true                                                         |
| `read_only`                                                  | *bool*                                                       | :heavy_check_mark:                                           | Whether the branch has extra replicas that serve only reads. | false                                                        |