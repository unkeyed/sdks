# ConnectionConfigUnion

The config of a connection. It has exactly one member, named after the type of the resource.


## Supported Types

### ConnectionConfig1

```go
connectionConfigUnion := components.CreateConnectionConfigUnionConnectionConfig1(components.ConnectionConfig1{/* values here */})
```

### ConnectionConfig2

```go
connectionConfigUnion := components.CreateConnectionConfigUnionConnectionConfig2(components.ConnectionConfig2{/* values here */})
```

## Union Discrimination

Use the `Type` field to determine which variant is active, then access the corresponding field:

```go
switch connectionConfigUnion.Type {
	case components.ConnectionConfigUnionTypeConnectionConfig1:
		// connectionConfigUnion.ConnectionConfig1 is populated
	case components.ConnectionConfigUnionTypeConnectionConfig2:
		// connectionConfigUnion.ConnectionConfig2 is populated
}
```
