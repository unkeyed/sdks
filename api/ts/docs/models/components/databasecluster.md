# DatabaseCluster

The number of nodes.
- `single`: one node, without replicas. Only a `postgresql` database can be a single node.
- `ha`: a primary and 2 replicas.


## Example Usage

```typescript
import { DatabaseCluster } from "@unkey/api/models/components";

let value: DatabaseCluster = "ha";
```

## Values

```typescript
"single" | "ha"
```