[**@maykin-ui/client-common**](../../README.md)

***

[@maykin-ui/client-common](../../README.md) / [object](../README.md) / DotPath

# Type Alias: DotPath\<T, Depth\>

> **DotPath**\<`T`, `Depth`\> = `Depth` *extends* `0` ? `never` : `T` *extends* `null` \| `undefined` ? `never` : `T` *extends* readonly infer U[] ? [`ArrayIndex`](ArrayIndex.md)\<`T`\> \| [`Join`](Join.md)\<[`ArrayIndex`](ArrayIndex.md)\<`T`\>, `DotPath`\<`U`, [`PreviousDepth`](PreviousDepth.md)\[`Depth`\]\>\> : `T` *extends* `object` ? \{ \[K in keyof T & (string \| number)\]: \`$\{K\}\` \| Join\<K, DotPath\<T\[K\], PreviousDepth\[Depth\]\>\> \}\[keyof `T` & `string` \| `number`\] : `never`

Recursively generates valid dot-separated paths for an object or array.

- Supports nested object properties and array indices.
- Supports both string and numeric property keys.
- Stops recursion when `Depth` reaches `0`.
- Excludes `null` and `undefined` values from further traversal.
- For arrays, includes valid indices and paths into their element types.

## Type Parameters

### T

`T`

Object or array type to derive paths from

### Depth

`Depth` *extends* `number` = `5`

Maximum recursion depth (default: `5`)
