/* eslint-disable @typescript-eslint/no-explicit-any */

/**
 * Extracts a user-friendly error message from various error formats.
 * Handles Laravel validation errors, Axios errors, and generic errors.
 * 
 * Backend error format examples:
 * - { message: "The details.position field is required. (and 1 more error)", errors: { "details.position": ["..."], "details.age_range": ["..."] } }
 * - { message: "Validation failed", errors: { email: ["The email has already been taken."] } }
 * - { error: "Something went wrong" }
 * - "Plain string error"
 */
export function getErrorMessage(error: unknown, fallback = "An error occurred"): string {
  if (!error) return fallback;

  // Handle string errors
  if (typeof error === "string") return error;

  const err = error as any;

  // Get the response data (for Axios errors)
  const responseData = err.response?.data;

  if (responseData) {
    // Handle Laravel validation errors with field-level details
    if (responseData.errors && typeof responseData.errors === "object") {
      const errorMessages: string[] = [];
      
      for (const [field, messages] of Object.entries(responseData.errors)) {
        if (Array.isArray(messages)) {
          // Clean up field names (e.g., "details.position" -> "Position")
          const cleanField = formatFieldName(field);
          messages.forEach((msg: string) => {
            // If the message already contains the field name, use it as is
            // Otherwise, prefix with the field name
            if (msg.toLowerCase().includes(field.toLowerCase()) || msg.toLowerCase().includes(cleanField.toLowerCase())) {
              errorMessages.push(msg);
            } else {
              errorMessages.push(`${cleanField}: ${msg}`);
            }
          });
        }
      }
      
      if (errorMessages.length > 0) {
        // Return all error messages joined
        return errorMessages.join("\n");
      }
    }

    // Handle simple message response
    if (responseData.message && typeof responseData.message === "string") {
      return responseData.message;
    }

    // Handle error field
    if (responseData.error && typeof responseData.error === "string") {
      return responseData.error;
    }
  }

  // Handle direct error message
  if (err.message && typeof err.message === "string") {
    // Don't show generic axios errors like "Request failed with status code 422"
    if (err.message.startsWith("Request failed with status code")) {
      return responseData?.message || fallback;
    }
    return err.message;
  }

  return fallback;
}

/**
 * Formats a field name for display.
 * Converts "details.position" to "Position", "age_range" to "Age Range", etc.
 */
function formatFieldName(field: string): string {
  // Remove common prefixes
  let cleanField = field
    .replace(/^details\./, "")
    .replace(/^data\./, "")
    .replace(/^payload\./, "");
  
  // Convert snake_case to Title Case
  cleanField = cleanField
    .split(/[._]/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
  
  return cleanField;
}

/**
 * Returns all field-level errors as an object for form field highlighting.
 * Useful when you want to show errors next to specific form fields.
 */
export function getFieldErrors(error: unknown): Record<string, string[]> {
  if (!error) return {};

  const err = error as any;
  const responseData = err.response?.data;

  if (responseData?.errors && typeof responseData.errors === "object") {
    return responseData.errors;
  }

  return {};
}

/**
 * Checks if the error is a validation error (422 status).
 */
export function isValidationError(error: unknown): boolean {
  const err = error as any;
  return err.response?.status === 422;
}
