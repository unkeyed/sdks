# EnvironmentIngressMode

Who can reach the app's deployments. `public` gives each deployment generated domains and allows custom domains. `private` gives no public domains. A change applies to the next deployment.


## Example Usage

```typescript
import { EnvironmentIngressMode } from "@unkey/api/models/components";

let value: EnvironmentIngressMode = "public";

// Open enum: unrecognized values are captured as Unrecognized<string>
```

## Values

```typescript
"public" | "private" | Unrecognized<string>
```