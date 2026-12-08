import { expect, jest, test } from "@jest/globals";
import createCommonDemo from "../src/demo.mjs";

test("demonstrates redaction, logging, paths, and Snowflake generation", () => {
  const child = {
    debug: jest.fn(),
    error: jest.fn(),
    info: jest.fn(),
    warn: jest.fn(),
  };
  const logger = {
    child: jest.fn(() => child),
    debug: jest.fn(),
    error: jest.fn(),
    info: jest.fn(),
    warn: jest.fn(),
  };

  const demo = createCommonDemo({
    importMeta: import.meta,
    processObj: { pid: 33 },
    logger,
    now: () => 365662380001,
  });

  expect(demo.metadata).toEqual({
    sessionId: "[REDACTED]",
    token: "[REDACTED]",
    status: "ready",
  });
  expect(demo.snowflakeId).toBe("4329472");
  expect(demo.packagePath).toMatch(/package\.json$/u);
  expect(logger.child).toHaveBeenCalledWith({
    application: "eliware-cli-template",
  });
  expect(child.info).toHaveBeenCalledWith("Eliware Common demo initialized", demo.metadata);
});
