import { throwIf } from "../assert";

export type PreviousDepth = [never, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/**
 * Joins a property key and a nested path using a dot separator.
 *
 * - If `K` is a string or number and `P` is a string, returns the combined path.
 * - Otherwise, resolves to `never`.
 *
 * @typeParam K - Property key to prepend to the path
 * @typeParam P - Nested dot-separated path
 */
export type Join<K, P> = K extends string | number
  ? P extends string
    ? `${K}.${P}`
    : never
  : never;

/**
 * Infers the valid array indices as string literals.
 *
 * - For arrays with a dynamic length, resolves to `${number}`.
 * - For tuples with a fixed length, resolves to their valid numeric indices.
 *
 * @typeParam T - Array or tuple type
 */
export type ArrayIndex<T extends readonly unknown[]> =
  number extends T["length"]
    ? `${number}`
    : Exclude<keyof T, keyof unknown[]> & `${number}`;

/**
 * Recursively generates valid dot-separated paths for an object or array.
 *
 * - Supports nested object properties and array indices.
 * - Supports both string and numeric property keys.
 * - Stops recursion when `Depth` reaches `0`.
 * - Excludes `null` and `undefined` values from further traversal.
 * - For arrays, includes valid indices and paths into their element types.
 *
 * @typeParam T - Object or array type to derive paths from
 * @typeParam Depth - Maximum recursion depth (default: `5`)
 */
export type DotPath<T, Depth extends number = 5> = Depth extends 0
  ? never
  : T extends null | undefined
    ? never
    : T extends readonly (infer U)[]
      ? ArrayIndex<T> | Join<ArrayIndex<T>, DotPath<U, PreviousDepth[Depth]>>
      : T extends object
        ? {
            [K in keyof T & (string | number)]:
              | `${K}`
              | Join<K, DotPath<T[K], PreviousDepth[Depth]>>;
          }[keyof T & (string | number)]
        : never;

/**
 * Recursively infers the value type at a dot-separated path, as returned by
 * `getByDotSeparatedPath` in strict mode.
 *
 * - Resolves nested object properties using their respective key types.
 * - Supports numeric array indices.
 * - Distributes over union types.
 * - Resolves to `never` when traversing through `null` or `undefined`, since
 *   strict mode throws there. Union members that are nullish therefore drop
 *   out of the result: `{ city: string } | null` at `"city"` gives `string`.
 * - A nullish value at the end of the path is kept (e.g. `T[P]` may include
 *   `null`), since it is returned rather than traversed.
 * - Resolves to `never` when the path cannot be resolved.
 *
 * @typeParam T - Type to resolve the path against
 * @typeParam P - Dot-separated path used to locate the value
 */
export type DotPathValue<T, P extends string> = unknown extends T
  ? unknown
  : T extends null | undefined
    ? never
    : T extends unknown
      ? P extends `${infer Key}.${infer Rest}`
        ? Key extends keyof T
          ? DotPathValue<T[Key], Rest>
          : Key extends `${number}`
            ? T extends readonly (infer U)[]
              ? DotPathValue<U, Rest>
              : never
            : never
        : P extends keyof T
          ? T[P]
          : P extends `${number}`
            ? T extends readonly (infer U)[]
              ? U
              : never
            : never
      : never;

/**
 * Gets a nested value from an object using a dot-separated path.
 *
 * @typeParam T - Object or array type to retrieve a value from
 * @typeParam P - Valid dot-separated path within the object
 * @param object - Object or array to traverse
 * @param path - Dot-separated path identifying the nested value
 * @param strict - Optional (default `true`), whether to throw errors when `path`
 *                 does not resolve, including when traversing through `null`
 *                 or `undefined`. Setting this to `false` will return
 *                 `undefined` in such cases.
 *
 * @returns The value at the specified path, inferred from the input type.
 *          In strict mode, nullish intermediate values are excluded from the
 *          type, since traversing them throws. In non-strict mode, the type
 *          additionally includes `undefined`.
 * @throws Error if `path` does not resolve and `strict` is `true`
 */
export function getByDotSeparatedPath<T extends object, P extends DotPath<T>>(
  object: T,
  path: P,
  strict?: true,
): DotPathValue<T, P>;

export function getByDotSeparatedPath<T extends object, P extends DotPath<T>>(
  object: T,
  path: P,
  strict: false,
): DotPathValue<T, P> | undefined;

export function getByDotSeparatedPath<T extends object, P extends DotPath<T>>(
  object: T,
  path: P,
  strict = true,
): DotPathValue<T, P> | undefined {
  const parts = path.split(".");
  let current: unknown = object;

  for (const part of parts) {
    // Validate part.
    if (!part) {
      return throwIf(strict, "Empty path section!", "DOT_PATH_EMPTY_SEGMENT");
    }

    // Validate part.
    if (current === null || typeof current !== "object") {
      return throwIf(
        strict,
        `Cannot traverse path (${path}) at (${part})!`,
        "DOT_PATH_NOT_TRAVERSABLE",
      );
    }

    // Handle Array
    if (Array.isArray(current)) {
      const index = Number(part);

      // Validate part.
      if (!Number.isInteger(index) || index < 0 || index >= current.length) {
        return throwIf(
          strict,
          `Invalid array index (${part})!`,
          "DOT_PATH_INVALID_INDEX",
        );
      }

      current = current[index];
    }
    // Handle Object
    else {
      // Validate part.
      if (!(part in current)) {
        return throwIf(
          strict,
          `Path (${path}) is broken at (${part})!`,
          "DOT_PATH_MISSING_KEY",
        );
      }

      current = Reflect.get(current, part);
    }
  }

  return current as DotPathValue<T, P>;
}
