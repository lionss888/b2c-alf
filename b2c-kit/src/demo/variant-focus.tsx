import { useMemo, useState, type FC } from 'react';
import { Button } from '@alfalab/core-components/button';
import { AccountCell } from '../account-cell/account-cell';
import { AccountSelectField } from '../account-select-field/account-select-field';
import { AIRBAR_OPEN_QUESTION } from '../airbar/airbar-open-question';
import { BankCardField } from '../bank-card-field/bank-card-field';
import { CardImageCover } from '../card-image-cover/card-image-cover';
import { ProductCoverCard } from '../product-cover-card/product-cover-card';
import { PromoBlock } from '../promo-block/promo-block';
import { getFocusContentLines } from './demo-content';
import { ACCOUNT_OPTIONS, COVER_SRC } from './demo-fixtures';
import { DemoPhone } from './demo-phone';
import { useReportScreen, type DemoScreenState, type VariantScreenProps } from './demo-screen';
import { DemoSheet } from './demo-sheet';

const FOCUS_ITEMS = [
  { id: 'cover', label: 'Карта' },
  { id: 'account', label: 'Счёт' },
  { id: 'pay', label: 'Платёж' },
  { id: 'promo', label: 'Промо' },
  { id: 'sheet', label: 'Шторка' },
] as const;

type FocusId = (typeof FOCUS_ITEMS)[number]['id'];

/**
 * One composition fills the screen; chips switch the specimen.
 */
export const VariantFocus: FC<VariantScreenProps> = ({ onScreenChange }) => {
  const [focusId, setFocusId] = useState<FocusId>('cover');
  const [accountId, setAccountId] = useState<string | null>('acc-1');
  const [cardValue, setCardValue] = useState('');
  const [promoOn, setPromoOn] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const current = FOCUS_ITEMS.find((item) => item.id === focusId) as (typeof FOCUS_ITEMS)[number];
  const screen = useMemo((): DemoScreenState => {
    if (focusId === 'account') {
      return {
        title: current.label,
        compositionIds: ['account'],
        contentLines: getFocusContentLines(focusId, promoOn, sheetOpen),
      };
    }
    if (focusId === 'pay') {
      return {
        title: current.label,
        compositionIds: ['select', 'bank'],
        contentLines: getFocusContentLines(focusId, promoOn, sheetOpen),
      };
    }
    if (focusId === 'promo') {
      return {
        title: current.label,
        compositionIds: ['promo'],
        contentLines: getFocusContentLines(focusId, promoOn, sheetOpen),
      };
    }
    if (focusId === 'sheet') {
      return {
        title: current.label,
        compositionIds: sheetOpen ? ['sheet', 'account'] : ['sheet'],
        contentLines: getFocusContentLines(focusId, promoOn, sheetOpen),
      };
    }
    return {
      title: current.label,
      compositionIds: ['cover', 'image'],
      contentLines: getFocusContentLines(focusId, promoOn, sheetOpen),
    };
  }, [current.label, focusId, promoOn, sheetOpen]);
  useReportScreen(screen, onScreenChange);
  return (
    <>
      <DemoPhone title={current.label} subtitle="По одному образцу">
        <div className="chip-row" role="tablist" aria-label="Композиции">
          {FOCUS_ITEMS.map((item) => (
            <Button
              key={item.id}
              size={32}
              view={item.id === focusId ? 'primary' : 'secondary'}
              onClick={() => setFocusId(item.id)}
            >
              {item.label}
            </Button>
          ))}
        </div>
        <div className="focus-stage">
          {focusId === 'cover' ? (
            <div className="stack-center">
              <ProductCoverCard
                size={164}
                cardholderName="IVAN IVANOV"
                cardNumber={1234000000001234}
                imageSrc={COVER_SRC}
              />
              <CardImageCover width={240} />
            </div>
          ) : null}
          {focusId === 'account' ? (
            <AccountCell title="Текущий счёт" subtitle="Основной" amountMinor={150000} />
          ) : null}
          {focusId === 'pay' ? (
            <div className="stack">
              <AccountSelectField
                label="Откуда списать"
                options={ACCOUNT_OPTIONS}
                selected={accountId}
                onChange={setAccountId}
              />
              <BankCardField value={cardValue} onChange={setCardValue} />
            </div>
          ) : null}
          {focusId === 'promo' ? (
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
          {focusId === 'sheet' ? (
            <div className="stack">
              <Button view="primary" block={true} onClick={() => setSheetOpen(true)}>
                Показать шапку шторки
              </Button>
              <p className="note" data-test-id="airbar-open">
                {AIRBAR_OPEN_QUESTION}
              </p>
            </div>
          ) : null}
        </div>
      </DemoPhone>
      <DemoSheet
        open={sheetOpen}
        title="Шторка"
        subtitle="Частная шапка"
        onClose={() => setSheetOpen(false)}
      >
        <AccountCell title="Дебетовая карта" subtitle="К зачислению" amountMinor={32000} />
      </DemoSheet>
    </>
  );
};
