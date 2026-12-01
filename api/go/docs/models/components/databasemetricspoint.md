# DatabaseMetricsPoint

One value of a metric.


## Fields

| Field                                            | Type                                             | Required                                         | Description                                      | Example                                          |
| ------------------------------------------------ | ------------------------------------------------ | ------------------------------------------------ | ------------------------------------------------ | ------------------------------------------------ |
| `Time`                                           | `int64`                                          | :heavy_check_mark:                               | The start of the interval, in Unix milliseconds. | 1763640000000                                    |
| `Value`                                          | `float64`                                        | :heavy_check_mark:                               | The value of the metric in the interval.         | 41.2                                             |