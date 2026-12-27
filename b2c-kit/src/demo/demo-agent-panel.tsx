import type { FC } from 'react';
import { Typography } from '@alfalab/core-components/typography';
import {
  CHANNEL_AGENT_TEXT,
  CHANNEL_AGENT_VIEW,
  COMPOSITION_META,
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
};

/**
 * Work panel for every demo tab: channel rules and the blocks on screen.
 */
export const DemoAgentPanel: FC<DemoAgentPanelProps> = ({
  screenTitle,
  compositionIds,
  contentLines,
}) => {
  const isSingle = compositionIds.length === 1;
  const firstId = compositionIds[0];
  const screenCopyText = getScreenAgentText(compositionIds);
  const screenContentText = getScreenContentText(contentLines);
  const screenHeading =
    isSingle && firstId ? COMPOSITION_META[firstId].label : `На экране: ${screenTitle}`;
  const screenName = isSingle && firstId ? COMPOSITION_META[firstId].label : screenTitle;
  return (
    <aside className="studio-agent" aria-label="Данные для команды">
      <p className="studio-agent-lead">Скопируйте код для вёрстки или тексты экрана.</p>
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
      <section className="studio-agent-card">
        <div className="studio-agent-head">
          <h2 className="studio-agent-title">
            <Typography.Text view="primary-medium" weight="medium">
              {screenHeading}
            </Typography.Text>
          </h2>
        </div>
        <div
          className="studio-agent-actions"
          role="group"
          aria-label={`Копирование: ${screenName}`}
        >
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
        {compositionIds.map((compositionId) => {
          const meta = COMPOSITION_META[compositionId];
          const view = getCompositionAgentView(compositionId);
          return (
            <div key={compositionId} className="studio-agent-block">
              {isSingle ? null : (
                <h3 className="studio-agent-subtitle">
                  <Typography.Text view="primary-small" weight="medium">
                    {meta.label}
                  </Typography.Text>
                </h3>
              )}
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
        })}
      </section>
    </aside>
  );
};
