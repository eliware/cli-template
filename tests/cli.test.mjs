import { fileURLToPath } from "node:url";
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

test("demonstrates eliware common utilities", () => {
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

test("runs the documented demo through the executable", async () => {
  const executable = fileURLToPath(new URL("../bin/eliware-cli-template.mjs", import.meta.url));
  const originalArgv = process.argv;
  const originalExitCode = process.exitCode;
  const stdout = jest.spyOn(process.stdout, "write").mockImplementation(() => true);
  const loggerOutput = jest.spyOn(console._stdout, "write").mockImplementation(() => true);
  const log = jest.spyOn(console, "log").mockImplementation(() => {});

  try {
    process.argv = [process.execPath, executable, "--demo"];
    process.exitCode = undefined;
    await import(new URL("../bin/eliware-cli-template.mjs?demo-test", import.meta.url));

    expect(process.exitCode).toBe(0);
    const output = stdout.mock.calls.map(([text]) => String(text)).join("");
    const logs = loggerOutput.mock.calls.map(([text]) => String(text)).join("");
    expect(logs).toContain("eliware common demo initialized");
    expect(logs).toContain("Snowflake generator created");
    expect(output).toMatch(/Snowflake ID: \d+/u);
    expect(output).toMatch(/Package path: .*package\.json/u);
    expect(output).toContain('"sessionId":"[REDACTED]"');
    expect(output).toContain('"token":"[REDACTED]"');
    expect(output).not.toContain("template-token");
  } finally {
    process.argv = originalArgv;
    process.exitCode = originalExitCode;
    stdout.mockRestore();
    loggerOutput.mockRestore();
    log.mockRestore();
  }
});
