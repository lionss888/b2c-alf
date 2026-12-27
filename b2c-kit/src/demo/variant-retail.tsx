import { useMemo, useState, type FC } from 'react';
import { Button } from '@alfalab/core-components/button';
import { Typography } from '@alfalab/core-components/typography';
import { AccountCell } from '../account-cell/account-cell';
import { AccountSelectField } from '../account-select-field/account-select-field';
import { AIRBAR_OPEN_QUESTION } from '../airbar/airbar-open-question';
import { BankCardField } from '../bank-card-field/bank-card-field';
import { CardImageCover } from '../card-image-cover/card-image-cover';
import { ProductCoverCard } from '../product-cover-card/product-cover-card';
import { PromoBlock } from '../promo-block/promo-block';
import { getRetailContentLines } from './demo-content';
import { ACCOUNT_OPTIONS, COVER_SRC } from './demo-fixtures';
import { HomeTabIcon, MoreTabIcon, PayTabIcon } from './demo-icons';
import { DemoPhone } from './demo-phone';
import { useReportScreen, type DemoScreenState, type VariantScreenProps } from './demo-screen';
import { DemoSheet } from './demo-sheet';

const TAB_ITEMS = [
  { id: 'home', label: 'Главная', mark: 'Г', icon: <HomeTabIcon /> },
  { id: 'pay', label: 'Платежи', mark: 'П', icon: <PayTabIcon /> },
  { id: 'more', label: 'Ещё', mark: 'Е', icon: <MoreTabIcon /> },
];

/**
 * Retail phone: three tabs split home, payment, and catalog.
 */
export const VariantRetail: FC<VariantScreenProps> = ({ onScreenChange }) => {
  const [tabId, setTabId] = useState('home');
  const [accountId, setAccountId] = useState<string | null>('acc-1');
  const [cardValue, setCardValue] = useState('');
  const [promoOn, setPromoOn] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const title = tabId === 'pay' ? 'Платежи' : tabId === 'more' ? 'Ещё' : 'Главная';
  const screen = useMemo((): DemoScreenState => {
    if (tabId === 'pay') {
      return {
        title,
        compositionIds: ['select', 'bank', 'tabbar'],
        contentLines: getRetailContentLines(tabId, promoOn, sheetOpen),
      };
    }
    if (tabId === 'more') {
      return {
        title,
        compositionIds: sheetOpen ? ['image', 'sheet', 'select', 'tabbar'] : ['image', 'tabbar'],
        contentLines: getRetailContentLines(tabId, promoOn, sheetOpen),
      };
    }
    return {
      title,
      compositionIds: ['cover', 'account', 'promo', 'tabbar'],
      contentLines: getRetailContentLines(tabId, promoOn, sheetOpen),
    };
  }, [promoOn, sheetOpen, tabId, title]);
  useReportScreen(screen, onScreenChange);
  return (
    <>
      <DemoPhone title={title} tabItems={TAB_ITEMS} tabId={tabId} onTabChange={setTabId}>
        {tabId === 'home' ? (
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
          </div>
        ) : null}
        {tabId === 'pay' ? (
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
        {tabId === 'more' ? (
          <div className="stack">
            <Typography.Text view="primary-medium">Рубашка карты</Typography.Text>
            <CardImageCover width={220} />
            <Button view="secondary" block={true} onClick={() => setSheetOpen(true)}>
              Открыть шторку перевода
            </Button>
            <p className="note" data-test-id="airbar-open">
              {AIRBAR_OPEN_QUESTION}
            </p>
          </div>
        ) : null}
      </DemoPhone>
      <DemoSheet
        open={sheetOpen}
        title="Перевод"
        subtitle="Куда зачислить"
        onClose={() => setSheetOpen(false)}
      >
        <AccountSelectField
          label="Куда зачислить"
          options={ACCOUNT_OPTIONS}
          selected={accountId}
          onChange={setAccountId}
        />
      </DemoSheet>
    </>
  );
};
