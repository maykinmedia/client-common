[**@maykin-ui/client-common**](../../README.md)

***

[@maykin-ui/client-common](../../README.md) / [object](../README.md) / DotPathValue

# Type Alias: DotPathValue\<T, P\>

> **DotPathValue**\<`T`, `P`\> = `unknown` *extends* `T` ? `unknown` : `T` *extends* `null` \| `undefined` ? `never` : `T` *extends* `unknown` ? `P` *extends* `` `${infer Key}.${infer Rest}` `` ? `Key` *extends* keyof `T` ? `DotPathValue`\<`T`\[`Key`\], `Rest`\> : `Key` *extends* `` `${number}` `` ? `T` *extends* readonly infer U[] ? `DotPathValue`\<`U`, `Rest`\> : `never` : `never` : `P` *extends* keyof `T` ? `T`\[`P`\] : `P` *extends* `` `${number}` `` ? `T` *extends* readonly infer U[] ? `U` : `never` : `never` : `never`

Recursively infers the value type at a dot-separated path, as returned by
`getByDotSeparatedPath` in strict mode.

- Resolves nested object properties using their respective key types.
- Supports numeric array indices.
- Distributes over union types.
- Resolves to `never` when traversing through `null` or `undefined`, since
  strict mode throws there. Union members that are nullish therefore drop
  out of the result: `{ city: string } | null` at `"city"` gives `string`.
- A nullish value at the end of the path is kept (e.g. `T[P]` may include
  `null`), since it is returned rather than traversed.
- Resolves to `never` when the path cannot be resolved.

## Type Parameters

### T

`T`

Type to resolve the path against

### P

`P` *extends* `string`

Dot-separated path used to locate the value
