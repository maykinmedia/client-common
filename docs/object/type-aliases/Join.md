[**@maykin-ui/client-common**](../../README.md)

***

[@maykin-ui/client-common](../../README.md) / [object](../README.md) / Join

# Type Alias: Join\<K, P\>

> **Join**\<`K`, `P`\> = `K` *extends* `string` \| `number` ? `P` *extends* `string` ? `` `${K}.${P}` `` : `never` : `never`

Joins a property key and a nested path using a dot separator.

- If `K` is a string or number and `P` is a string, returns the combined path.
- Otherwise, resolves to `never`.

## Type Parameters

### K

`K`

Property key to prepend to the path

### P

`P`

Nested dot-separated path
