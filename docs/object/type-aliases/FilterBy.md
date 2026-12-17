[**@maykin-ui/client-common**](../../README.md)

***

[@maykin-ui/client-common](../../README.md) / [object](../README.md) / FilterBy

# Type Alias: FilterBy\<T, U\>

> **FilterBy**\<`T`, `U`\> = `{ [K in keyof T as [Narrow<T[K], U>] extends [never] ? never : K]: Narrow<T[K], U> }`

Result of `filterObject(obj, filterFn)`: properties narrowed by `U`.

## Type Parameters

### T

`T`

### U

`U`
