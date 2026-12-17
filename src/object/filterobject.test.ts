import { describe, expect } from "vitest";

import { filterObject } from "./filterobject.ts";

describe("filterObject", () => {
  it("should filter falsy values", () => {
    const filtered = filterObject({
      true: true,
      false: false,
      NaN: NaN,
      zero: 0,
      one: 1,
      null: null,
      undefined: undefined,
      obj: {},
    });

    expect(filtered).toEqual({
      true: true,
      one: 1,
      obj: {},
    });

    // @ts-expect-error - Testing filtered key.
    expect(filtered.false).toBeUndefined();
    // @ts-expect-error - Testing filtered key.
    expect(filtered.zero).toBeUndefined();
    // @ts-expect-error - Testing filtered key.
    expect(filtered.null).toBeUndefined();
    // @ts-expect-error - Testing filtered key.
    expect(filtered.undefined).toBeUndefined();

    // NaN can't be filtered out by TS as it's not a literal and typed as
    // (potentially Truthy) number. Runtime does filter though.
    expect(filtered.NaN).toBeUndefined();
  });

  it("should support a custom type guards ", () => {
    const typeGuard = (v: unknown): v is number =>
      typeof v === "number" && !isNaN(Number(v));

    const filtered = filterObject(
      {
        true: true,
        false: false,
        NaN: NaN,
        zero: 0,
        one: 1,
        null: null,
        undefined: undefined,
        obj: {},
      },
      typeGuard,
    );

    expect(filtered).toEqual({
      zero: 0,
      one: 1,
    });

    // @ts-expect-error - Testing filtered key.
    expect(filtered.true).toBeUndefined();
    // @ts-expect-error - Testing filtered key.
    expect(filtered.false).toBeUndefined();
    // @ts-expect-error - Testing filtered key.
    expect(filtered.null).toBeUndefined();
    // @ts-expect-error - Testing filtered key.
    expect(filtered.undefined).toBeUndefined();
    // @ts-expect-error - Testing filtered key.
    expect(filtered.obj).toBeUndefined();

    // NaN can't be filtered out by TS as it's not a literal and typed as
    // (potentially Truthy) number. Runtime does filter though.
    expect(filtered.NaN).toBeUndefined();
  });

  it("should support nested object filtering ", () => {
    const typeGuard = (v: unknown): v is { spice: true } =>
      Boolean(v && typeof v === "object" && "spice" in v && v.spice === true);

    const filtered = filterObject(
      {
        ginger: {
          spice: true,
          firstName: "Geri",
          lastName: "Halliwell",
          yearOfBirth: 1972,
        },
        scary: {
          spice: true,
          firstName: "Melanie",
          lastName: "Brown",
          yearOfBirth: 1975,
        },
        sporty: {
          spice: true,
          firstName: "Melanie",
          lastName: "Chisholm",
          yearOfBirth: 1974,
        },
        tBoz: {
          spice: false,
          firstName: "Tionne",
          lastName: "Watkins",
          yearOfBirth: 1970,
        },
        baby: {
          spice: true,
          firstName: "Emma",
          lastName: "Bunton",
          yearOfBirth: 1976,
        },
        posh: {
          spice: true,
          firstName: "Victoria",
          lastName: "Beckham",
          yearOfBirth: 1974,
        },
      },
      typeGuard,
    );

    expect(filtered).toEqual({
      ginger: {
        spice: true,
        firstName: "Geri",
        lastName: "Halliwell",
        yearOfBirth: 1972,
      },
      scary: {
        spice: true,
        firstName: "Melanie",
        lastName: "Brown",
        yearOfBirth: 1975,
      },
      sporty: {
        spice: true,
        firstName: "Melanie",
        lastName: "Chisholm",
        yearOfBirth: 1974,
      },
      baby: {
        spice: true,
        firstName: "Emma",
        lastName: "Bunton",
        yearOfBirth: 1976,
      },
      posh: {
        spice: true,
        firstName: "Victoria",
        lastName: "Beckham",
        yearOfBirth: 1974,
      },
    });

    // @ts-expect-error - Testing filtered key.
    expect(filtered.tBoz).toBeUndefined();
  });
});
