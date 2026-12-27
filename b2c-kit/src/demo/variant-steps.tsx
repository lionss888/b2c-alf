import { useMemo, useState, type FC } from 'react';
import { Button } from '@alfalab/core-components/button';
import { AccountCell } from '../account-cell/account-cell';
import { AccountSelectField } from '../account-select-field/account-select-field';
import { AIRBAR_OPEN_QUESTION } from '../airbar/airbar-open-question';
import { BankCardField } from '../bank-card-field/bank-card-field';
import { CardImageCover } from '../card-image-cover/card-image-cover';
import { ProductCoverCard } from '../product-cover-card/product-cover-card';
import { PromoBlock } from '../promo-block/promo-block';
import { getStepsContentLines } from './demo-content';
import { ACCOUNT_OPTIONS, COVER_SRC } from './demo-fixtures';
import { DemoPhone } from './demo-phone';
import { useReportScreen, type DemoScreenState, type VariantScreenProps } from './demo-screen';
import { DemoSheet } from './demo-sheet';

const STEP_TITLES = ['Продукт', 'Платёж', 'Готово'] as const;

/**
 * Wizard: one decision per step, progress stays visible.
 */
export const VariantSteps: FC<VariantScreenProps> = ({ onScreenChange }) => {
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [accountId, setAccountId] = useState<string | null>('acc-1');
  const [cardValue, setCardValue] = useState('');
  const [promoOn, setPromoOn] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const screen = useMemo((): DemoScreenState => {
    if (step === 1) {
      return {
        title: 'Платёж',
        compositionIds: ['select', 'bank'],
        contentLines: getStepsContentLines(step, promoOn, sheetOpen),
      };
    }
    if (step === 2) {
      return {
        title: 'Готово',
        compositionIds: sheetOpen ? ['account', 'image', 'sheet'] : ['account', 'image'],
        contentLines: getStepsContentLines(step, promoOn, sheetOpen),
      };
    }
    return {
      title: 'Продукт',
      compositionIds: ['cover', 'account', 'promo'],
      contentLines: getStepsContentLines(step, promoOn, sheetOpen),
    };
  }, [promoOn, sheetOpen, step]);
  useReportScreen(screen, onScreenChange);
  const goBack = (): void => {
    setStep((current) => (current - 1) as 0 | 1 | 2);
  };
  return (
    <>
      <DemoPhone
        title={STEP_TITLES[step]}
        subtitle={`Шаг ${step + 1} из 3`}
        onBack={step > 0 ? goBack : undefined}
      >
        <div className="step-track" aria-hidden="true">
          {STEP_TITLES.map((title, index) => (
            <span key={title} className={index <= step ? 'step-dot is-on' : 'step-dot'} />
          ))}
        </div>
        {step === 0 ? (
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
            <Button view="primary" block={true} onClick={() => setStep(1 as const)}>
              Перейти к платежу
            </Button>
          </div>
        ) : null}
        {step === 1 ? (
          <div className="stack">
            <AccountSelectField
              label="Откуда списать"
              options={ACCOUNT_OPTIONS}
              selected={accountId}
              onChange={setAccountId}
            />
            <BankCardField value={cardValue} onChange={setCardValue} />
            <Button view="primary" block={true} onClick={() => setStep(2 as const)}>
              Проверить перевод
            </Button>
          </div>
        ) : null}
        {step === 2 ? (
          <div className="stack">
            <AccountCell title="Текущий счёт" subtitle="Списание" amountMinor={150000} />
            <div className="stack-center">
              <CardImageCover width={200} />
            </div>
            <Button view="secondary" block={true} onClick={() => setSheetOpen(true)}>
              Открыть квитанцию
            </Button>
            <p className="note" data-test-id="airbar-open">
              {AIRBAR_OPEN_QUESTION}
            </p>
            <Button view="primary" block={true} onClick={() => setStep(0 as const)}>
              На главную
            </Button>
          </div>
        ) : null}
      </DemoPhone>
      <DemoSheet
        open={sheetOpen}
        title="Квитанция"
        subtitle="Перевод подготовлен"
        onClose={() => setSheetOpen(false)}
      >
        <AccountCell title="Дебетовая карта" subtitle="Получатель" amountMinor={32000} />
      </DemoSheet>
    </>
  );
};
