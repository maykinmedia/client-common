[**@maykin-ui/client-common**](../../README.md)

***

[@maykin-ui/client-common](../../README.md) / [assert](../README.md) / throwIf

# Function: throwIf()

> **throwIf**(`exp`, `message`, `type`): `undefined`

Throws an error if `exp` is `true`.
Should not be used for assertions, use [invariant](invariant.md) instead.

## Parameters

### exp

`boolean`

Whether to throw error.

### message

`string`

Message for `Error` instance.

### type

`string` = `"ERROR"`

Optional (default: "ERROR"), A type descriptor of the error.

## Returns

`undefined`

## Throws

Error When `exp` is true.
