import type { ProductParameter } from '../../types/api';

// ── Constants ─────────────────────────────────────────────────────────────────

// CPU visibility is theme-controlled via --spec-badge-cpu-display CSS token.
// Professional: visible (inline-flex). Premium/Gaming: hidden (none).
const BADGE_KEYS = ['gpu', 'ram', 'cpu'];

// ── Component ─────────────────────────────────────────────────────────────────

export function SpecBadge({ parameters }: { parameters: ProductParameter[] }) {
  const badges = parameters.filter((p) => BADGE_KEYS.includes(p.key.toLowerCase()));

  if (badges.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {badges.map((p) => {
        const isCpu = p.key.toLowerCase() === 'cpu';
        return (
          <span key={p.key} className={isCpu ? 'spec-badge-cpu' : undefined}>
            <span className="inline-flex items-center font-body text-caption font-medium px-2 py-0.5 bg-spec-badge-bg text-spec-badge-text rounded-spec-badge">
              {p.unit ? `${p.name}: ${p.value} ${p.unit}` : `${p.name}: ${p.value}`}
            </span>
          </span>
        );
      })}
    </div>
  );
}