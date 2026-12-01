# DatabaseStatus

The state of the database in PlanetScale at the time of the request.
- `ready`: the database can take connections.
- `sleeping`: wake the database in PlanetScale.
- `initializing`: the database becomes `ready` on its own.
- `unknown`: PlanetScale reported a state Unkey doesn't recognize.
- `deleted`: the database no longer exists in PlanetScale.
- `unreachable`: PlanetScale couldn't answer for the database. `error` says why.


## Example Usage

```go
import (
	"github.com/unkeyed/sdks/api/go/v4/models/components"
)

value := components.DatabaseStatusReady
```


## Values

| Name                         | Value                        |
| ---------------------------- | ---------------------------- |
| `DatabaseStatusReady`        | ready                        |
| `DatabaseStatusSleeping`     | sleeping                     |
| `DatabaseStatusInitializing` | initializing                 |
| `DatabaseStatusUnknown`      | unknown                      |
| `DatabaseStatusDeleted`      | deleted                      |
| `DatabaseStatusUnreachable`  | unreachable                  |