import { registerHandlers, registerSignals } from "@eliware/common";
import removeRegistrations from "./runtime/cleanup.mjs";
import rollbackSetup from "./runtime/rollback.mjs";

export default function setupRuntime({ processObj, logger }) {
  const errorHandlers = registerHandlers({ processObj, log: logger });
  let signalHandlers;
  try {
    signalHandlers = registerSignals({
      processObj,
      log: logger,
      shutdownHook: () => {
        errorHandlers.removeHandlers();
      },
    });
  } catch (error) {
    rollbackSetup(error, errorHandlers);
  }

  const runtime = {
    errorHandlers,
    signalHandlers,
    removeHandlers() {
      removeRegistrations(
        [() => signalHandlers.removeHandlers(), () => errorHandlers.removeHandlers()],
        "Runtime cleanup failed.",
        runtime,
      );
    },
  };
  return runtime;
}
