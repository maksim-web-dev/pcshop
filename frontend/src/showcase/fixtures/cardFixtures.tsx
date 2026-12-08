/**
 * Card showcase scenarios.
 *
 * Interactive card scenarios use isolated React state within their own
 * component functions. Each comparison-scope renders its own component
 * instance so counters are independent per theme preview.
 */

import React from 'react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import type { ScenarioDef } from '../types';

function StaticDiv() {
  return (
    <div style={{ padding: '2rem', maxWidth: '400px' }}>
      <Card>
        <div style={{ padding: '1.5rem' }}>
          <p style={{ margin: 0, color: 'var(--color-text-primary)' }}>
            This is a static card container. It has no interactive behavior.
          </p>
        </div>
      </Card>
    </div>
  );
}

function ArticleCard() {
  return (
    <div style={{ padding: '2rem', maxWidth: '400px' }}>
      <Card as="article">
        <div style={{ padding: '1.5rem' }}>
          <h3 style={{ margin: '0 0 0.5rem', color: 'var(--color-text-heading)', fontSize: 'var(--size-heading-sm)' }}>
            Article heading
          </h3>
          <p style={{ margin: 0, color: 'var(--color-text-secondary)' }}>
            Article card body text. The element is rendered as a semantic &lt;article&gt; element.
          </p>
        </div>
      </Card>
    </div>
  );
}

function SectionCard() {
  return (
    <div style={{ padding: '2rem', maxWidth: '400px' }}>
      <Card as="section">
        <div style={{ padding: '1.5rem' }}>
          <h3 style={{ margin: '0 0 0.5rem', color: 'var(--color-text-heading)', fontSize: 'var(--size-heading-sm)' }}>
            Section heading
          </h3>
          <p style={{ margin: 0, color: 'var(--color-text-secondary)' }}>
            Section card body text. The element is rendered as a &lt;section&gt; element.
          </p>
        </div>
      </Card>
    </div>
  );
}

function ListItemCards() {
  const items = [
    { title: 'Intel Core i9', description: 'Desktop processor, 24 cores' },
    { title: 'AMD Ryzen 9', description: 'Desktop processor, 16 cores' },
    { title: 'Intel Core i7', description: 'Desktop processor, 20 cores' },
  ];
  return (
    <div style={{ padding: '2rem', maxWidth: '400px' }}>
      <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {items.map((item) => (
          <Card key={item.title} as="li">
            <div style={{ padding: '1rem' }}>
              <strong style={{ color: 'var(--color-text-primary)' }}>{item.title}</strong>
              <p style={{ margin: '0.25rem 0 0', color: 'var(--color-text-secondary)', fontSize: 'var(--size-body-sm)' }}>
                {item.description}
              </p>
            </div>
          </Card>
        ))}
      </ul>
    </div>
  );
}

function InteractiveCardScenario() {
  const [count, setCount] = React.useState(0);
  return (
    <div style={{ padding: '2rem', maxWidth: '400px' }}>
      <Card onClick={() => setCount((c) => c + 1)} aria-label="Interactive card example">
        <div style={{ padding: '1.5rem' }}>
          <p style={{ margin: '0 0 0.5rem', color: 'var(--color-text-primary)' }}>
            Click anywhere on this card
          </p>
          <p style={{ margin: 0, color: 'var(--color-text-secondary)', fontSize: 'var(--size-body-sm)' }}>
            Clicked {count} {count === 1 ? 'time' : 'times'}
          </p>
        </div>
      </Card>
    </div>
  );
}

function KeyboardInteractionScenario() {
  const [count, setCount] = React.useState(0);
  return (
    <div style={{ padding: '2rem', maxWidth: '400px' }}>
      <Card onClick={() => setCount((c) => c + 1)} aria-label="Keyboard-navigable card">
        <div style={{ padding: '1.5rem' }}>
          <p style={{ margin: '0 0 0.5rem', color: 'var(--color-text-primary)' }}>
            Tab to this card, then press Enter or Space to activate.
          </p>
          <p style={{ margin: 0, color: 'var(--color-text-secondary)', fontSize: 'var(--size-body-sm)' }}>
            Activated {count} {count === 1 ? 'time' : 'times'}
          </p>
        </div>
      </Card>
    </div>
  );
}

function LongContentCard() {
  return (
    <div style={{ padding: '2rem', maxWidth: '500px' }}>
      <Card>
        <div style={{ padding: '1.5rem' }}>
          <h3 style={{ margin: '0 0 0.75rem', color: 'var(--color-text-heading)', fontSize: 'var(--size-heading-sm)' }}>
            Long content card
          </h3>
          <p style={{ margin: '0 0 0.75rem', color: 'var(--color-text-secondary)' }}>
            This card contains a long paragraph of text to demonstrate how the card handles
            varying content heights. The card border and shadow should scale naturally with
            the content without any overflow issues.
          </p>
          <p style={{ margin: '0 0 0.75rem', color: 'var(--color-text-secondary)' }}>
            A second paragraph adds more height. Cards do not have a fixed height by default.
          </p>
          <p style={{ margin: 0, color: 'var(--color-text-muted)', fontSize: 'var(--size-body-sm)' }}>
            Additional metadata section at the bottom of the card.
          </p>
        </div>
      </Card>
    </div>
  );
}

function CardWithButton() {
  const [activated, setActivated] = React.useState(false);
  return (
    <div style={{ padding: '2rem', maxWidth: '400px' }}>
      <Card>
        <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <p style={{ margin: 0, color: 'var(--color-text-primary)' }}>
            Static card with an interactive button child. The card itself is not clickable —
            only the button is.
          </p>
          <Button
            variant="primary"
            onClick={() => setActivated((a) => !a)}
          >
            {activated ? 'Activated!' : 'Activate button'}
          </Button>
        </div>
      </Card>
    </div>
  );
}

const cardScenarios: ScenarioDef[] = [
  {
    id: 'static-div',
    label: 'Static div',
    description: 'Simple div card with text content. No interactivity.',
    render: () => <StaticDiv />,
  },
  {
    id: 'article-card',
    label: 'Article card',
    description: 'Card rendered as <article> with heading and body text.',
    render: () => <ArticleCard />,
  },
  {
    id: 'section-card',
    label: 'Section card',
    description: 'Card rendered as <section> with heading and body text.',
    render: () => <SectionCard />,
  },
  {
    id: 'list-item',
    label: 'List items',
    description: 'Three cards rendered as <li> inside a <ul>.',
    render: () => <ListItemCards />,
  },
  {
    id: 'interactive-card',
    label: 'Interactive card',
    description: 'Card with onClick — entire card area is a click target. Counter tracks activations.',
    render: () => <InteractiveCardScenario />,
  },
  {
    id: 'keyboard-interaction',
    label: 'Keyboard interaction',
    description: 'Interactive card demonstrating keyboard activation (Enter / Space).',
    render: () => <KeyboardInteractionScenario />,
    instructions: 'Tab to the card, then press Enter or Space to activate it. The activation count increments.',
  },
  {
    id: 'long-content',
    label: 'Long content',
    description: 'Card with a long paragraph and multiple sections — verifies unconstrained height.',
    render: () => <LongContentCard />,
  },
  {
    id: 'card-with-button',
    label: 'Card with button',
    description: 'Static Card (no onClick) containing a Button child — demonstrates nested interactive element.',
    render: () => <CardWithButton />,
  },
];

export default cardScenarios;