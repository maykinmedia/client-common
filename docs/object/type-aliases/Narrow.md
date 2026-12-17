[**@maykin-ui/client-common**](../../README.md)

***

[@maykin-ui/client-common](../../README.md) / [object](../README.md) / Narrow

# Type Alias: Narrow\<A, B\>

> **Narrow**\<`A`, `B`\> = `A` *extends* `B` ? `A` : `B` *extends* `A` ? [`IsEmptyObject`](IsEmptyObject.md)\<`A`\> *extends* `true` ? `Extract`\<`B`, `object`\> : `B` : `never`

Narrows `A` by `B`, like a type guard does: keeps the members of `A` that
match `B`, uses `B` where it is more specific, and gives `never` where they
don't overlap. An empty object type only narrows to object types.

## Type Parameters

### A

`A`

### B

`B`
