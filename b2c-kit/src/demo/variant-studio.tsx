import { useMemo, useState, type FC } from 'react';
import { Typography } from '@alfalab/core-components/typography';
import { AccountCell } from '../account-cell/account-cell';
import { AccountSelectField } from '../account-select-field/account-select-field';
import { AIRBAR_OPEN_QUESTION } from '../airbar/airbar-open-question';
import { BankCardField } from '../bank-card-field/bank-card-field';
import { CardImageCover } from '../card-image-cover/card-image-cover';
import { ProductCoverCard } from '../product-cover-card/product-cover-card';
import { PromoBlock } from '../promo-block/promo-block';
import { ScreenHeader } from '../screen-header/screen-header';
import {
  COMPOSITION_META,
  STUDIO_IDS,
  type CompositionItem,
  type StudioId,
} from './demo-agent-text';
import { getStudioContentLines } from './demo-content';
import { ACCOUNT_OPTIONS, COVER_SRC } from './demo-fixtures';
import { DemoPhone } from './demo-phone';
import { useReportScreen, type VariantScreenProps } from './demo-screen';
import { DemoSheet } from './demo-sheet';

const STUDIO_ITEMS: Array<CompositionItem & { id: StudioId }> = STUDIO_IDS.map((studioId) => ({
  id: studioId,
  label: COMPOSITION_META[studioId].label,
  hint: COMPOSITION_META[studioId].hint,
}));

/**
 * Designer studio: composition list and phone preview.
 */
export const VariantStudio: FC<VariantScreenProps> = ({ onScreenChange }) => {
  const [itemId, setItemId] = useState<StudioId>('cover');
  const [accountId, setAccountId] = useState<string | null>('acc-1');
  const [cardValue, setCardValue] = useState('');
  const [promoOn, setPromoOn] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const current = STUDIO_ITEMS.find((item) => item.id === itemId) as (typeof STUDIO_ITEMS)[number];
  const screen = useMemo(
    () => ({
      title: current.label,
      compositionIds: [itemId],
      contentLines: getStudioContentLines(itemId, promoOn, sheetOpen),
    }),
    [current.label, itemId, promoOn, sheetOpen],
  );
  useReportScreen(screen, onScreenChange);
  return (
    <div className="studio">
      <aside className="studio-nav">
        <ScreenHeader title="Композиции" subtitle="B2C kit" />
        <div className="studio-list">
          {STUDIO_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={item.id === itemId ? 'studio-item is-active' : 'studio-item'}
              onClick={() => {
                setItemId(item.id);
                setSheetOpen(item.id === 'sheet');
              }}
            >
              <Typography.Text className="studio-item-title" view="primary-medium" weight="medium">
                {item.label}
              </Typography.Text>
              <span className="studio-item-hint">{item.hint}</span>
            </button>
          ))}
        </div>
        <p className="note studio-note" data-test-id="airbar-open">
          {AIRBAR_OPEN_QUESTION}
        </p>
      </aside>
      <div className="studio-stage">
        <DemoPhone title={current.label} subtitle={current.hint}>
          {itemId === 'header' ? (
            <p className="note">Шапка уже стоит сверху этого телефона.</p>
          ) : null}
          {itemId === 'account' ? (
            <AccountCell title="Текущий счёт" subtitle="Основной" amountMinor={150000} />
          ) : null}
          {itemId === 'select' ? (
            <AccountSelectField
              options={ACCOUNT_OPTIONS}
              selected={accountId}
              onChange={setAccountId}
            />
          ) : null}
          {itemId === 'cover' ? (
            <div className="hero-card">
              <ProductCoverCard
                size={164}
                cardholderName="IVAN IVANOV"
                cardNumber={1234000000001234}
                imageSrc={COVER_SRC}
              />
            </div>
          ) : null}
          {itemId === 'image' ? (
            <div className="stack-center">
              <CardImageCover width={240} />
            </div>
          ) : null}
          {itemId === 'bank' ? <BankCardField value={cardValue} onChange={setCardValue} /> : null}
          {itemId === 'promo' ? (
            <div className="stack">
              <PromoBlock
                title="Кэшбэк"
                description="Вернём часть трат по карте"
                actionLabel={promoOn ? 'Подключено' : 'Подключить'}
                onAction={() => {
                  setPromoOn(true);
                }}
              />
              {promoOn ? (
                <p className="note" data-test-id="promo-status" aria-live="polite">
                  Промо подключено
                </p>
              ) : null}
            </div>
          ) : null}
          {itemId === 'sheet' ? (
            <p className="note">Шторка открывается поверх телефона.</p>
          ) : null}
        </DemoPhone>
      </div>
      <DemoSheet
        open={sheetOpen}
        title="Шторка"
        subtitle="Частная шапка"
        onClose={() => setSheetOpen(false)}
      >
        <AccountCell title="Текущий счёт" subtitle="Основной" amountMinor={150000} />
      </DemoSheet>
    </div>
  );
};
