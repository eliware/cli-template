import { registerHandlers, registerSignals } from "@eliware/common";

export default function setupRuntime({ processObj, logger }) {
  const errorHandlers = registerHandlers({ processObj, log: logger });
  const signalHandlers = registerSignals({
    processObj,
    log: logger,
    shutdownHook: () => {
      errorHandlers.removeHandlers();
    },
  });

  return {
    errorHandlers,
    signalHandlers,
    removeHandlers() {
      signalHandlers.removeHandlers();
      errorHandlers.removeHandlers();
    },
  };
}
