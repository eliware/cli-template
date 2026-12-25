import { expect, jest, test } from "@jest/globals";
import rollbackSetup from "../../src/runtime/rollback.mjs";

test("rethrows the setup failure after successful cleanup", () => {
  const setupError = new Error("Signal setup failed");
  const removeHandlers = jest.fn();

  expect(() => rollbackSetup(setupError, { removeHandlers })).toThrow(setupError);
  expect(removeHandlers).toHaveBeenCalledTimes(1);
});

test("exposes a retry when setup cleanup fails", () => {
  const setupError = new Error("Signal setup failed");
  const cleanupError = new Error("Handler cleanup failed");
  const removeHandlers = jest
    .fn()
    .mockImplementationOnce(() => {
      throw cleanupError;
    })
    .mockImplementation(() => {});
  let failure;

  try {
    rollbackSetup(setupError, { removeHandlers });
  } catch (error) {
    failure = error;
  }

  expect(failure).toBeInstanceOf(AggregateError);
  expect(failure.errors).toEqual([setupError, cleanupError]);
  expect(failure.cause).toBe(setupError);
  expect(failure.registration).toHaveProperty("removeHandlers");

  failure.registration.removeHandlers();

  expect(removeHandlers).toHaveBeenCalledTimes(2);
});
