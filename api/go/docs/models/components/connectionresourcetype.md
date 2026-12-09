# ConnectionResourceType

The type of the resource that an environment connects to. `app` is another app in the same project, reached over private networking.

## Example Usage

```go
import (
	"github.com/unkeyed/sdks/api/go/v4/models/components"
)

value := components.ConnectionResourceTypePlanetscaleDatabase
```


## Values

| Name                                        | Value                                       |
| ------------------------------------------- | ------------------------------------------- |
| `ConnectionResourceTypePlanetscaleDatabase` | planetscale_database                        |
| `ConnectionResourceTypeApp`                 | app                                         |