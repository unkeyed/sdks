# V2DatabasesCreateDatabaseStorage

The storage that PlanetScale scales the database between, in MiB.
Omit this field to let PlanetScale pick the storage.



## Fields

| Field                                                                              | Type                                                                               | Required                                                                           | Description                                                                        | Example                                                                            |
| ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `MibMin`                                                                           | `int64`                                                                            | :heavy_check_mark:                                                                 | The smallest storage of the database, in MiB.                                      | 10240                                                                              |
| `MibMax`                                                                           | `int64`                                                                            | :heavy_check_mark:                                                                 | The largest storage of the database, in MiB. It must not be smaller than `mibMin`. | 102400                                                                             |