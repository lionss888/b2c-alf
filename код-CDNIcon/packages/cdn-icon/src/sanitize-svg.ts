const ALLOWED_ELEMENTS = new Set([
    'svg',
    'g',
    'path',
    'circle',
    'ellipse',
    'rect',
    'line',
    'polyline',
    'polygon',
    'defs',
    'clippath',
    'mask',
    'lineargradient',
    'radialgradient',
    'stop',
    'title',
    'desc',
    'symbol',
    'use',
    'text',
    'tspan',
]);

const ALLOWED_ATTRIBUTES = new Set([
    'id',
    'class',
    'viewbox',
    'xmlns',
    'xmlns:xlink',
    'width',
    'height',
    'x',
    'y',
    'x1',
    'y1',
    'x2',
    'y2',
    'cx',
    'cy',
    'r',
    'rx',
    'ry',
    'd',
    'points',
    'fill',
    'fill-opacity',
    'fill-rule',
    'stroke',
    'stroke-width',
    'stroke-linecap',
    'stroke-linejoin',
    'stroke-miterlimit',
    'stroke-dasharray',
    'stroke-dashoffset',
    'stroke-opacity',
    'opacity',
    'transform',
    'clip-path',
    'clip-rule',
    'mask',
    'gradientunits',
    'gradienttransform',
    'offset',
    'stop-color',
    'stop-opacity',
    'spreadmethod',
    'fx',
    'fy',
    'preserveaspectratio',
    'role',
    'aria-hidden',
    'focusable',
    'overflow',
    'display',
    'visibility',
    'color',
]);

const FRAGMENT_HREF = /^#[A-Za-z][\w:.-]*$/;

const isSafeHref = (value: string): boolean => FRAGMENT_HREF.test(value.trim());

const sanitizeElement = (element: Element): void => {
    const children = Array.from(element.childNodes);

    children.forEach((child) => {
        if (child.nodeType === Node.ELEMENT_NODE) {
            const childElement = child as Element;
            const tagName = childElement.tagName.toLowerCase();

            if (!ALLOWED_ELEMENTS.has(tagName)) {
                childElement.remove();

                return;
            }

            sanitizeElement(childElement);

            return;
        }

        if (child.nodeType !== Node.TEXT_NODE) {
            child.parentNode?.removeChild(child);
        }
    });

    Array.from(element.attributes).forEach((attribute) => {
        const attributeName = attribute.name.toLowerCase();
        const attributeValue = attribute.value;

        if (attributeName === 'href' || attributeName === 'xlink:href') {
            if (!isSafeHref(attributeValue)) {
                element.removeAttribute(attribute.name);
            }

            return;
        }

        if (!ALLOWED_ATTRIBUTES.has(attributeName)) {
            element.removeAttribute(attribute.name);
        }
    });
};

/**
 * Returns sanitized SVG markup or null when the payload is not a safe icon.
 */
export const sanitizeSvgMarkup = (markup: string): string | null => {
    if (typeof markup !== 'string') {
        return null;
    }

    const trimmedMarkup = markup.trim();

    if (!trimmedMarkup || typeof DOMParser === 'undefined') {
        return null;
    }

    const parsedDocument = new DOMParser().parseFromString(trimmedMarkup, 'image/svg+xml');

    if (parsedDocument.querySelector('parsererror')) {
        return null;
    }

    const rootElement = parsedDocument.documentElement;

    if (!rootElement || rootElement.tagName.toLowerCase() !== 'svg') {
        return null;
    }

    sanitizeElement(rootElement);

    return rootElement.outerHTML;
};
