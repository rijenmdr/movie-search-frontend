const TITLES: Record<number, string> = {
  400: "Invalid request",
  404: "Not found",
  503: "Service unavailable",
};

export function handleError(status: number, detail: string): Response {
  return Response.json(
    { type: "about:blank", title: TITLES[status] ?? "Error", status, detail },
    {
      status,
      headers: {
        "Content-Type": "application/problem+json",
      },
    },
  );
}
