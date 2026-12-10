[**@maykin-ui/client-common**](../../README.md)

***

[@maykin-ui/client-common](../../README.md) / [object](../README.md) / getByDotSeparatedPath

# Function: getByDotSeparatedPath()

## Call Signature

> **getByDotSeparatedPath**\<`T`, `P`\>(`object`, `path`, `strict`?): [`DotPathValue`](../type-aliases/DotPathValue.md)\<`T`, `P`\>

Gets a nested value from an object using a dot-separated path.

### Type Parameters

#### T

`T` *extends* `object`

Object or array type to retrieve a value from

#### P

`P` *extends* `` `${number}` ``

Valid dot-separated path within the object

### Parameters

#### object

`T`

Object or array to traverse

#### path

`P`

Dot-separated path identifying the nested value

#### strict?

`true`

Optional (default `true`), whether to throw errors when `path`
                does not resolve, including when traversing through `null`
                or `undefined`. Setting this to `false` will return
                `undefined` in such cases.

### Returns

[`DotPathValue`](../type-aliases/DotPathValue.md)\<`T`, `P`\>

The value at the specified path, inferred from the input type.
         In strict mode, nullish intermediate values are excluded from the
         type, since traversing them throws. In non-strict mode, the type
         additionally includes `undefined`.

### Throws

Error if `path` does not resolve and `strict` is `true`

## Call Signature

> **getByDotSeparatedPath**\<`T`, `P`\>(`object`, `path`, `strict`): `undefined` \| [`DotPathValue`](../type-aliases/DotPathValue.md)\<`T`, `P`\>

Gets a nested value from an object using a dot-separated path.

### Type Parameters

#### T

`T` *extends* `object`

Object or array type to retrieve a value from

#### P

`P` *extends* `` `${number}` ``

Valid dot-separated path within the object

### Parameters

#### object

`T`

Object or array to traverse

#### path

`P`

Dot-separated path identifying the nested value

#### strict

`false`

Optional (default `true`), whether to throw errors when `path`
                does not resolve, including when traversing through `null`
                or `undefined`. Setting this to `false` will return
                `undefined` in such cases.

### Returns

`undefined` \| [`DotPathValue`](../type-aliases/DotPathValue.md)\<`T`, `P`\>

The value at the specified path, inferred from the input type.
         In strict mode, nullish intermediate values are excluded from the
         type, since traversing them throws. In non-strict mode, the type
         additionally includes `undefined`.

### Throws

Error if `path` does not resolve and `strict` is `true`
