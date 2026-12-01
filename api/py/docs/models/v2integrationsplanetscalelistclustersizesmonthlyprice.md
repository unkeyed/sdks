# V2IntegrationsPlanetscaleListClusterSizesMonthlyPrice

PlanetScale's monthly list price of the size in USD, by cluster type, at the time of the request. It is not a quote, and PlanetScale can change it.
A missing key means PlanetScale publishes no price for that cluster type. For `neki`, each price includes the router.



## Fields

| Field                                                                         | Type                                                                          | Required                                                                      | Description                                                                   | Example                                                                       |
| ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `single`                                                                      | *Optional[float]*                                                             | :heavy_minus_sign:                                                            | The price of one node, for `cluster.type` `single`. Only `postgresql` has it. | 10                                                                            |
| `ha`                                                                          | *Optional[float]*                                                             | :heavy_minus_sign:                                                            | The price of a primary and 2 replicas, for `cluster.type` `ha`.               | 30                                                                            |