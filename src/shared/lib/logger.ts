// The only place the app writes to the console. Silent in release builds.
export const logger = {
  warn(message: string, context: Record<string, unknown> = {}) {
    if (__DEV__) console.warn(message, context);
  },
};
