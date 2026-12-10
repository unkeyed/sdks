# ConnectionConfig1


## Fields

| Field                                                                                          | Type                                                                                           | Required                                                                                       | Description                                                                                    |
| ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `planetscale_database`                                                                         | [models.PlanetscaleDatabaseConnectionConfig](../models/planetscaledatabaseconnectionconfig.md) | :heavy_check_mark:                                                                             | How an environment connects to a PlanetScale database.                                         |
| `app`                                                                                          | [Optional[models.AppConnectionConfig]](../models/appconnectionconfig.md)                       | :heavy_minus_sign:                                                                             | How an environment connects to another app of the project over private networking.             |