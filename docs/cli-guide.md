# CLI guide

This guide explains the template command and its `@eliware/common` examples.
Use it as a starting point for documentation in a derived CLI.

> After creating a repository from this template, replace this guide with documentation for that CLI.

## Create a CLI

1. Create a repository from this template.
2. Set the package name, description, URLs, keywords, and assigned eliware ID.
3. Replace the sample command behavior and update its tests.
4. Keep each implementation module focused on one responsibility.
5. Document every command, option, argument, default, error, and exit code.
6. Remove examples that do not apply to the derived application.

## Requirements and installation

Use Node.js 26 or later and npm 12 or later.
The CI job runs on Ubuntu Linux with Node.js 26.
Enterprise Linux is the only supported platform.

Clone or create the repository from the template, then run `npm ci` at its root.
The package is not currently available from the public npm registry.
Run it from the repository with Node.js:

```text
node bin/eliware-cli-template.mjs --help
node bin/eliware-cli-template.mjs --version
node bin/eliware-cli-template.mjs --demo
```

The `package.json` bin mapping exposes `eliware-cli-template` when the package is installed or linked.
Replace the package name and executable when creating a derived application.

## Commands

The CLI accepts no positional arguments.
Use one supported option at a time.

| Invocation          | Purpose and behavior                                                                 | Exit code |
| ------------------- | ------------------------------------------------------------------------------------ | --------- |
| No arguments        | Print help.                                                                          | `0`       |
| `--help`            | Print supported options and usage.                                                   | `0`       |
| `--version`         | Print the version from `package.json`.                                               | `0`       |
| `--demo`            | Print a generated Snowflake ID, an ESM-relative package path, and redacted metadata. | `0`       |
| Any other arguments | Print `Unknown argument: <first argument>`.                                          | `2`       |

Help, version, and unsupported-argument commands do not install process handlers.
A command in this group makes no file changes or package-metadata changes.
A supported option followed by an argument is invalid.
For example, `--version extra` reports `Unknown argument: --version`.

The demo writes two structured log records and three result lines to standard output.
It uses placeholder values and redacts sensitive metadata before logging.
It writes no files and makes no network requests.
During the demo, it registers error and signal handlers, then attempts to remove both groups when the demo finishes.
If cleanup fails, call `removeHandlers()` on the error's `registration` property to retry.
On a handled signal, cleanup runs before the process exits with code `0`.

## `@eliware/common` reference

