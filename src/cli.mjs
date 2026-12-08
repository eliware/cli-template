import parseArguments from "./arguments.mjs";
import reportUnknownArgument from "./errors.mjs";
import writeHelp from "./help.mjs";
import createCommonDemo from "./demo.mjs";

export default function runCli(
  args,
  { version, write = console.log, commonDemo = createCommonDemo, setupRuntime },
) {
  const parsed = parseArguments(args);
  if (parsed.type === "help") {
    writeHelp(write);
    return 0;
  }
  if (parsed.type === "version") {
    write(version);
    return 0;
  }
  if (parsed.type === "demo") {
    const runtime = setupRuntime?.();
    try {
      const demo = commonDemo();
      write(`Snowflake ID: ${demo.snowflakeId}`);
      write(`Package path: ${demo.packagePath}`);
      write(`Redacted metadata: ${JSON.stringify(demo.metadata)}`);
      return 0;
    } finally {
      runtime?.removeHandlers();
    }
  }

  reportUnknownArgument(parsed.argument, write);
  return 2;
}
