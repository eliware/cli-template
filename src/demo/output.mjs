export default function writeDemoOutput(demo, write) {
  write(`Snowflake ID: ${demo.snowflakeId}`);
  write(`Package path: ${demo.packagePath}`);
  write(`Redacted metadata: ${JSON.stringify(demo.metadata)}`);
}
