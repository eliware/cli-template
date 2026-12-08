import { createSnowflakeGenerator, path, redactValue, safeSerialize } from "@eliware/common";

export default function createCommonDemo({ importMeta, processObj, logger, now }) {
  const metadata = safeSerialize(
    redactValue(
      {
        sessionId: "template-session",
        token: "template-token",
        status: "ready",
      },
      { keys: ["sessionId", "token"] },
    ),
  );
  const structuredLogger = logger.child({ application: "eliware-cli-template" });
  structuredLogger.info("Eliware Common demo initialized", metadata);

  const snowflake = createSnowflakeGenerator({
    workerId: 1,
    processId: processObj.pid % 32,
    now,
    logger: structuredLogger,
  });

  return {
    snowflakeId: snowflake(),
    packagePath: path(importMeta, "..", "package.json"),
    metadata,
  };
}
