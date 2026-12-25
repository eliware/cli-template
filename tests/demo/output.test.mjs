import { expect, jest, test } from "@jest/globals";
import writeDemoOutput from "../../src/demo/output.mjs";

test("writes each demo result line", () => {
  const write = jest.fn();

  writeDemoOutput(
    {
      snowflakeId: "123",
      packagePath: "/workspace/package.json",
      metadata: { sessionId: "[REDACTED]", status: "ready" },
    },
    write,
  );

  expect(write.mock.calls).toEqual([
    ["Snowflake ID: 123"],
    ["Package path: /workspace/package.json"],
    ['Redacted metadata: {"sessionId":"[REDACTED]","status":"ready"}'],
  ]);
});
