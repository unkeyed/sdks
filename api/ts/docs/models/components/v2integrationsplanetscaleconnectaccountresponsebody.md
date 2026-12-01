# V2IntegrationsPlanetscaleConnectAccountResponseBody

## Example Usage

```typescript
import { V2IntegrationsPlanetscaleConnectAccountResponseBody } from "@unkey/api/models/components";

let value: V2IntegrationsPlanetscaleConnectAccountResponseBody = {
  meta: {
    requestId: "req_123",
  },
  data: {
    url:
      "https://auth.planetscale.com/oauth/authorize?client_id=EXAMPLE&redirect_uri=https%3A%2F%2Fapp.unkey.com%2Fintegrations%2Fplanetscale%2Fcallback&state=eyJ...",
    expiresAt: 1700000900000,
  },
};
```

## Fields

| Field                                                                                                                                                                                                                                                           | Type                                                                                                                                                                                                                                                            | Required                                                                                                                                                                                                                                                        | Description                                                                                                                                                                                                                                                     |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `meta`                                                                                                                                                                                                                                                          | [components.Meta](../../models/components/meta.md)                                                                                                                                                                                                              | :heavy_check_mark:                                                                                                                                                                                                                                              | Metadata object included in every API response. This provides context about the request and is essential for debugging, audit trails, and support inquiries. The `requestId` is particularly important when troubleshooting issues with the Unkey support team. |
| `data`                                                                                                                                                                                                                                                          | [components.V2IntegrationsPlanetscaleConnectAccountResponseData](../../models/components/v2integrationsplanetscaleconnectaccountresponsedata.md)                                                                                                                | :heavy_check_mark:                                                                                                                                                                                                                                              | N/A                                                                                                                                                                                                                                                             |