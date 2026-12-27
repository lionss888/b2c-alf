import { renderHook, waitFor } from '@testing-library/react';

import { LoadingStatus, useIcon } from './use-icon';

type FakeXhr = {
    status: number;
    response: string;
    open: jest.Mock;
    send: jest.Mock;
    abort: jest.Mock;
    onload: (() => void) | null;
    onerror: (() => void) | null;
};

const createFakeXhr = (status: number, response: string): FakeXhr => {
    const xhr: FakeXhr = {
        status,
        response,
        open: jest.fn(),
        send: jest.fn(() => {
            queueMicrotask(() => {
                xhr.onload?.();
            });
        }),
        abort: jest.fn(),
        onload: null,
        onerror: null,
    };

    return xhr;
};

describe('useIcon', () => {
    const originalXmlHttpRequest = window.XMLHttpRequest;

    afterEach(() => {
        window.XMLHttpRequest = originalXmlHttpRequest;
    });

    const mockXmlHttpRequest = (xhr: FakeXhr): void => {
        window.XMLHttpRequest = jest.fn(() => xhr) as unknown as typeof XMLHttpRequest;
    };

    it('stores sanitized svg after a successful response', async () => {
        mockXmlHttpRequest(
            createFakeXhr(
                200,
                '<svg xmlns="http://www.w3.org/2000/svg" onload="alert(1)"><path d="M1 1h2"/></svg>',
            ),
        );

        const { result } = renderHook(() => useIcon('glyph_safe_m', 'https://cdn.example/icons'));

        await waitFor(() => {
            expect(result.current[1]).toBe(LoadingStatus.SUCCESS);
        });

        expect(result.current[0]).toContain('<path');
        expect(result.current[0]).not.toContain('onload');
    });

    it('fails when the http status is not successful', async () => {
        mockXmlHttpRequest(createFakeXhr(404, '<svg xmlns="http://www.w3.org/2000/svg"></svg>'));

        const { result } = renderHook(() => useIcon('glyph_missing_m', 'https://cdn.example/icons'));

        await waitFor(() => {
            expect(result.current[1]).toBe(LoadingStatus.FAILURE);
        });

        expect(result.current[0]).toBeUndefined();
    });

    it('fails when the payload is not a safe svg', async () => {
        mockXmlHttpRequest(createFakeXhr(200, '<html><body>nope</body></html>'));

        const { result } = renderHook(() => useIcon('glyph_html_m', 'https://cdn.example/icons'));

        await waitFor(() => {
            expect(result.current[1]).toBe(LoadingStatus.FAILURE);
        });
    });
});
