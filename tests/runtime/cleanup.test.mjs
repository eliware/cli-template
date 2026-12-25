import { expect, jest, test } from "@jest/globals";
import removeRegistrations from "../../src/runtime/cleanup.mjs";

test("removes all registrations and reports each cleanup failure", () => {
  const firstError = new Error("First cleanup failed");
  const secondError = new Error("Second cleanup failed");
  const firstRemove = jest.fn(() => {
    throw firstError;
  });
  const secondRemove = jest.fn(() => {
    throw secondError;
  });
  const registration = {};

  let failure;
  try {
    removeRegistrations([firstRemove, secondRemove], "Cleanup failed.", registration);
  } catch (error) {
    failure = error;
  }

  expect(firstRemove).toHaveBeenCalledTimes(1);
  expect(secondRemove).toHaveBeenCalledTimes(1);
  expect(failure).toBeInstanceOf(AggregateError);
  expect(failure.errors).toEqual([firstError, secondError]);
  expect(failure.cause).toBe(firstError);
  expect(failure.registration).toBe(registration);
});
