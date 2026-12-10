[**@maykin-ui/client-common**](../../README.md)

***

[@maykin-ui/client-common](../../README.md) / [object](../README.md) / ArrayIndex

# Type Alias: ArrayIndex\<T\>

> **ArrayIndex**\<`T`\> = `number` *extends* `T`\[`"length"`\] ? `` `${number}` `` : `Exclude`\<keyof `T`, keyof `unknown`[]\> & `` `${number}` ``

Infers the valid array indices as string literals.

- For arrays with a dynamic length, resolves to `${number}`.
- For tuples with a fixed length, resolves to their valid numeric indices.

## Type Parameters

### T

`T` *extends* readonly `unknown`[]

Array or tuple type
