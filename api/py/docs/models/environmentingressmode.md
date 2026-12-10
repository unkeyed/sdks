# EnvironmentIngressMode

Who can reach the app's deployments. `public` gives each deployment generated domains and allows custom domains. `private` gives no public domains. A change applies to the next deployment.


## Example Usage

```python
from unkey.py.models import EnvironmentIngressMode

value = EnvironmentIngressMode.PUBLIC

# Open enum: unrecognized values are captured as UnrecognizedStr
```


## Values

| Name      | Value     |
| --------- | --------- |
| `PUBLIC`  | public    |
| `PRIVATE` | private   |