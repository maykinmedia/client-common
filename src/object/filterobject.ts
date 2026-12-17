/**
 * Values that are falsy in JavaScript and can be expressed as types.
 *
 * `NaN` has no literal type, so it can't be included here. It is still
 * removed at runtime by the default filter, but its key stays in the type.
 */
export type Falsy = false | 0 | 0n | "" | null | undefined;

/** Removes the falsy members from `T`. */
export type Truthy<T> = Exclude<T, Falsy>;

/**
 * `true` if `A` is the empty object type `{}`, as inferred from an empty
 * object literal. `unknown` is excluded.
 */
export type IsEmptyObject<A> = unknown extends A
  ? false
  : [keyof A] extends [never]
    ? // eslint-disable-next-line @typescript-eslint/no-empty-object-type
      {} extends A
      ? true
      : false
    : false;

/**
 * Narrows `A` by `B`, like a type guard does: keeps the members of `A` that
 * match `B`, uses `B` where it is more specific, and gives `never` where they
 * don't overlap. An empty object type only narrows to object types.
 */
export type Narrow<A, B> = A extends B
  ? A
  : B extends A
    ? IsEmptyObject<A> extends true
      ? Extract<B, object>
      : B
    : never;

/** Result of `filterObject(obj)`: falsy properties removed. */
export type Filter<T> = {
  [K in keyof T as [Truthy<T[K]>] extends [never] ? never : K]: Truthy<T[K]>;
};

/** Result of `filterObject(obj, filterFn)`: properties narrowed by `U`. */
export type FilterBy<T, U> = {
  [K in keyof T as [Narrow<T[K], U>] extends [never] ? never : K]: Narrow<
    T[K],
    U
  >;
};

/**
 * Removes properties with falsy values from an object.
 *
 * Falsy values are `false`, `0`, `0n`, `""`, `null`, `undefined` and `NaN`.
 * The return type drops properties whose type is always falsy and strips
 * falsy types from the rest. `NaN` has no literal type, so a `NaN` property
 * is removed at runtime but stays in the type.
 *
 * @typeParam T - Type of the input object.
 * @param obj - The object to filter.
 * @returns A new object containing only the properties with truthy values.
 *
 * @example
 * ```ts
 * filterObject({ a: 1, b: 0, c: null, d: "x" });
 * // { a: 1, d: "x" }
 * ```
 */
export function filterObject<const T extends object>(obj: T): Filter<T>;
/**
 * Filters an object's properties with a type guard.
 *
 * Properties whose value passes `filterFn` are kept. The return type keeps
 * only properties whose value type can match `U`, narrowed to `U`.
 *
 * @typeParam T - Type of the input object.
 * @typeParam U - Value type guaranteed by `filterFn`.
 * @param obj - The object to filter.
 * @param typeGuard - Type guard returning `true` for values to keep.
 * @returns A new object containing only the properties that pass `filterFn`.
 *
 * @example
 * ```ts
 * const isNumber = (v: unknown): v is number =>
 *   typeof v === "number" && !Number.isNaN(v);
 *
 * filterObject({ a: 1, b: "x", c: 2 }, isNumber);
 * // { a: 1, c: 2 }
 * ```
 */
export function filterObject<const T extends object, U>(
  obj: T,
  typeGuard: (value: unknown) => value is U,
): FilterBy<T, U>;
export function filterObject(
  obj: object,
  typeGuard: (value: unknown) => boolean = Boolean,
) {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => typeGuard(v)),
  );
}
