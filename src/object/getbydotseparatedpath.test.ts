import { describe, expect, test } from "vitest";

import { getByDotSeparatedPath } from "./getbydotseparatedpath.ts";

describe("getByDotSeparatedPath", () => {
  const OBJECT_MEMBERS = {
    ginger: {
      firstName: "Geri",
      lastName: "Halliwell",
      yearOfBirth: 1972,
    },
    scary: {
      firstName: "Melanie",
      lastName: "Brown",
      yearOfBirth: 1975,
    },
    sporty: {
      firstName: "Melanie",
      lastName: "Chisholm",
      yearOfBirth: 1974,
    },
  } as const;

  const ARRAY_MEMBERS = [
    {
      nickname: "baby",
      firstName: "Emma",
      lastName: "Bunton",
      yearOfBirth: 1976,
    },
    {
      nickname: "posh",
      firstName: "Victoria",
      lastName: "Beckham",
      yearOfBirth: 1974,
    },
  ] as const;

  const symbol = Symbol("symbol");

  const OBJECT_PRIMITIVES = {
    42: 42,
    string: "Hello World",
    bigint: 123n,
    boolean: false,
    undefined: undefined,
    null: null,
    symbol: symbol,
  } as const;

  const ARRAY_PRIMITIVES = [
    42,
    "Hello World",
    123n,
    false,
    undefined,
    null,
    symbol,
  ] as const;

  test.each([
    [OBJECT_MEMBERS, "ginger.firstName" as const, "Geri"],
    [OBJECT_MEMBERS, "scary.lastName" as const, "Brown"],
    [OBJECT_MEMBERS, "sporty.yearOfBirth" as const, 1974],
  ])(
    "getByDotSeparatedPath(OBJECT_MEMBERS, $1) => $2",
    (object, path, expected) => {
      expect(getByDotSeparatedPath(object, path)).toBe(expected);
    },
  );

  test.each([
    [ARRAY_MEMBERS, "0.firstName" as const, "Emma"],
    [ARRAY_MEMBERS, "1.lastName" as const, "Beckham"],
    [ARRAY_MEMBERS, "1.yearOfBirth" as const, 1974],
  ])(
    "getByDotSeparatedPath(ARRAY_MEMBERS, $1) => $2",
    (object, path, expected) => {
      expect(getByDotSeparatedPath(object, path)).toBe(expected);
    },
  );

  test.each([
    [OBJECT_PRIMITIVES, "string" as const, "Hello World"],
    [OBJECT_PRIMITIVES, "42" as const, 42],
    [OBJECT_PRIMITIVES, "bigint" as const, 123n],
    [OBJECT_PRIMITIVES, "boolean" as const, false],
    [OBJECT_PRIMITIVES, "undefined" as const, undefined],
    [OBJECT_PRIMITIVES, "null" as const, null],
    [OBJECT_PRIMITIVES, "symbol" as const, symbol],
  ])(
    "getByDotSeparatedPath(OBJECT_PRIMITIVES, $1) => $2",
    (object, path, expected) => {
      expect(getByDotSeparatedPath(object, path)).toBe(expected);
    },
  );

  test.each([
    [ARRAY_PRIMITIVES, "0" as const, 42],
    [ARRAY_PRIMITIVES, "1" as const, "Hello World"],
    [ARRAY_PRIMITIVES, "2" as const, 123n],
    [ARRAY_PRIMITIVES, "3" as const, false],
    [ARRAY_PRIMITIVES, "4" as const, undefined],
    [ARRAY_PRIMITIVES, "5" as const, null],
    [ARRAY_PRIMITIVES, "6" as const, symbol],
  ])(
    "getByDotSeparatedPath(ARRAY_PRIMITIVES, $1) => $2",
    (object, path, expected) => {
      expect(getByDotSeparatedPath(object, path)).toBe(expected);
    },
  );

  it("should throw an error when a non-object is passed in strict mode", () => {
    // @ts-expect-error - Invalid on purpose
    expect(() => getByDotSeparatedPath(42, "ginger")).toThrow();
    // @ts-expect-error - Invalid on purpose
    expect(() => getByDotSeparatedPath("Hello World", "ginger")).toThrow();
    // @ts-expect-error - Invalid on purpose
    expect(() => getByDotSeparatedPath(123n, "ginger")).toThrow();
    // @ts-expect-error - Invalid on purpose
    expect(() => getByDotSeparatedPath(false, "ginger")).toThrow();
    // @ts-expect-error - Invalid on purpose
    expect(() => getByDotSeparatedPath(undefined, "ginger")).toThrow();
    // @ts-expect-error - Invalid on purpose
    expect(() => getByDotSeparatedPath(null, "ginger")).toThrow();
    // @ts-expect-error - Invalid on purpose
    expect(() => getByDotSeparatedPath(symbol, "ginger")).toThrow();
  });

  it("should return undefined when a non-object is passed in non-strict mode", () => {
    // @ts-expect-error - Invalid on purpose
    expect(getByDotSeparatedPath(42, "ginger", false)).toBeUndefined();
    expect(
      // @ts-expect-error - Invalid on purpose
      getByDotSeparatedPath("Hello World", "ginger", false),
    ).toBeUndefined();
    // @ts-expect-error - Invalid on purpose
    expect(getByDotSeparatedPath(123n, "ginger", false)).toBeUndefined();
    // @ts-expect-error - Invalid on purpose
    expect(getByDotSeparatedPath(false, "ginger", false)).toBeUndefined();
    // @ts-expect-error - Invalid on purpose
    expect(getByDotSeparatedPath(undefined, "ginger", false)).toBeUndefined();
    // @ts-expect-error - Invalid on purpose
    expect(getByDotSeparatedPath(null, "ginger", false)).toBeUndefined();
    // @ts-expect-error - Invalid on purpose
    expect(getByDotSeparatedPath(symbol, "ginger", false)).toBeUndefined();
  });

  it("should throw an error when a broken path is referenced in strict mode", () => {
    // @ts-expect-error - Invalid on purpose
    expect(() => getByDotSeparatedPath(OBJECT_MEMBERS, "")).toThrow();
    // @ts-expect-error - Invalid on purpose
    expect(() => getByDotSeparatedPath(OBJECT_MEMBERS, "T-Boz")).toThrow();
    // @ts-expect-error - Invalid on purpose
    expect(() => getByDotSeparatedPath(OBJECT_MEMBERS, "ginger.shu")).toThrow();
    expect(() =>
      // @ts-expect-error - Invalid on purpose
      getByDotSeparatedPath(OBJECT_MEMBERS, "ginger.firstName.foo"),
    ).toThrow();
    expect(() =>
      // @ts-expect-error - Invalid on purpose
      getByDotSeparatedPath(OBJECT_MEMBERS, "ginger.yearOfBirth.foo"),
    ).toThrow();

    // @ts-expect-error - Invalid on purpose
    expect(() => getByDotSeparatedPath(ARRAY_MEMBERS, "")).toThrow();
    // @ts-expect-error - Invalid on purpose
    expect(() => getByDotSeparatedPath(ARRAY_MEMBERS, "ginger")).toThrow();
    // @ts-expect-error - Invalid on purpose
    expect(() => getByDotSeparatedPath(ARRAY_MEMBERS, "-1")).toThrow();
    // @ts-expect-error - Invalid on purpose
    expect(() => getByDotSeparatedPath(ARRAY_MEMBERS, "1.5")).toThrow();
    // @ts-expect-error - Invalid on purpose
    expect(() => getByDotSeparatedPath(ARRAY_MEMBERS, "2")).toThrow();
    // @ts-expect-error - Invalid on purpose
    expect(() => getByDotSeparatedPath(ARRAY_MEMBERS, "6")).toThrow();
    // @ts-expect-error - Invalid on purpose
    expect(() => getByDotSeparatedPath(ARRAY_MEMBERS, "0.shu")).toThrow();
    expect(() =>
      // @ts-expect-error - Invalid on purpose
      getByDotSeparatedPath(ARRAY_MEMBERS, "0.firstName.fo"),
    ).toThrow();
    expect(() =>
      // @ts-expect-error - Invalid on purpose
      getByDotSeparatedPath(ARRAY_MEMBERS, "0.yearOfBirth.foo"),
    ).toThrow();
  });

  it("should return undefined when a broken path is referenced in non-strict mode", () => {
    // @ts-expect-error - Invalid on purpose
    expect(getByDotSeparatedPath(OBJECT_MEMBERS, "", false)).toBeUndefined();
    expect(
      // @ts-expect-error - Invalid on purpose
      getByDotSeparatedPath(OBJECT_MEMBERS, "T-Boz", false),
    ).toBeUndefined();
    expect(
      // @ts-expect-error - Invalid on purpose
      getByDotSeparatedPath(OBJECT_MEMBERS, "ginger.shu", false),
    ).toBeUndefined();
    expect(
      // @ts-expect-error - Invalid on purpose
      getByDotSeparatedPath(OBJECT_MEMBERS, "ginger.firstName.foo", false),
    ).toBeUndefined();
    expect(
      // @ts-expect-error - Invalid on purpose
      getByDotSeparatedPath(OBJECT_MEMBERS, "ginger.yearOfBirth.foo", false),
    ).toBeUndefined();

    // @ts-expect-error - Invalid on purpose
    expect(getByDotSeparatedPath(ARRAY_MEMBERS, "", false)).toBeUndefined();
    expect(
      // @ts-expect-error - Invalid on purpose
      getByDotSeparatedPath(ARRAY_MEMBERS, "ginger", false),
    ).toBeUndefined();
    // @ts-expect-error - Invalid on purpose
    expect(getByDotSeparatedPath(ARRAY_MEMBERS, "-1", false)).toBeUndefined();
    // @ts-expect-error - Invalid on purpose
    expect(getByDotSeparatedPath(ARRAY_MEMBERS, "1.5", false)).toBeUndefined();
    // @ts-expect-error - Invalid on purpose
    expect(getByDotSeparatedPath(ARRAY_MEMBERS, "2", false)).toBeUndefined();
    // @ts-expect-error - Invalid on purpose
    expect(getByDotSeparatedPath(ARRAY_MEMBERS, "6", false)).toBeUndefined();
    expect(
      // @ts-expect-error - Invalid on purpose
      getByDotSeparatedPath(ARRAY_MEMBERS, "0.shu", false),
    ).toBeUndefined();
    expect(
      // @ts-expect-error - Invalid on purpose
      getByDotSeparatedPath(ARRAY_MEMBERS, "0.firstName.fo", false),
    ).toBeUndefined();
    expect(
      // @ts-expect-error - Invalid on purpose
      getByDotSeparatedPath(ARRAY_MEMBERS, "0.yearOfBirth.foo", false),
    ).toBeUndefined();
  });

  it("should infer types", () => {
    expectTypeOf(
      getByDotSeparatedPath(OBJECT_MEMBERS, "ginger.firstName"),
    ).toEqualTypeOf<"Geri">();
    expectTypeOf(
      getByDotSeparatedPath(OBJECT_MEMBERS, "scary.firstName"),
    ).toEqualTypeOf<"Melanie">();
    expectTypeOf(
      getByDotSeparatedPath(OBJECT_MEMBERS, "sporty.firstName"),
    ).toEqualTypeOf<"Melanie">();
    expectTypeOf(
      getByDotSeparatedPath(ARRAY_MEMBERS, "0.firstName"),
    ).toEqualTypeOf<"Emma">();
    expectTypeOf(
      getByDotSeparatedPath(ARRAY_MEMBERS, "1.firstName"),
    ).toEqualTypeOf<"Victoria">();
  });

  it("should not add undefined to the type for a null value on the path in strict mode", () => {
    type User = { address: { city: string } | null };
    const withAddress: User = { address: { city: "Amsterdam" } };

    const nonStrict = getByDotSeparatedPath(withAddress, "address.city", false);
    expectTypeOf(nonStrict).toEqualTypeOf<string | undefined>();

    const strict = getByDotSeparatedPath(withAddress, "address.city");
    expectTypeOf(strict).toEqualTypeOf<string>();
  });
});
