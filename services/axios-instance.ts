import axios, {
  type AxiosError,
  type AxiosRequestConfig,
  type AxiosResponse,
  AxiosHeaders,
  type InternalAxiosRequestConfig
} from "axios";
import Cookies from "js-cookie";
import { decrypt, encrypt } from "@/services/encryption";

// Retrieve baseURL from environment variable
const baseURL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://api.golafly.com/api";

// Create an Axios instance
const axiosInstance = axios.create({
  baseURL: baseURL,
});

type RetryableRequestConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
};

const TOKEN_COOKIE_KEY = "quick-rooms:token";
const LEGACY_TOKEN_COOKIE_KEY = "quick-rooms%3Atoken";

function getDecryptedTokenFromCookie(): string | null {
  const encryptedToken =
    Cookies.get(TOKEN_COOKIE_KEY) ?? Cookies.get(LEGACY_TOKEN_COOKIE_KEY);
  if (!encryptedToken) return null;

  const decryptedToken = decrypt(encryptedToken);
  return typeof decryptedToken === "string" && decryptedToken.length > 0
    ? decryptedToken
    : null;
}

function clearAuthCookies() {
  Cookies.remove(TOKEN_COOKIE_KEY, { path: "/" });
  Cookies.remove(LEGACY_TOKEN_COOKIE_KEY, { path: "/" });
  Cookies.remove("quick-rooms:user", { path: "/" });
}
const isSecureCookie = typeof window !== "undefined"
  ? window.location.protocol === "https:"
  : process.env.NODE_ENV === "production";

// Optional: Add an interceptor to include authorization token in requests
axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const bearerToken = getDecryptedTokenFromCookie();

    if (bearerToken) {
      // Check if headers is defined, if not initialize it as an instance of AxiosHeaders
      config.headers = config.headers || new AxiosHeaders();

      // Set Authorization header
      config.headers.set("Authorization", `Bearer ${bearerToken}`);
    }

    return config;
  }
);

async function refreshAuthToken(): Promise<string | null> {
  const currentToken = getDecryptedTokenFromCookie();
  if (!currentToken) {
    return null;
  }

  const refreshEndpoints = ["/v1/auth/refresh", "/v1/auth/admin/refresh"];

  try {
    for (const endpoint of refreshEndpoints) {
      try {
        const response = await axios.post<{
          success: boolean;
          data: { token: string };
        }>(
          `${baseURL}${endpoint}`,
          {},
          {
            headers: {
              Accept: "application/json",
              Authorization: `Bearer ${currentToken}`,
            },
          },
        );

        const nextToken = response.data?.data?.token;
        if (!nextToken) continue;

        Cookies.set(TOKEN_COOKIE_KEY, encrypt(nextToken), {
          path: "/",
          secure: isSecureCookie,
          sameSite: "strict",
        });

        return nextToken;
      } catch {
        continue;
      }
    }

    return null;
  }
  catch {
    return null;
  }
}

// Interceptor for handling errors globally
axiosInstance.interceptors.response.use(
  (response) => {
    // Check if the response body contains a 401 status_code
    if (response?.data?.status_code === 401) {
      // Cookies.remove("quick-rooms:token");
      // Cookies.remove("quick-rooms:user");
      // Cookies.remove("quick-rooms:hotelId");
      // Cookies.remove("quick-rooms:organizationId");
      // window.location.href = "/";
      return Promise.reject(new Error("Token has expired"));
    }

    return response;
  },
  async (error: AxiosError) => {
    const originalRequest = error.config as RetryableRequestConfig | undefined;
    const status = error?.response?.status;
    const shouldLogError =
      typeof window !== "undefined" || process.env.NODE_ENV !== "production";
    if (shouldLogError) {
      console.error("Error status:", error);
    }

    if (status === 401 && originalRequest && !originalRequest._retry) {
      originalRequest._retry = true;
      const refreshedToken = await refreshAuthToken();

      if (refreshedToken) {
        originalRequest.headers = originalRequest.headers || new AxiosHeaders();
        originalRequest.headers.set("Authorization", `Bearer ${refreshedToken}`);
        return axiosInstance(originalRequest as AxiosRequestConfig) as Promise<AxiosResponse>;
      }

      clearAuthCookies();
    }

    if (status === 413) {
      error.message =
        "Content too large. Please reduce the file size and try again.";
    }

    if ((status === 401 || status === 500) && typeof window !== "undefined") {
      if (status === 401) {
        clearAuthCookies();
      }
    } else if (shouldLogError) {
      // For other errors, log and propagate the message
      console.error("An error occurred:", error?.message);
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
