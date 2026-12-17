import {useEffect, useState} from "react";
import {type ApiError, PAGE_SIZE} from "./api.ts";

export const usePagedList = <T>(load: (page: number) => Promise<T[]>) => {
    const [page, setPage] = useState(1);
    const [pages, setPages] = useState<Record<number, T[]>>({});
    const [error, setError] = useState("");
    const [retry, setRetry] = useState(0);

    useEffect(() => {
        load(page)
            .then((items) => setPages((current) => ({...current, [page]: items})))
            .catch((e: ApiError) => setError(e.message));
    }, [load, page, retry]);

    return {
        items: Object.values(pages).flat(),
        error,
        loading: !pages[page] && !error,
        hasMore: pages[page]?.length === PAGE_SIZE,
        loadMore: () => setPage(page + 1),
        retry: () => {
            setError("");
            setRetry(retry + 1);
        },
        update: (change: (item: T) => T) => setPages((current) =>
            Object.fromEntries(Object.entries(current).map(([key, items]) => [key, items.map(change)]))),
    };
};
