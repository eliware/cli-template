import removeRegistrations from "./cleanup.mjs";

export default function rollbackSetup(error, errorHandlers) {
  try {
    errorHandlers.removeHandlers();
  } catch (cleanupError) {
    const registrations = [errorHandlers];
    if (typeof error?.registration?.removeHandlers === "function") {
      registrations.push(error.registration);
    }
    const retry = {
      removeHandlers() {
        removeRegistrations(
          registrations.map((registration) => () => registration.removeHandlers()),
          "Runtime setup cleanup failed again.",
          retry,
        );
      },
    };
    removeRegistrations([], "Runtime setup failed and error-handler cleanup also failed.", retry, {
      errors: [error, cleanupError],
      cause: error,
    });
  }
  throw error;
}