The package depends on `@eliware/common`.
These examples follow `src/demo.mjs` and its `src/demo/` and `src/runtime/` modules.
Read the [`@eliware/common` API guide](https://github.com/eliware/common/blob/main/docs/README.md) for full API contracts.

### Redaction and structured logging

Create a JSON logger with sensitive property names, redact the metadata, and pass the logger into the code that needs it.
Child loggers add context to each record.

```js
import { createLogger, redactValue, safeSerialize } from "@eliware/common";

const logger = createLogger({
  format: "json",
  timestamp: true,
  keys: ["sessionId", "token"],
});
const metadata = safeSerialize(
  redactValue(
    { sessionId: "example-session", token: "example-token", status: "ready" },
    { keys: ["sessionId", "token"] },
  ),
);
const appLogger = logger.child({ application: "example-cli" });

appLogger.info("Operation completed", metadata);
```

Redaction is best-effort and may not recognize every secret.
Add application-specific sensitive names and inspect output before sharing it.
A redacted log does not authorize exposing private data.

### ESM-friendly paths

Use the `@eliware/common` path helpers with `import.meta` to resolve paths relative to the current module.
The helpers use native Node.js path behavior and do not access the filesystem.

```js
import { fileUrlToPath, path, pathUrl } from "@eliware/common";

const configPath = path(import.meta, "config", "settings.json");
const configUrl = pathUrl(import.meta, "config", "settings.json");
const localPath = fileUrlToPath(configUrl);
```

These helpers support platform-specific path separators.
The repository CI workflow currently tests Ubuntu Linux only.

### Process errors and signals

`registerHandlers` listens for uncaught exceptions, unhandled rejections, and warnings by default.
It logs fixed diagnostics without forwarding raw event values.
Recovery after an uncaught error is application policy.

`registerSignals` handles `SIGTERM`, `SIGINT`, and `SIGHUP` by default, and also coordinates `beforeExit` cleanup.
Run application cleanup from `shutdownHook`.
The default signal policy exits with code `0` after cleanup.

```js
import { registerHandlers, registerSignals } from "@eliware/common";

const errors = registerHandlers({ log: logger });
const signals = registerSignals({
  log: logger,
  shutdownHook: () => errors.removeHandlers(),
});

try {
  await runApplication();
} finally {
  signals.removeHandlers();
  errors.removeHandlers();
}
```

Install handlers only while the application is doing work.
Keep `--help` and `--version` read-only.
The template’s `--demo` shows setup and cleanup without running a long-lived application.

### Snowflake IDs

Create a generator with worker and process identities assigned by the deployment.
Keep IDs as decimal strings in JSON.

```js
import { createSnowflakeGenerator } from "@eliware/common";

const createId = createSnowflakeGenerator({ workerId: 3, processId: 7 });
const id = createId();
```

Give each active generator a unique worker and process pair.
Use deployment-assigned identities in production.
Snowflake IDs expose timing and identity information, so they are not secrets or credentials.

## Code and tests

| Location                          | Responsibility                                                            |
| --------------------------------- | ------------------------------------------------------------------------- |
| `bin/eliware-cli-template.mjs`    | Connect package metadata and dependencies to the command.                 |
| `src/arguments.mjs`               | Classify supported arguments.                                             |
| `src/cli.mjs`                     | Run the selected command.                                                 |
| `src/demo.mjs`                    | Demonstrate `@eliware/common` logging, paths, redaction, and ID creation. |
| `src/demo/output.mjs`             | Print the demo result lines.                                              |
| `src/runtime.mjs`                 | Manage process error and signal handlers.                                 |
| `src/runtime/cleanup.mjs`         | Remove registered handlers and report cleanup failures.                   |
| `src/runtime/rollback.mjs`        | Attach cleanup retries to setup failure errors.                           |
| `tests/cli.test.mjs`              | Check command behavior and the executable demo.                           |
| `tests/demo/output.test.mjs`      | Check demo result formatting.                                             |
| `tests/runtime.test.mjs`          | Check runtime setup and cleanup behavior.                                 |
| `tests/runtime/cleanup.test.mjs`  | Check handler removal failures.                                           |
| `tests/runtime/rollback.test.mjs` | Check setup rollback and retry behavior.                                  |

Run one focused test during development:

```text
npm test -- tests/cli.test.mjs
```

Run multiple focused tests:

```text
npm test -- tests/cli.test.mjs tests/runtime.test.mjs
```

Run focused tests for demo output and runtime failure handling:

```text
npm test -- tests/demo/output.test.mjs tests/runtime/cleanup.test.mjs tests/runtime/rollback.test.mjs
```

Run `npm test` for aggregate tests, lint, formatting, dependency, package, and profile checks.
The GitHub [CI workflow](../.github/workflows/ci.yaml) runs that command on Ubuntu Linux.

## Configuration

The starter does not read environment variables or configuration files.
The executable configures JSON logging in source code.
Package metadata describes build and publication configuration, not runtime configuration.
Document each configuration value if a derived application adds runtime options.

## Publishing

The [npm workflow](../.github/workflows/npm.yaml) runs for version tags matching `vMAJOR.MINOR.PATCH`.
It validates the package and requires the tag version to match `package.json.version`.
After validation, it publishes the package to npm with provenance.
Set the registry and publication policy before creating a release tag.
