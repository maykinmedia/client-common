[**@maykin-ui/client-common**](../../README.md)

***

[@maykin-ui/client-common](../../README.md) / [object](../README.md) / filterObject

# Function: filterObject()

## Call Signature

> **filterObject**\<`T`\>(`obj`): [`Filter`](../type-aliases/Filter.md)\<`T`\>

Removes properties with falsy values from an object.

Falsy values are `false`, `0`, `0n`, `""`, `null`, `undefined` and `NaN`.
The return type drops properties whose type is always falsy and strips
falsy types from the rest. `NaN` has no literal type, so a `NaN` property
is removed at runtime but stays in the type.

### Type Parameters

#### T

`T` *extends* `object`

Type of the input object.

### Parameters

#### obj

`T`

The object to filter.

### Returns

[`Filter`](../type-aliases/Filter.md)\<`T`\>

A new object containing only the properties with truthy values.

### Example

```ts
filterObject({ a: 1, b: 0, c: null, d: "x" });
// { a: 1, d: "x" }
```

## Call Signature

> **filterObject**\<`T`, `U`\>(`obj`, `typeGuard`): [`FilterBy`](../type-aliases/FilterBy.md)\<`T`, `U`\>

Filters an object's properties with a type guard.

Properties whose value passes `filterFn` are kept. The return type keeps
only properties whose value type can match `U`, narrowed to `U`.

### Type Parameters

#### T

`T` *extends* `object`

Type of the input object.

#### U

`U`

Value type guaranteed by `filterFn`.

### Parameters

#### obj

`T`

The object to filter.

#### typeGuard

(`value`) => `value is U`

Type guard returning `true` for values to keep.

### Returns

[`FilterBy`](../type-aliases/FilterBy.md)\<`T`, `U`\>

A new object containing only the properties that pass `filterFn`.

### Example

```ts
const isNumber = (v: unknown): v is number =>
  typeof v === "number" && !Number.isNaN(v);

filterObject({ a: 1, b: "x", c: 2 }, isNumber);
// { a: 1, c: 2 }
```
