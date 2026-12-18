import {
  QueryKey,
  UseMutationOptions,
  useMutation,
} from "@tanstack/react-query";
import { FetcherRequest, fetcher } from "@/api/fetcher";
import { queryClient } from "@/api/queryClient";

type ApiMutationOptions<TRequest, TResponse, TVariables> = Pick<
  UseMutationOptions<TResponse | undefined, Error, TVariables>,
  "onSuccess" | "onSettled"
> & {
  path: string | ((variables: TVariables) => string);
  method: FetcherRequest<TRequest>["method"];
  body?: (variables: TVariables) => TRequest;
  invalidateQueryKeys?: QueryKey[];
};

const useApiMutation = <TRequest, TResponse, TVariables = TRequest>({
  path,
  method,
  body,
  invalidateQueryKeys = [],
  onSuccess,
  onSettled,
}: ApiMutationOptions<TRequest, TResponse, TVariables>) =>
  useMutation<TResponse | undefined, Error, TVariables>(
    {
      mutationFn: (variables) =>
        fetcher<TRequest, TResponse>({
          path: typeof path === "function" ? path(variables) : path,
          method,
          body: body?.(variables),
        }),
      onSuccess: async (...args) => {
        await Promise.all(
          invalidateQueryKeys.map((queryKey) =>
            queryClient.invalidateQueries({ queryKey }),
          ),
        );
        await onSuccess?.(...args);
      },
      onSettled,
    },
    queryClient,
  );

export default useApiMutation;
