import type { ProductParameter } from '../../types/api';
import type { ThemeName } from '../../types/theme';

// ── Types ─────────────────────────────────────────────────────────────────────

interface SpecBadgeProps {
  parameters: ProductParameter[];
  theme: ThemeName;
}

// ── Constants ─────────────────────────────────────────────────────────────────

// Professional shows GPU + RAM + CPU; Premium and Gaming show GPU + RAM only.
const SPEC_KEYS: Record<ThemeName, string[]> = {
  professional: ['gpu', 'ram', 'cpu'],
  premium:      ['gpu', 'ram'],
  gaming:       ['gpu', 'ram'],
};

// ── Component ─────────────────────────────────────────────────────────────────

export function SpecBadge({ parameters, theme }: SpecBadgeProps) {
  const targetKeys = SPEC_KEYS[theme];
  const badges = parameters.filter((p) => targetKeys.includes(p.key.toLowerCase()));

  if (badges.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {badges.map((p) => (
        <span
          key={p.key}
          className="inline-flex items-center font-body text-caption font-medium px-2 py-0.5 bg-spec-badge-bg text-spec-badge-text rounded-spec-badge"
        >
          {p.unit ? `${p.name}: ${p.value} ${p.unit}` : `${p.name}: ${p.value}`}
        </span>
      ))}
    </div>
  );
}
