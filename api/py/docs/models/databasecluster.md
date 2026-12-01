# DatabaseCluster

The number of nodes.
- `single`: one node, without replicas. Only a `postgresql` database can be a single node.
- `ha`: a primary and 2 replicas.


## Example Usage

```python
from unkey.py.models import DatabaseCluster

value = DatabaseCluster.SINGLE
```


## Values

| Name     | Value    |
| -------- | -------- |
| `SINGLE` | single   |
| `HA`     | ha       |