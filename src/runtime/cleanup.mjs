function createCleanupError(errors, message, registration, cause = errors[0]) {
  const error = new AggregateError(errors, message, { cause });
  error.registration = registration;
  return error;
}

export default function removeRegistrations(
  registrations,
  message,
  registration,
  { errors: priorErrors = [], cause } = {},
) {
  const errors = [...priorErrors];
  for (const removeHandlers of registrations) {
    try {
      removeHandlers();
    } catch (error) {
      errors.push(error);
    }
  }
  if (errors.length === 1) throw createCleanupError(errors, message, registration, cause);
  if (errors.length > 1) throw createCleanupError(errors, message, registration, cause);
}
