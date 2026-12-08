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
setupRuntime({ processObj: process, logger });

process.exitCode = runCli(process.argv.slice(2), {
  version: packageJson.version,
  commonDemo: () =>
    createCommonDemo({
      importMeta,
      processObj: process,
      logger,
      now: Date.now,
    }),
  write: (text) => process.stdout.write(`${text}\n`),
});
