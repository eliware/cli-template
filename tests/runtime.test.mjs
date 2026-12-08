import { expect, test } from "@jest/globals";
import setupRuntime from "../src/runtime.mjs";

function createProcessObject() {
  const handlers = new Map();
  const exits = [];
  return {
    pid: 33,
    exits,
    on(name, handler) {
      const current = handlers.get(name) ?? [];
      handlers.set(name, [...current, handler]);
      return this;
    },
    off(name, handler) {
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
  runtime.signalHandlers.removeHandlers();
  runtime.errorHandlers.removeHandlers();
});
