import { expect, test } from "vitest";
import { calculateTotal } from "./cartLogic";

test("calculates the sum of normal prices", () => {
  const prices = [10.0, 5.0];

  expect(calculateTotal(prices)).toBe(15.0);
});

test("applies a 10% discount if sum is over 20€", () => {
  const prices = [15.0, 10.0];

  expect(calculateTotal(prices)).toBe(22.5);
});

test("returns 0 for an empty cart", () => {
  expect(calculateTotal([])).toBe(0);
});
