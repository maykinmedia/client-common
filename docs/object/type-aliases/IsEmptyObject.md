[**@maykin-ui/client-common**](../../README.md)

***

[@maykin-ui/client-common](../../README.md) / [object](../README.md) / IsEmptyObject

# Type Alias: IsEmptyObject\<A\>

> **IsEmptyObject**\<`A`\> = `unknown` *extends* `A` ? `false` : \[keyof `A`\] *extends* \[`never`\] ? `object` *extends* `A` ? `true` : `false` : `false`

`true` if `A` is the empty object type `{}`, as inferred from an empty
object literal. `unknown` is excluded.

## Type Parameters

### A

`A`
