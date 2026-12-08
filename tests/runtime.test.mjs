import { expect, test } from "@jest/globals";
import setupRuntime from "../src/runtime.mjs";

function createProcessObject({ rejectOn, rejectOff } = {}) {
  const handlers = new Map();
  const exits = [];
  return {
    pid: 33,
    exits,
    on(name, handler) {
      if (name === rejectOn) throw new Error(`Rejected listener for ${name}`);
      const current = handlers.get(name) ?? [];
      handlers.set(name, [...current, handler]);
      return this;
    },
    off(name, handler) {
      if (name === rejectOff) throw new Error(`Rejected removal for ${name}`);
      const current = handlers.get(name) ?? [];
      handlers.set(
        name,
        current.filter((candidate) => candidate !== handler),
      );
      return this;
    },
    listeners(name) {
      return handlers.get(name) ?? [];
    },
    exit(code) {
      exits.push(code);
    },
  };
}

test("registers uncaught error and signal handlers", async () => {
  const processObj = createProcessObject();
  const logger = {
    debug: () => {},
    warn: () => {},
    error: () => {},
  };

  const runtime = setupRuntime({ processObj, logger });

  expect(runtime.errorHandlers.ready).toBe(true);
  expect(runtime.signalHandlers.removed).toBe(false);
  await processObj.listeners("SIGINT")[0]();
  expect(processObj.exits).toEqual([0]);
  expect(runtime.errorHandlers.removed).toBe(true);
  runtime.removeHandlers();
});

test("removes error handlers when signal-handler setup fails", () => {
  const processObj = createProcessObject({ rejectOn: "SIGTERM" });
  const logger = {
    debug: () => {},
    warn: () => {},
    error: () => {},
  };

  expect(() => setupRuntime({ processObj, logger })).toThrow("Rejected listener for SIGTERM");
  expect(processObj.listeners("uncaughtException")).toHaveLength(0);
  expect(processObj.listeners("unhandledRejection")).toHaveLength(0);
  expect(processObj.listeners("warning")).toHaveLength(0);
});

test("preserves setup and rollback failures", () => {
  const processObj = createProcessObject({
    rejectOn: "SIGTERM",
    rejectOff: "uncaughtException",
  });
  const logger = {
    debug: () => {},
    warn: () => {},
    error: () => {},
  };
  let failure;

  try {
    setupRuntime({ processObj, logger });
  } catch (error) {
    failure = error;
  }

  expect(failure).toBeInstanceOf(AggregateError);
  expect(failure.errors).toHaveLength(2);
  expect(failure.cause.message).toBe("Rejected listener for SIGTERM");
});
