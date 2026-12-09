# EnvironmentIngressMode

Who can reach the app's deployments. `public` gives each deployment generated domains and allows custom domains. `private` gives no public domains. A change applies to the next deployment.


## Example Usage

```go
import (
	"github.com/unkeyed/sdks/api/go/v4/models/components"
)

value := components.EnvironmentIngressModePublic

// Open enum: custom values can be created with a direct type cast
custom := components.EnvironmentIngressMode("custom_value")
```


## Values

| Name                            | Value                           |
| ------------------------------- | ------------------------------- |
| `EnvironmentIngressModePublic`  | public                          |
| `EnvironmentIngressModePrivate` | private                         |