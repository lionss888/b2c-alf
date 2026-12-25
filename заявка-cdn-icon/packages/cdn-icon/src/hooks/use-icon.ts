import { useEffect, useState } from 'react';
import { useSyncExternalStore } from 'use-sync-external-store/shim';

import { hasOwnProperty, noop } from '@alfalab/core-components-shared';

import { sanitizeSvgMarkup } from '../sanitize-svg';

type Listener = () => void;

export enum LoadingStatus {
    INITIAL,
    SUCCESS,
    FAILURE,
}

// Кэшируем загруженные иконки, чтобы предотвратить их повторную загрузку при каждом монтировании
let cache: Record<string, string | undefined> = {};
let listeners: Listener[] = [];

const iconsStore = {
    set(url: string, icon: string) {
        cache = { ...cache, [url]: icon };

        listeners.forEach((listener) => {
            listener();
        });
    },
    has(url: string) {
        return hasOwnProperty(cache, url);
    },
    subscribe(listener: Listener) {
        listeners = [...listeners, listener];

        return () => {
            listeners = listeners.filter((l) => l !== listener);
        };
    },
    getSnapshot() {
        return cache;
    },
};

const isSuccessStatus = (status: number): boolean => status >= 200 && status < 300;

export function useIcon(
    name: string,
    baseUrl: string,
): [icon: string | undefined, status: LoadingStatus] {
    const icons = useSyncExternalStore(
        iconsStore.subscribe,
        iconsStore.getSnapshot,
        iconsStore.getSnapshot,
    );
    const [loadingStatus, setLoadingStatus] = useState(LoadingStatus.INITIAL);
    const trimName = name.trim();

    /**
     * Не строим URL для пустых имён и имён без букв/цифр (пробелы, только символы '-', '_', '.' и т.п.),
     * чтобы не делать лишний запрос. Примеры: '---' → null, '___' → null, 'icon-name' → URL.
     */
    const url = trimName && /[a-z0-9]/i.test(trimName) ? `${baseUrl}/${trimName}.svg` : null;

    useEffect(() => {
        if (url) {
            if (iconsStore.has(url)) {
                setLoadingStatus(LoadingStatus.SUCCESS);

                return noop;
            }

            setLoadingStatus(LoadingStatus.INITIAL);

            const xhr = new XMLHttpRequest();

            xhr.open('GET', url);
            xhr.send();
            xhr.onload = function onload() {
                if (!isSuccessStatus(xhr.status)) {
                    setLoadingStatus(LoadingStatus.FAILURE);

                    return;
                }

                const sanitizedIcon =
                    typeof xhr.response === 'string' ? sanitizeSvgMarkup(xhr.response) : null;

                if (!sanitizedIcon) {
                    setLoadingStatus(LoadingStatus.FAILURE);

                    return;
                }

                iconsStore.set(url, sanitizedIcon);
                setLoadingStatus(LoadingStatus.SUCCESS);
            };

            xhr.onerror = function onError() {
                setLoadingStatus(LoadingStatus.FAILURE);
            };

            return () => xhr.abort();
        }

        setLoadingStatus(LoadingStatus.INITIAL);

        return noop;
    }, [url, baseUrl, trimName]);

    const cachedIcon = url ? icons[url] : undefined;
    const sanitizedCachedIcon = cachedIcon ? sanitizeSvgMarkup(cachedIcon) : undefined;

    return [sanitizedCachedIcon ?? undefined, loadingStatus];
}
