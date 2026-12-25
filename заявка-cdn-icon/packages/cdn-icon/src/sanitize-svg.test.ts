import { sanitizeSvgMarkup } from './sanitize-svg';

describe('sanitizeSvgMarkup', () => {
    it('keeps a plain icon path', () => {
        const sanitized = sanitizeSvgMarkup(
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M4 12h16"/></svg>',
        );

        expect(sanitized).toContain('<path');
        expect(sanitized).toContain('d="M4 12h16"');
    });

    it('accepts leading xml declaration and whitespace', () => {
        const sanitized = sanitizeSvgMarkup(
            '<?xml version="1.0"?><svg xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="8"/></svg>',
        );

        expect(sanitized).toContain('<circle');
    });

    it('drops script nodes and event handlers', () => {
        const sanitized = sanitizeSvgMarkup(
            '<svg xmlns="http://www.w3.org/2000/svg" onload="alert(1)"><script>alert(1)</script><path d="M0 0h24"/></svg>',
        );

        expect(sanitized).not.toBeNull();
        expect(sanitized).not.toContain('script');
        expect(sanitized).not.toContain('onload');
        expect(sanitized).toContain('<path');
    });

    it('drops foreignObject and javascript href values', () => {
        const sanitized = sanitizeSvgMarkup(
            '<svg xmlns="http://www.w3.org/2000/svg"><foreignObject><div>x</div></foreignObject><a href="javascript:alert(1)"><path d="M0 0h8"/></a></svg>',
        );

        expect(sanitized).not.toBeNull();
        expect(sanitized).not.toContain('foreignObject');
        expect(sanitized).not.toContain('javascript:');
    });

    it('returns null for markup that is not an svg root', () => {
        expect(sanitizeSvgMarkup('<div>not-an-icon</div>')).toBeNull();
        expect(sanitizeSvgMarkup('not svg')).toBeNull();
        expect(sanitizeSvgMarkup('')).toBeNull();
    });
});
