# Release Notes

## 26.0.0 — 2026-12-25

### Changed

- Update `@eliware/common` and `@eliware/test` to version 26.0.0.
- Clarify that Enterprise Linux is the only supported platform and expand CLI guidance.
- Use lowercase eliware project names in CLI help, demo output, and documentation.
- Remove the retired `dev` target and keep push and `v*` tag events notification-only.

## 24.0.0 — 2026-12-20

### Changed

- Update `@eliware/common` and `@eliware/test` to version 24.0.0.

## 23.0.0 — 2026-12-19

### Changed

- Update `@eliware/common` and `@eliware/test` to version 23.0.0.

## 22.0.0 — 2026-12-19

### Changed

- Update `@eliware/common` and `@eliware/test` to version 22.0.0.

## 21.0.0 — 2026-12-19

### Changed

- Update `@eliware/common` and `@eliware/test` to version 21.0.0.

## 20.1.0 — 2026-12-17

### Changed

- Update `@eliware/common` to version 20.1.0.

## 19.2.0 — 2026-12-16

### Changed

- Update the `@eliware/common` runtime dependency to version 19.2.0.

## 19.0.0 — 2026-12-12

### Changed

- Update the package description and keywords for accurate npm listings.
- Upgrade the `@eliware/common` runtime dependency to version 19.0.0.

### Fixed

- Remove error handlers after signal-handler removal fails.
- Expose a retry registration when setup or cleanup leaves handlers attached.

## 17.0.0 — 2026-12-08

### Added

- Add `@eliware/common` as a runtime dependency.
- Add `--demo` to show redaction, structured injectable logging, ESM paths, process errors, signals, and Snowflake IDs.

### Changed

- Update package description and keywords to match the `@eliware/common` reference features.
- Expand the CLI guide with command behavior, runtime lifecycle, API examples, testing, and npm publishing.
- Include only `.env.example` files as environment examples.

### Fixed

- Keep process handlers off for help, version, and invalid-argument commands.
- Remove runtime handlers after the demo and exit after signal cleanup.
- Remove error handlers if signal-handler setup fails.

### Migration

- Convert application modules to single default exports and update their imports.

## 15.0.1 — 2026-10-26

### Changed

- Update the package version to 15.0.1.
- Upgrade @eliware/test to version 15.0.1 and refresh its dependencies.

## 15.0.0 — 2026-10-24

### Changed

- Align package metadata, repository guidance, CLI documentation, and specifications with eliware test v15.
- Upgrade @eliware/test to version 15 and refresh its dependencies.
- Remove @eliware/common because maintained code does not import it.
- Split CLI argument parsing, help output, and error reporting into focused modules with dedicated tests.
- Write unsupported argument errors through the CLI output and return exit code 2.
- Update the CLI guide with template setup callouts, command behavior, release limits, and validation steps.
- Mark the guide for replacement with end-user documentation after scaffolding.
- Add an npm install command placeholder and instructions for private or unpublished packages.
- Replace the legacy publish workflow with the canonical npm workflow and verify release tags against package versions.
- Update CI to use checkout v7 and fetch full Git history for release checks.
- Align GitHub and `@eliware/knit` workflows with shared deployment commands.
- Add focused test commands and document final aggregate validation.
- Add package files and metadata required for npm package validation.

## 12.0.0 — 2026-10-12

### Changed

- Align package metadata, documentation, and validation with v12 conventions.
- Update shared packages and npm publication workflows.
- Document commands, arguments, defaults, errors, exit codes, and package contents.
- State that package files do not prove registry availability.

## 11.0.0 — 2026-10-03

### Changed

- Align repository metadata, documentation, specifications, and workflows with the v11 conventions.
