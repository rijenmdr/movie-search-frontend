import { ApiError } from "~/lib/api";

export interface ErrorDescription {
  title: string;
  message: string;
  retryable: boolean;
}

export function describeError(error: unknown, subject: string): ErrorDescription {
  if (error instanceof ApiError) {
    const { status, detail } = error;

    if (status === 429) {
      return {
        title: "Too many requests",
        message: `We're getting a lot of traffic. Wait a moment, then try loading ${subject} again.`,
        retryable: true,
      };
    }
    if (status === 404) {
      return {
        title: "Not found",
        message: `We couldn't find ${subject}. It may have been removed.`,
        retryable: false,
      };
    }
    if (status >= 400 && status < 500 && status !== 408) {
      return {
        title: "We couldn't process that request",
        message:
          detail ?? `The request for ${subject} wasn't valid. Check your input and try again.`,
        retryable: false,
      };
    }
    if (status >= 500) {
      return {
        title: "The movie service is having trouble",
        message: `We couldn't load ${subject} right now. This is usually temporary, so please try again.`,
        retryable: true,
      };
    }
  }

  return {
    title: "Couldn't reach the movie service",
    message: `We couldn't load ${subject}. Check your connection and try again.`,
    retryable: true,
  };
}
