# V2IntegrationsPlanetscaleListOrganizationsRequestBody

## Example Usage

```typescript
import { V2IntegrationsPlanetscaleListOrganizationsRequestBody } from "@unkey/api/models/components";

let value: V2IntegrationsPlanetscaleListOrganizationsRequestBody = {
  cursor: "2",
};
```

## Fields

| Field                                                                                                                                                   | Type                                                                                                                                                    | Required                                                                                                                                                | Description                                                                                                                                             | Example                                                                                                                                                 |
| ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `limit`                                                                                                                                                 | *number*                                                                                                                                                | :heavy_minus_sign:                                                                                                                                      | Maximum number of organizations to return per request.                                                                                                  |                                                                                                                                                         |
| `cursor`                                                                                                                                                | *string*                                                                                                                                                | :heavy_minus_sign:                                                                                                                                      | Pagination cursor from a previous response to fetch the next page.<br/>Use when `hasMore: true` in the previous response, and send the same<br/>`limit` again.<br/> | 2                                                                                                                                                       |