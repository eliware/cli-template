import { expect, test, jest } from "@jest/globals";
import runCli from "../src/cli.mjs";

test.each([{ args: [] }, { args: ["--help"] }])("shows usage", ({ args }) => {
  const write = jest.fn();
  expect(runCli(args, { version: "9.0.0", write })).toBe(0);
  expect(write).toHaveBeenCalledWith("Usage: eliware-cli-template [--help | --version | --demo]");
});

test("prints the supplied package version", () => {
  const write = jest.fn();
  expect(runCli(["--version"], { version: "9.0.0", write })).toBe(0);
  expect(write).toHaveBeenCalledWith("9.0.0");
});

test("reports an unknown argument and returns the usage error code", () => {
  const write = jest.fn();
  expect(runCli(["--unknown"], { version: "9.0.0", write })).toBe(2);
  expect(write).toHaveBeenCalledWith("Unknown argument: --unknown");
});

test("writes an unknown argument through the default output", () => {
  const write = jest.spyOn(console, "log").mockImplementation(() => {});

  expect(runCli(["--unknown"], { version: "9.0.0" })).toBe(2);
  expect(write).toHaveBeenCalledWith("Unknown argument: --unknown");

  write.mockRestore();
});

test("rejects extra arguments after a supported option", () => {
  const write = jest.fn();
  expect(runCli(["--version", "extra"], { version: "9.0.0", write })).toBe(2);
  expect(write).toHaveBeenCalledWith("Unknown argument: --version");
});

test("demonstrates Eliware Common utilities", () => {
  const write = jest.fn();
  const removeHandlers = jest.fn();
  const setupRuntime = jest.fn(() => ({ removeHandlers }));
  const commonDemo = jest.fn(() => ({
    snowflakeId: "123",
    packagePath: "/workspace/package.json",
    metadata: { sessionId: "[REDACTED]", status: "ready" },
  }));

  expect(runCli(["--demo"], { version: "9.0.0", write, commonDemo, setupRuntime })).toBe(0);
  expect(setupRuntime).toHaveBeenCalledTimes(1);
  expect(removeHandlers).toHaveBeenCalledTimes(1);
  expect(write).toHaveBeenNthCalledWith(1, "Snowflake ID: 123");
  expect(write).toHaveBeenNthCalledWith(2, "Package path: /workspace/package.json");
  expect(write).toHaveBeenNthCalledWith(
    3,
    'Redacted metadata: {"sessionId":"[REDACTED]","status":"ready"}',
  );
});

test.each([[[]], [["--help"]], [["--version"]], [["--unknown"]]])(
  "does not set up process handlers for %j",
  (args) => {
    const setupRuntime = jest.fn();

    runCli(args, { version: "9.0.0", write: jest.fn(), setupRuntime });

    expect(setupRuntime).not.toHaveBeenCalled();
  },
);
