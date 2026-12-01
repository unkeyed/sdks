# DatabaseError

Why PlanetScale couldn't answer for the database. Only there when `status` is `unreachable`.

## Example Usage

```typescript
import { DatabaseError } from "@unkey/api/models/components";

let value: DatabaseError = {
  type: "https://unkey.com/docs/errors/planetscale/client/reconnect_required",
  detail:
    "PlanetScale refused the connection of this workspace. Connect PlanetScale again in the workspace settings.",
};
```

## Fields

| Field                                                                                                      | Type                                                                                                       | Required                                                                                                   | Description                                                                                                | Example                                                                                                    |
| ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| `type`                                                                                                     | *string*                                                                                                   | :heavy_check_mark:                                                                                         | The URL of the error's documentation, as in an error response.                                             | https://unkey.com/docs/errors/planetscale/client/reconnect_required                                        |
| `detail`                                                                                                   | *string*                                                                                                   | :heavy_check_mark:                                                                                         | What went wrong and what to do about it.                                                                   | PlanetScale refused the connection of this workspace. Connect PlanetScale again in the workspace settings. |