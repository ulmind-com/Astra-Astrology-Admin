"use client";

import { useInfiniteQuery, type QueryKey } from "@tanstack/react-query";
import * as React from "react";

import type { CursorPage } from "@/lib/api/client";

/**
 * A list that loads one page at a time and grows when `loadMore` is called.
 *
 * Built on `useInfiniteQuery`, so invalidating `queryKey` (after a cancel, a
 * delete, a new item…) refetches every page already shown, exactly as it did
 * when the whole list came in one request. `getId` drops an item a later page
 * repeats: a list ordered by "last used" can move an item between pages while
 * someone scrolls.
 */
export function useCursorList<T>({
  queryKey,
  fetchPage,
  getId,
  enabled = true,
  refetchInterval,
  staleTime,
}: {
  queryKey: QueryKey;
  fetchPage: (cursor: string | null) => Promise<CursorPage<T>>;
  getId: (item: T) => string;
  enabled?: boolean;
  refetchInterval?: number | false;
  staleTime?: number;
}) {
  const query = useInfiniteQuery({
    queryKey,
    queryFn: ({ pageParam }) => fetchPage(pageParam),
    initialPageParam: null as string | null,
    getNextPageParam: (last) => (last.hasMore ? last.nextCursor : undefined),
    enabled,
    refetchInterval,
    staleTime,
  });

  const items = React.useMemo(() => {
    const seen = new Set<string>();
    const out: T[] = [];
    for (const page of query.data?.pages ?? []) {
      for (const item of page.items) {
        const id = getId(item);
        if (seen.has(id)) continue;
        seen.add(id);
        out.push(item);
      }
    }
    return out;
    // getId is expected to be stable in behaviour; the pages are what change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query.data]);

  const { fetchNextPage, hasNextPage, isFetchingNextPage } = query;
  const loadMore = React.useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) void fetchNextPage();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  return {
    items,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
    refetch: query.refetch,
    isRefetching: query.isRefetching && !isFetchingNextPage,
    hasMore: Boolean(hasNextPage),
    isLoadingMore: isFetchingNextPage,
    loadMore,
  };
}
