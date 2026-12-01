# DatabaseCluster

The number of nodes.
- `single`: one node, without replicas. Only a `postgresql` database can be a single node.
- `ha`: a primary and 2 replicas.


## Example Usage

```go
import (
	"github.com/unkeyed/sdks/api/go/v4/models/components"
)

value := components.DatabaseClusterSingle
```


## Values

| Name                    | Value                   |
| ----------------------- | ----------------------- |
| `DatabaseClusterSingle` | single                  |
| `DatabaseClusterHa`     | ha                      |