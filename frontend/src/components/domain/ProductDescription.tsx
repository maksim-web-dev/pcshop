// ── Types ─────────────────────────────────────────────────────────────────────

export interface ProductDescriptionProps {
  content: string | null;
}

// ── Component ─────────────────────────────────────────────────────────────────

export function ProductDescription({ content }: ProductDescriptionProps) {
  if (!content) return null;

  // Split on double newlines to get paragraphs; split on single newline for breaks within
  const paragraphs = content.split(/\n\n+/).filter((p) => p.trim());

  if (paragraphs.length === 0) return null;

  return (
    <div className="text-body-base font-body text-text-primary leading-body space-y-3">
      {paragraphs.map((paragraph, index) => (
        <p key={index}>
          {paragraph.split('\n').map((line, lineIndex, arr) => (
            <span key={lineIndex}>
              {line}
              {lineIndex < arr.length - 1 && <br />}
            </span>
          ))}
        </p>
      ))}
    </div>
  );
}
