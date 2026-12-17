[**@maykin-ui/client-common**](../../README.md)

***

[@maykin-ui/client-common](../../README.md) / [object](../README.md) / Filter

# Type Alias: Filter\<T\>

> **Filter**\<`T`\> = `{ [K in keyof T as [Truthy<T[K]>] extends [never] ? never : K]: Truthy<T[K]> }`

Result of `filterObject(obj)`: falsy properties removed.

## Type Parameters

### T

`T`
