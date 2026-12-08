import { registerHandlers, registerSignals } from "@eliware/common";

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
    try {
      errorHandlers.removeHandlers();
    } catch (cleanupError) {
      throw new AggregateError(
        [error, cleanupError],
        "Runtime setup failed and error-handler cleanup also failed.",
        { cause: error },
      );
    }
    throw error;
  }

  return {
    errorHandlers,
    signalHandlers,
    removeHandlers() {
      signalHandlers.removeHandlers();
      errorHandlers.removeHandlers();
    },
  };
}
