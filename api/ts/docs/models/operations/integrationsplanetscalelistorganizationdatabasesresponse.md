# IntegrationsPlanetscaleListOrganizationDatabasesResponse

## Example Usage

```typescript
import { IntegrationsPlanetscaleListOrganizationDatabasesResponse } from "@unkey/api/models/operations";

let value: IntegrationsPlanetscaleListOrganizationDatabasesResponse = {
  result: {
    meta: {
      requestId: "req_123",
    },
    data: [
      {
        id: "x7k2p9qhd1mz",
        name: "payments",
        engine: "postgresql",
        status: "ready",
        region: {
          slug: "us-east",
          displayName: "AWS us-east-1",
        },
        defaultBranch: "main",
        createdAt: 1762102800000,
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

| Field                                                                                                                                                                  | Type                                                                                                                                                                   | Required                                                                                                                                                               | Description                                                                                                                                                            |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `result`                                                                                                                                                               | [components.V2IntegrationsPlanetscaleListOrganizationDatabasesResponseBody](../../models/components/v2integrationsplanetscalelistorganizationdatabasesresponsebody.md) | :heavy_check_mark:                                                                                                                                                     | N/A                                                                                                                                                                    |