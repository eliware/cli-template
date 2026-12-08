export default function writeHelp(write) {
  write("Usage: eliware-cli-template [--help | --version | --demo]");
  write("Print command help or the package version.");
  write("--help     Print this help.");
  write("--version  Print the package version.");
  write("--demo     Demonstrate Eliware Common utilities.");
  write("No arguments print this help.");
  write("Use --help, --version, or --demo as the only argument.");
  write("Other arguments log an error and set exit code 2.");
}
