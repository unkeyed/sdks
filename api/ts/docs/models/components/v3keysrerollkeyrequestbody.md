# V3KeysRerollKeyRequestBody

## Example Usage

```typescript
import { V3KeysRerollKeyRequestBody } from "@unkey/api/models/components";

let value: V3KeysRerollKeyRequestBody = {
  keyId: "key_2cGKbMxRyIzhCxo1Idjz8q",
  expiration: 86400000,
};
```

## Fields

| Field                                                                                                          | Type                                                                                                           | Required                                                                                                       | Description                                                                                                    | Example                                                                                                        |
| -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `keyId`                                                                                                        | *string*                                                                                                       | :heavy_check_mark:                                                                                             | The ID of the key to reroll.                                                                                   | key_2cGKbMxRyIzhCxo1Idjz8q                                                                                     |
| `expiration`                                                                                                   | *number*                                                                                                       | :heavy_check_mark:                                                                                             | Milliseconds until the original key expires.<br/>`0` expires it immediately. `null` keeps its current expiration.<br/> | 86400000                                                                                                       |