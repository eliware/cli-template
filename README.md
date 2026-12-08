# [![eliware.org](https://eliware.org/logos/brand.png)](https://discord.gg/M6aTR9eTwN)

## @eliware/cli-template [![npm](https://img.shields.io/npm/v/@eliware/cli-template)](https://www.npmjs.com/package/@eliware/cli-template) [![License](https://img.shields.io/github/license/eliware/cli-template)](https://github.com/eliware/cli-template/blob/main/LICENSE) [![CI](https://github.com/eliware/cli-template/actions/workflows/ci.yaml/badge.svg)](https://github.com/eliware/cli-template/actions/workflows/ci.yaml)

A Node.js CLI template with Eliware Common reference setup for redaction, structured logging, ESM paths, process errors, signals, and Snowflake IDs.

## Table of Contents

- [Features](#features)
- [Requirements](#requirements)
- [Setup](#setup)
- [Usage](#usage)
- [Development](#development)
- [Testing](#testing)
- [Troubleshooting](#troubleshooting)
- [Security](#security)
- [Configuration](#configuration)
- [Commands](#commands)
- [Exit codes](#exit-codes)
- [Support](#support)
- [Links](#links)
- [License](#license)

## Features

This template starts Node.js command-line applications and demonstrates structured redaction, injectable logging, ESM-friendly paths, uncaught process error handlers, signal cleanup, and Snowflake IDs.

## Requirements

Use Node.js 26 or later and npm 12 or later for repository validation.

## Setup

Create a repository from this template. Replace the template name, description, URLs, keywords, and sample content.
Run `npm ci` from the repository root.

## Usage

Follow this README and the [CLI guide](docs/cli-guide.md). Browse the [documentation index](docs/README.md) and [release notes](RELEASE_NOTES.md).

## Development

Read [AGENTS.md](AGENTS.md) and [the specifications index](specs/README.md) before you change files.
Keep documents and records in the repository that owns them.

## Testing

Run `npm test` before handoff. It runs the repository checks through `eliware-test`.

## Troubleshooting

If the command returns exit code 2, remove unsupported arguments.
Run `node bin/eliware-cli-template.mjs --help` from the repository root for supported arguments.

## Security

Keep credentials, secrets, private data, and runtime state out of Git.
Use only approved secret stores for secret values.

## Configuration

The starter has no runtime settings. It does not read environment variables or configuration files.
Its JSON logger settings are defined in the executable as reference code.

## Commands

From the repository root, run `node bin/eliware-cli-template.mjs --help`, `node bin/eliware-cli-template.mjs --version`, or `node bin/eliware-cli-template.mjs --demo`.
After installing or linking the package, use the `eliware-cli-template` command with the same options. No arguments print usage.
Use one option at a time. Unsupported arguments print an error and return exit code 2.

## Exit codes

| Code | Meaning                                       |
| ---- | --------------------------------------------- |
| `0`  | Help, version, usage, or demo completed.      |
| `2`  | The command received an unsupported argument. |

## Support

For help, questions, or to chat with the author and community, visit:

[![Discord](https://eliware.org/logos/discord_96.png)](https://discord.gg/M6aTR9eTwN)[![eliware.org](https://eliware.org/logos/eliware_96.png)](https://discord.gg/M6aTR9eTwN)

**[eliware.org on Discord](https://discord.gg/M6aTR9eTwN)**

## Links

- [Home Page](https://eliware.org)
- [GitHub Org](https://github.com/eliware)
- [GitHub Repo](https://github.com/eliware/cli-template)
- [Bug Reports](https://github.com/eliware/cli-template/issues)
- [npm](https://www.npmjs.com/package/@eliware/cli-template)
- [Discord](https://discord.gg/M6aTR9eTwN)

## License

[MIT © Eliware](LICENSE)
