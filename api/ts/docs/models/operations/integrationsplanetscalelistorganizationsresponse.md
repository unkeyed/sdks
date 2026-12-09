# IntegrationsPlanetscaleListOrganizationsResponse

## Example Usage

```typescript
import { IntegrationsPlanetscaleListOrganizationsResponse } from "@unkey/api/models/operations";

let value: IntegrationsPlanetscaleListOrganizationsResponse = {
  result: {
    meta: {
      requestId: "req_123",
    },
    data: [
      {
        id: "k8m3x1zp7qwe",
        name: "acme",
      },
    ],
    pagination: {
      cursor: "eyJrZXkiOiJrZXlfMTIzNCIsInRzIjoxNjk5Mzc4ODAwfQ==",
      hasMore: true,
    },
  },
};
```

## Fields

| Field                                                                                                                                                  | Type                                                                                                                                                   | Required                                                                                                                                               | Description                                                                                                                                            |
| ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `result`                                                                                                                                               | [components.V2IntegrationsPlanetscaleListOrganizationsResponseBody](../../models/components/v2integrationsplanetscalelistorganizationsresponsebody.md) | :heavy_check_mark:                                                                                                                                     | N/A                                                                                                                                                    |