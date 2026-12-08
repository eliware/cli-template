#!/usr/bin/env node
import packageJson from "../package.json" with { type: "json" };
import { createLogger } from "@eliware/common";
import runCli from "../src/cli.mjs";
import createCommonDemo from "../src/demo.mjs";
import setupRuntime from "../src/runtime.mjs";

const logger = createLogger({
  format: "json",
  timestamp: true,
  keys: ["sessionId", "token"],
});
process.exitCode = runCli(process.argv.slice(2), {
  version: packageJson.version,
  commonDemo: () =>
    createCommonDemo({
      importMeta: import.meta,
      processObj: process,
      logger,
      now: Date.now,
    }),
  setupRuntime: () => setupRuntime({ processObj: process, logger }),
  write: (text) => process.stdout.write(`${text}\n`),
});
