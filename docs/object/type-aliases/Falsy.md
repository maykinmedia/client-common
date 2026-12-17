[**@maykin-ui/client-common**](../../README.md)

***

[@maykin-ui/client-common](../../README.md) / [object](../README.md) / Falsy

# Type Alias: Falsy

> **Falsy** = `false` \| `0` \| `0n` \| `""` \| `null` \| `undefined`

Values that are falsy in JavaScript and can be expressed as types.

`NaN` has no literal type, so it can't be included here. It is still
removed at runtime by the default filter, but its key stays in the type.
