import { useEffect, useState, type FC } from 'react';
import { Typography } from '@alfalab/core-components/typography';
import {
  CHANNEL_AGENT_TEXT,
  CHANNEL_AGENT_VIEW,
  COMPOSITION_META,
  getCompositionAgentText,
  getCompositionAgentView,
  getScreenAgentText,
  type CompositionId,
} from './demo-agent-text';
import { CHANNEL_CONTENT_TEXT, getScreenContentText } from './demo-content';
import { DemoCopyButton } from './demo-copy-button';

export type DemoAgentPanelProps = {
  screenTitle: string;
  compositionIds: readonly CompositionId[];
  contentLines: readonly string[];
  focused?: boolean;
};

type CopyCardId = 'channel' | 'screen' | CompositionId;

type CompositionDetailsProps = {
  compositionId: CompositionId;
};

const CompositionDetails: FC<CompositionDetailsProps> = ({ compositionId }) => {
  const meta = COMPOSITION_META[compositionId];
  const view = getCompositionAgentView(compositionId);
  return (
    <div className="studio-agent-block">
      <p className="studio-agent-purpose">{view.purpose}</p>
      <p className="studio-agent-inner">{view.inner}</p>
      <Typography.Text
        className="studio-agent-kicker"
        tag="p"
        view="secondary-medium"
        weight="medium"
        defaultMargins={false}
        color="secondary"
      >
        {meta.hint}
      </Typography.Text>
      <pre className="studio-agent-example">{view.example}</pre>
      <p className="studio-agent-fields">Поля: {view.fields.join(', ')}</p>
    </div>
  );
};

const ChannelCard: FC = () => (
  <section className="studio-agent-card">
    <div className="studio-agent-head">
      <h2 className="studio-agent-title">
        <Typography.Text view="primary-medium" weight="medium">
          {CHANNEL_AGENT_VIEW.title}
        </Typography.Text>
      </h2>
    </div>
    <div className="studio-agent-actions" role="group" aria-label="Копирование правил канала">
      <DemoCopyButton
        text={CHANNEL_AGENT_TEXT}
        caption="Скопировать код"
        label="Скопировать код: Правила канала"
        dataTestId="copy-channel-code"
      />
      <DemoCopyButton
        text={CHANNEL_CONTENT_TEXT}
        caption="Скопировать тексты"
        label="Скопировать тексты: Правила канала"
        dataTestId="copy-channel-content"
      />
    </div>
    <p className="studio-agent-purpose">{CHANNEL_AGENT_VIEW.purpose}</p>
    <ul className="studio-agent-facts">
      {CHANNEL_AGENT_VIEW.facts.map((fact) => (
        <li key={fact}>{fact}</li>
      ))}
    </ul>
  </section>
);

type ScreenCardProps = {
  screenTitle: string;
  compositionIds: readonly CompositionId[];
  contentLines: readonly string[];
};

const ScreenCard: FC<ScreenCardProps> = ({ screenTitle, compositionIds, contentLines }) => {
  const isSingle = compositionIds.length === 1;
  const firstId = compositionIds[0];
  const screenCopyText = getScreenAgentText(compositionIds);
  const screenContentText = getScreenContentText(contentLines);
  const screenHeading =
    isSingle && firstId ? COMPOSITION_META[firstId].label : `На экране: ${screenTitle}`;
  const screenName = isSingle && firstId ? COMPOSITION_META[firstId].label : screenTitle;
  return (
    <section className="studio-agent-card">
      <div className="studio-agent-head">
        <h2 className="studio-agent-title">
          <Typography.Text view="primary-medium" weight="medium">
            {screenHeading}
          </Typography.Text>
        </h2>
      </div>
      <div className="studio-agent-actions" role="group" aria-label={`Копирование: ${screenName}`}>
        <DemoCopyButton
          text={screenCopyText}
          caption="Скопировать код"
          label={`Скопировать код: ${screenName}`}
          dataTestId="copy-composition-code"
        />
        <DemoCopyButton
          text={screenContentText}
          caption="Скопировать тексты"
          label={`Скопировать тексты: ${screenName}`}
          dataTestId="copy-composition-content"
        />
      </div>
      {isSingle && firstId ? <CompositionDetails compositionId={firstId} /> : null}
    </section>
  );
};

type CompositionCardProps = {
  compositionId: CompositionId;
};

