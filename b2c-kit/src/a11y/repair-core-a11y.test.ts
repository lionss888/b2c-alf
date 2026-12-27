import { describe, expect, it } from 'vitest';
import { repairCoreA11y } from './repair-core-a11y';

const mount = (html: string): HTMLElement => {
  const root = document.createElement('div');
  root.innerHTML = html;
  document.body.appendChild(root);
  return root;
};

describe('repairCoreA11y', () => {
  it('hides unnamed decorative Core icons', () => {
    const root = mount('<svg role="img"><path d="M0 0"></path></svg><svg></svg>');
    repairCoreA11y(root);
    const svg = root.querySelector('svg');
    expect(svg?.getAttribute('aria-hidden')).toBe('true');
    expect(svg?.getAttribute('role')).toBeNull();
    root.remove();
  });

  it('keeps a named icon and an already hidden icon', () => {
    const root = mount(
      '<svg role="img" aria-label="Назад"></svg><svg aria-hidden="true" role="img"></svg><svg><title>Карта</title></svg><svg title="Стрелка"></svg><svg aria-labelledby="icon-label"></svg><span id="icon-label">Метка</span>',
    );
    repairCoreA11y(root);
    const icons = root.querySelectorAll('svg');
    expect(icons[0]?.getAttribute('role')).toBe('img');
    expect(icons[1]?.getAttribute('aria-hidden')).toBe('true');
    expect(icons[2]?.getAttribute('aria-hidden')).toBeNull();
    expect(icons[3]?.getAttribute('aria-hidden')).toBeNull();
    expect(icons[4]?.getAttribute('aria-hidden')).toBeNull();
    root.remove();
  });

  it('names the Core bank card scan button', () => {
    const root = mount(
      '<button type="button" class="bank-card__usePhoto_hash"><svg role="img"></svg></button><button type="button">Оплатить</button><button type="button" aria-labelledby="scan-label"></button><span id="scan-label">Скан</span>',
    );
    repairCoreA11y(root, { scanButtonLabel: 'Снять карту' });
    expect(root.querySelector('.bank-card__usePhoto_hash')?.getAttribute('aria-label')).toBe(
      'Снять карту',
    );
    expect(root.querySelectorAll('button')[1]?.getAttribute('aria-label')).toBeNull();
    expect(root.querySelectorAll('button')[2]?.getAttribute('aria-label')).toBeNull();
    root.remove();
  });

  it('treats title and a broken labelledby as button naming inputs', () => {
    const root = mount(
      '<button type="button" class="bank-card__usePhoto_hash" title="Камера"></button><button type="button" class="bank-card__usePhoto_hash" aria-labelledby="missing"></button><div id=""></div>',
    );
    repairCoreA11y(root);
    const buttons = root.querySelectorAll('button');
    expect(buttons[0]?.getAttribute('aria-label')).toBeNull();
    expect(buttons[1]?.getAttribute('aria-label')).toBe('Сканировать карту');
    root.remove();
  });

  it('leaves an unnamed button that is not the scan control', () => {
    const root = mount('<button type="button" class="other"></button>');
    repairCoreA11y(root);
    expect(root.querySelector('button')?.getAttribute('aria-label')).toBeNull();
    root.remove();
  });

  it('adds alt text to a Core cover image and skips presentation images', () => {
    const unnamed = mount('<img src="cover.png" />');
    repairCoreA11y(unnamed);
    expect(unnamed.querySelector('img')?.getAttribute('alt')).toBe('');
    unnamed.remove();

    const root = mount(
      '<img src="cover.png" /><img src="ready.png" alt="Готово" /><img src="bg.png" role="presentation" />',
    );
    repairCoreA11y(root, { imageAlt: 'IVAN IVANOV' });
    const images = root.querySelectorAll('img');
    expect(images[0]?.getAttribute('alt')).toBe('IVAN IVANOV');
    expect(images[1]?.getAttribute('alt')).toBe('Готово');
    expect(images[2]?.hasAttribute('alt')).toBe(false);
    root.remove();
  });

  it('names an unlabeled combobox from the kit label', () => {
    const root = mount(
      '<div role="combobox"></div><div role="combobox" aria-label="Уже есть"></div>',
    );
    repairCoreA11y(root, { comboboxLabel: 'Счёт или карта' });
    const comboboxes = root.querySelectorAll('[role="combobox"]');
    expect(comboboxes[0]?.getAttribute('aria-label')).toBe('Счёт или карта');
    expect(comboboxes[1]?.getAttribute('aria-label')).toBe('Уже есть');
    root.remove();
  });

  it('does not invent a combobox name when the kit label is absent', () => {
    const root = mount(
      '<div role="combobox" aria-labelledby="picker-label"></div><span id="picker-label">Счёт</span>',
    );
    repairCoreA11y(root);
    expect(root.querySelector('[role="combobox"]')?.getAttribute('aria-label')).toBeNull();
    root.remove();
  });

  it('drops a dangling aria-controls value and duplicate ids', () => {
    const root = mount(
      '<div id="same" aria-controls="missing-menu"></div><div id="same"></div><div aria-controls="same"></div>',
    );
    repairCoreA11y(root);
    expect(root.querySelector('[aria-controls="missing-menu"]')).toBeNull();
    expect(root.querySelector('[aria-controls="same"]')).not.toBeNull();
    expect(root.querySelectorAll('#same')).toHaveLength(1);
    root.remove();
  });
});
