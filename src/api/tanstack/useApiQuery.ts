import { QueryKey, UseQueryOptions, useQuery } from "@tanstack/react-query";
import { fetcher, FetcherRequest } from "@/api/fetcher";
import { queryClient } from "@/api/queryClient";

type ApiQueryOptions<TResponse> = Omit<
  UseQueryOptions<TResponse, Error, TResponse, QueryKey>,
  "queryFn" | "queryKey"
> & {
  queryKey: QueryKey;
  path: string;
  searchParams?: FetcherRequest<void>["searchParams"];
};

const useApiQuery = <TResponse>({
  queryKey,
  path,
  searchParams,
  ...options
}: ApiQueryOptions<TResponse>) =>
  useQuery(
    {
      ...options,
      queryKey,
      queryFn: async () => {
        const data = await fetcher<void, TResponse>({
          path,
          method: "GET",
          searchParams,
        });
        if (data === undefined) {
          throw new Error("Empty API response");
        }
        return data;
      },
    },
    queryClient,
  );

export default useApiQuery;