const CompositionCard: FC<CompositionCardProps> = ({ compositionId }) => {
  const label = COMPOSITION_META[compositionId].label;
  return (
    <section className="studio-agent-card">
      <div className="studio-agent-head">
        <h3 className="studio-agent-title">
          <Typography.Text view="primary-medium" weight="medium">
            {label}
          </Typography.Text>
        </h3>
      </div>
      <div className="studio-agent-actions" role="group" aria-label={`Копирование: ${label}`}>
        <DemoCopyButton
          text={getCompositionAgentText(compositionId)}
          caption="Скопировать код"
          label={`Скопировать код: ${label}`}
          dataTestId={`copy-${compositionId}-code`}
        />
      </div>
      <CompositionDetails compositionId={compositionId} />
    </section>
  );
};

type CopyListProps = {
  screenTitle: string;
  compositionIds: readonly CompositionId[];
  onOpen: (cardId: CopyCardId) => void;
};

const CopyList: FC<CopyListProps> = ({ screenTitle, compositionIds, onOpen }) => {
  const isSingle = compositionIds.length === 1;
  const firstId = compositionIds[0];
  const screenLabel =
    isSingle && firstId ? COMPOSITION_META[firstId].label : `На экране: ${screenTitle}`;
  const screenHint = isSingle && firstId ? COMPOSITION_META[firstId].hint : 'Код и тексты экрана';
  return (
    <div className="studio-copy-list">
      <button
        type="button"
        className="studio-item"
        aria-label="Правила канала"
        onClick={() => onOpen('channel')}
      >
        <span>Правила канала</span>
        <span className="studio-item-hint">Код и тексты канала</span>
      </button>
      <button
        type="button"
        className="studio-item"
        aria-label={screenLabel}
        onClick={() => onOpen('screen')}
      >
        <span>{screenLabel}</span>
        <span className="studio-item-hint">{screenHint}</span>
      </button>
      {isSingle
        ? null
        : compositionIds.map((compositionId) => (
            <button
              key={compositionId}
              type="button"
              className="studio-item"
              aria-label={COMPOSITION_META[compositionId].label}
              onClick={() => onOpen(compositionId)}
            >
              <span>{COMPOSITION_META[compositionId].label}</span>
              <span className="studio-item-hint">{COMPOSITION_META[compositionId].hint}</span>
            </button>
          ))}
    </div>
  );
};

/**
 * Work panel for every demo tab: channel rules and the blocks on screen.
 */
export const DemoAgentPanel: FC<DemoAgentPanelProps> = ({
  screenTitle,
  compositionIds,
  contentLines,
  focused = false,
}) => {
  const isSingle = compositionIds.length === 1;
  const compositionKey = compositionIds.join(',');
  const [openId, setOpenId] = useState<CopyCardId | null>(null);
  useEffect(() => {
    setOpenId(null);
  }, [compositionKey, screenTitle]);
  const openedComposition =
    openId && openId !== 'channel' && openId !== 'screen' && compositionIds.includes(openId)
      ? openId
      : null;
  const visibleId =
    openId === 'channel' || openId === 'screen' || openedComposition ? openId : null;
  const showList = focused && visibleId === null;
  const showChannel = !focused || visibleId === 'channel';
  const showScreen = !focused || visibleId === 'screen';
  const showCompositions = !focused || openedComposition !== null;
  return (
    <aside className="studio-agent" aria-label="Данные для команды">
      {showList ? (
        <p className="studio-agent-lead">
          Выберите одну карточку. Код и тексты копируются отдельно.
        </p>
      ) : (
        <p className="studio-agent-lead">Скопируйте код для вёрстки или тексты экрана.</p>
      )}
      {focused && visibleId !== null ? (
        <button
          type="button"
          className="gallery-tab studio-copy-back"
          onClick={() => setOpenId(null)}
        >
          К списку
        </button>
      ) : null}
      {showList ? (
        <CopyList screenTitle={screenTitle} compositionIds={compositionIds} onOpen={setOpenId} />
      ) : null}
      {showChannel ? <ChannelCard /> : null}
      {showScreen ? (
        <ScreenCard
          screenTitle={screenTitle}
          compositionIds={compositionIds}
          contentLines={contentLines}
        />
      ) : null}
      {isSingle || !showCompositions
        ? null
        : (focused && openedComposition ? [openedComposition] : compositionIds).map(
            (compositionId) => (
              <CompositionCard key={compositionId} compositionId={compositionId} />
            ),
          )}
    </aside>
  );
};
