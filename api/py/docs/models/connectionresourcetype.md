# ConnectionResourceType

The type of the resource that an environment connects to. `app` is another app in the same project, reached over private networking.

## Example Usage

```python
from unkey.py.models import ConnectionResourceType

value = ConnectionResourceType.PLANETSCALE_DATABASE
```


## Values

| Name                   | Value                  |
| ---------------------- | ---------------------- |
| `PLANETSCALE_DATABASE` | planetscale_database   |
| `APP`                  | app                    |