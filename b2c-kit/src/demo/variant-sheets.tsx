import { useMemo, useState, type FC } from 'react';
import { Button } from '@alfalab/core-components/button';
import { AccountCell } from '../account-cell/account-cell';
import { AccountSelectField } from '../account-select-field/account-select-field';
import { AIRBAR_OPEN_QUESTION } from '../airbar/airbar-open-question';
import { BankCardField } from '../bank-card-field/bank-card-field';
import { CardImageCover } from '../card-image-cover/card-image-cover';
import { ProductCoverCard } from '../product-cover-card/product-cover-card';
import { PromoBlock } from '../promo-block/promo-block';
import { getSheetsContentLines } from './demo-content';
import { ACCOUNT_OPTIONS, COVER_SRC } from './demo-fixtures';
import { DemoPhone } from './demo-phone';
import { useReportScreen, type VariantScreenProps } from './demo-screen';
import { DemoSheet } from './demo-sheet';

type SheetKind = 'pay' | 'card' | 'promo' | 'about' | null;

/**
 * Short home screen; secondary kit pieces open in sheets.
 */
export const VariantSheets: FC<VariantScreenProps> = ({ onScreenChange }) => {
  const [accountId, setAccountId] = useState<string | null>('acc-1');
  const [cardValue, setCardValue] = useState('');
  const [promoOn, setPromoOn] = useState(false);
  const [sheet, setSheet] = useState<SheetKind>(null);
  const closeSheet = (): void => setSheet(null);
  const screen = useMemo(() => {
    if (sheet === 'pay') {
      return {
        title: 'Платёж',
        compositionIds: ['sheet', 'select', 'bank'] as const,
        contentLines: getSheetsContentLines(sheet, promoOn),
      };
    }
    if (sheet === 'card') {
      return {
        title: 'Карта',
        compositionIds: ['sheet', 'image'] as const,
        contentLines: getSheetsContentLines(sheet, promoOn),
      };
    }
    if (sheet === 'promo') {
      return {
        title: 'Кэшбэк',
        compositionIds: ['sheet', 'promo'] as const,
        contentLines: getSheetsContentLines(sheet, promoOn),
      };
    }
    if (sheet === 'about') {
      return {
        title: 'Открытый вопрос',
        compositionIds: ['sheet'] as const,
        contentLines: getSheetsContentLines(sheet, promoOn),
      };
    }
    return {
      title: 'Главная',
      compositionIds: ['cover', 'account'] as const,
      contentLines: getSheetsContentLines(sheet, promoOn),
    };
  }, [promoOn, sheet]);
  useReportScreen(screen, onScreenChange);
  return (
    <>
      <DemoPhone title="Главная" subtitle="Детали в шторке">
        <div className="stack">
          <div className="hero-card">
            <ProductCoverCard
              size={128}
              cardholderName="IVAN IVANOV"
              cardNumber={1234000000001234}
              imageSrc={COVER_SRC}
            />
          </div>
          <AccountCell title="Текущий счёт" subtitle="Основной" amountMinor={150000} />
          <div className="action-grid">
            <Button view="primary" onClick={() => setSheet('pay')}>
              Оплатить
            </Button>
            <Button view="secondary" onClick={() => setSheet('card')}>
              Карта
            </Button>
            <Button view="secondary" onClick={() => setSheet('promo')}>
              Кэшбэк
            </Button>
            <Button view="secondary" onClick={() => setSheet('about')}>
              О kit
            </Button>
          </div>
        </div>
      </DemoPhone>
      <DemoSheet
        open={sheet === 'pay'}
        title="Платёж"
        subtitle="Откуда и куда"
        onClose={closeSheet}
      >
        <div className="stack">
          <AccountSelectField
            label="Откуда списать"
            options={ACCOUNT_OPTIONS}
            selected={accountId}
            onChange={setAccountId}
          />
          <BankCardField value={cardValue} onChange={setCardValue} />
        </div>
      </DemoSheet>
      <DemoSheet
        open={sheet === 'card'}
        title="Карта"
        subtitle="Рубашка продукта"
        onClose={closeSheet}
      >
        <div className="stack-center">
          <CardImageCover width={240} />
        </div>
      </DemoSheet>
      <DemoSheet open={sheet === 'promo'} title="Кэшбэк" onClose={closeSheet}>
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
      </DemoSheet>
      <DemoSheet open={sheet === 'about'} title="Открытый вопрос" onClose={closeSheet}>
        <p className="note" data-test-id="airbar-open">
          {AIRBAR_OPEN_QUESTION}
        </p>
      </DemoSheet>
    </>
  );
};
