import React from 'react';
import { render, waitFor } from '@testing-library/react';

import { CDNIcon } from './index';
import * as useIconModule from './hooks/use-icon';

describe('CDNIcon', () => {
    /*
     * TODO падает на гитхабе
     * it('should use the `name` prop and becomes a svg', async () => {
     *     const { container } = render(<CDNIcon name='glyph_debt_m' />);
     *     await waitFor(() => expect(container.querySelector('svg')).not.toBe(null));
     * });
     */

    it('should pass an invalid value to the `name` prop', async () => {
        const { container } = render(<CDNIcon name='fake-fake-fake' />);
        await waitFor(() => {
            const span = container.querySelector('span');
            expect(span).toBeInTheDocument();
            expect(span).toBeEmptyDOMElement();
        });
    });

    it('should use the `color` prop', async () => {
        const color = '#ccc';
        const { container } = render(<CDNIcon name='glyph_debt_m' color={color} />);
        await waitFor(() => expect(container.firstElementChild).toHaveStyle(`color: ${color}`));
    });

    it('should use `className` prop', () => {
        const className = 'class';

        const { container } = render(<CDNIcon name='name' className={className} />);

        expect(container.firstElementChild).toHaveClass('class');
    });

    it('should render fallback node if loading failed', async () => {
        jest.spyOn(useIconModule, 'useIcon').mockReturnValue([
            undefined,
            useIconModule.LoadingStatus.FAILURE,
        ]);

        const fallbackText = 'fallback-node';
        const { container } = render(
            <CDNIcon name='fake' fallback={<span>{fallbackText}</span>} />,
        );

        await waitFor(() => {
            const span = container.querySelector('span');
            expect(span).toBeInTheDocument();
            expect(span).toHaveTextContent(fallbackText);
        });
    });

    it('should call onError if loading failed', async () => {
        jest.spyOn(useIconModule, 'useIcon').mockReturnValue([
            undefined,
            useIconModule.LoadingStatus.FAILURE,
        ]);

        const onError = jest.fn();
        render(<CDNIcon name='fake' onError={onError} />);

        await waitFor(() => {
            expect(onError).toHaveBeenCalled();
        });
    });

    it('should render fallback and call onError if both provided', async () => {
        jest.spyOn(useIconModule, 'useIcon').mockReturnValue([
            undefined,
            useIconModule.LoadingStatus.FAILURE,
        ]);

        const onError = jest.fn();
        const fallbackText = 'fallback-node';

        render(<CDNIcon name='fake' onError={onError} fallback={<span>{fallbackText}</span>} />);

        await waitFor(() => {
            expect(onError).toHaveBeenCalled();
        });
    });

    it('вставляет только очищенную SVG-разметку', async () => {
        jest.spyOn(useIconModule, 'useIcon').mockReturnValue([
            '<svg xmlns="http://www.w3.org/2000/svg" onload="alert(1)"><path d="M1 1h2"/></svg>',
            useIconModule.LoadingStatus.SUCCESS,
        ]);

        const { container } = render(<CDNIcon name='glyph_safe_m' />);

        await waitFor(() => {
            expect(container.querySelector('path')).not.toBeNull();
        });

        expect(container.innerHTML).not.toContain('onload');
        expect(container.innerHTML).not.toContain('alert(1)');
    });

    it('считает опасную разметку ошибкой загрузки', async () => {
        jest.spyOn(useIconModule, 'useIcon').mockReturnValue([
            '<html><body>nope</body></html>',
            useIconModule.LoadingStatus.SUCCESS,
        ]);

        const onError = jest.fn();
        const { container } = render(
            <CDNIcon name='glyph_html_m' fallback={<span>fallback-node</span>} onError={onError} />,
        );

        await waitFor(() => {
            expect(onError).toHaveBeenCalled();
        });

        expect(container).toHaveTextContent('fallback-node');
        expect(container.querySelector('svg')).toBeNull();
    });
});
