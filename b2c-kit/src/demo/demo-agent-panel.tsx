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
import { DemoCopyButton } from './demo-copy-button';

export type DemoAgentPanelProps = {
  screenTitle: string;
  compositionIds: readonly CompositionId[];
};

/**
 * Work panel for every demo tab: channel rules and the blocks on screen.
 */
export const DemoAgentPanel: FC<DemoAgentPanelProps> = ({ screenTitle, compositionIds }) => {
  const isSingle = compositionIds.length === 1;
  const firstId = compositionIds[0];
  const screenCopyText = getScreenAgentText(compositionIds);
  const screenHeading = isSingle && firstId ? COMPOSITION_META[firstId].label : `На экране: ${screenTitle}`;
  const screenCopyLabel = isSingle && firstId
    ? `Скопировать: ${COMPOSITION_META[firstId].label}`
    : `Скопировать: ${screenTitle}`;
  return (
    <aside className="studio-agent" aria-label="Данные для команды">
      <p className="studio-agent-lead">
        Используйте эти данные для вёрстки своих материалов.
      </p>
      <section className="studio-agent-card">
        <div className="studio-agent-head">
          <h2 className="studio-agent-title">
            <Typography.Text view="primary-medium" weight="medium">
              {CHANNEL_AGENT_VIEW.title}
            </Typography.Text>
          </h2>
          <DemoCopyButton
            text={CHANNEL_AGENT_TEXT}
            label="Скопировать правила канала"
            dataTestId="copy-channel"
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
          <DemoCopyButton
            text={screenCopyText}
            label={screenCopyLabel}
            dataTestId="copy-composition"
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
