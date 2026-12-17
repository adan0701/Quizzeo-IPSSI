import {useEffect, useState} from "react";
import {type ApiError, getAdminData, type IAdminData, PAGE_SIZE} from "./api.ts";

export const useAdminData = <T extends { id: number, is_active: boolean }>(select: (data: IAdminData) => T[]) => {
    const [page, setPage] = useState(1);
    const [pages, setPages] = useState<Record<number, IAdminData>>({});
    const [access, setAccess] = useState<Record<number, boolean>>({});
    const [error, setError] = useState("");
    const [retry, setRetry] = useState(0);

    useEffect(() => {
        getAdminData(page)
            .then((data) => setPages((current) => ({...current, [page]: data})))
            .catch((e: ApiError) => setError(e.message));
    }, [page, retry]);

    const items = Object.values(pages).flatMap(select);

    return {
        items,
        stats: pages[1]?.stats,
        error,
        loading: !pages[page] && !error,
        hasMore: !!pages[page] && select(pages[page]).length === PAGE_SIZE,
        loadMore: () => setPage(page + 1),
        retry: () => {
            setError("");
            setRetry(retry + 1);
        },
        isActive: (item: T) => access[item.id] ?? item.is_active,
        setActive: (id: number, isActive: boolean) => setAccess((current) => ({...current, [id]: isActive})),
    };
};
