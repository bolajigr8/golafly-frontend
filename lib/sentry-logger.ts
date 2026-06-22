import * as Sentry from "@sentry/browser";

/**
 * Capture form errors with context
 */
export const captureFormError = (error: unknown, formName: string, formData: object) => {
  Sentry.withScope((scope) => {
    scope.setTag("form_name", formName);
    
    const sanitizedData = { ...formData } as Record<string, unknown>;
    if ("password" in sanitizedData) sanitizedData.password = "[MASKED]";
    
    scope.setContext("form_data", sanitizedData);
    
    if (error && typeof error === "object" && "response" in error) {
      const axiosError = error as { response?: { status?: number; data?: unknown } };
      if (axiosError.response) {
        scope.setContext("backend_response", {
          status: axiosError.response.status,
          data: axiosError.response.data,
        });
        scope.setTag("backend_status", String(axiosError.response.status));
      }
    }
    
    Sentry.captureException(error);
  });
};

/**
 * Identify a user in Sentry
 */
export const identifyUser = (user: { id: string | number; email: string; name?: string }) => {
  Sentry.setUser({
    id: String(user.id),
    email: user.email,
    username: user.name,
  });
};
