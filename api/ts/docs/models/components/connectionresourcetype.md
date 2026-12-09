# ConnectionResourceType

The type of the resource that an environment connects to. `app` is another app in the same project, reached over private networking.

## Example Usage

```typescript
import { ConnectionResourceType } from "@unkey/api/models/components";

let value: ConnectionResourceType = "planetscale_database";
```

## Values

```typescript
"planetscale_database" | "app"
```