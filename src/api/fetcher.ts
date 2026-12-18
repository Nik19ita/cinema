export type FetcherRequest<TRequest> = {
  path: string;
  method: "GET" | "POST" | "DELETE";
  searchParams?: Record<string, string | number | undefined>;
  body?: TRequest;
};

const createUrl = (
  path: string,
  searchParams?: FetcherRequest<void>["searchParams"],
): string => {
  const baseUrl = import.meta.env?.VITE_API_BASE_URL;
  if (!baseUrl && typeof window !== "undefined") {
    throw new Error("VITE_API_BASE_URL is not configured");
  }

  const params = new URLSearchParams();
  Object.entries(searchParams ?? {}).forEach(([key, value]) => {
    if (value !== undefined) params.set(key, String(value));
  });

  const queryString = params.toString();
  return `${baseUrl ?? ""}${path}${queryString ? `?${queryString}` : ""}`;
};

export async function fetcher<TRequest, TResponse>({
  path,
  method,
  searchParams,
  body,
}: FetcherRequest<TRequest>): Promise<TResponse | undefined> {
  const url = createUrl(path, searchParams);

  const response = await fetch(url, {
    method,
    headers:
      body === undefined ? undefined : { "Content-Type": "application/json" },
    credentials: "include",
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const responseBody = await response.text();
  if (!response.ok) {
    throw new Error(
      `HTTP ${response.status}: ${responseBody || response.statusText}`,
    );
  }

  const data = responseBody ? JSON.parse(responseBody) : undefined;
  if (
    data &&
    typeof data === "object" &&
    typeof data.name === "string" &&
    data.name.endsWith("Error")
  ) {
    throw new Error(
      `${data.name}${typeof data.code === "string" ? `: ${data.code}` : ""}`,
    );
  }

  return data;
}
