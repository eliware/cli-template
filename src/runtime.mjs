import { registerHandlers, registerSignals } from "@eliware/common";

export default function setupRuntime({ processObj, logger }) {
  const errorHandlers = registerHandlers({ processObj, log: logger });
  const signalHandlers = registerSignals({
    processObj,
    log: logger,
    exit: false,
    shutdownHook: () => {
      errorHandlers.removeHandlers();
    },
  });

  return { errorHandlers, signalHandlers };
}
