import { Skeleton } from '../ui/Skeleton';

// ── Types ─────────────────────────────────────────────────────────────────────

export interface SpecRow {
  label: string;
  value: string;
}

export interface SpecificationTableProps {
  specs: SpecRow[];
  caption?: string;
  loading?: boolean;
}

// ── Component ─────────────────────────────────────────────────────────────────

export function SpecificationTable({
  specs,
  caption,
  loading = false,
}: SpecificationTableProps) {
  if (loading) {
    return (
      <div aria-busy="true" className="flex flex-col gap-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex gap-4">
            <Skeleton variant="text" width="30%" />
            <Skeleton variant="text" width="50%" />
          </div>
        ))}
      </div>
    );
  }

  if (specs.length === 0) return null;

  return (
    <table className="w-full border-collapse text-body-sm font-body">
      {caption && (
        <caption className="text-left text-heading-sm font-heading text-text-heading mb-3 caption-top">
          {caption}
        </caption>
      )}
      <tbody>
        {specs.map((spec, index) => (
          <tr
            key={index}
            className={index % 2 === 1 ? 'bg-bg-secondary' : ''}
          >
            <th
              scope="row"
              className="text-left text-text-secondary font-body py-2 pr-4 pl-2 w-2/5 align-top"
            >
              {spec.label}
            </th>
            <td className="text-text-primary py-2 pr-2 align-top">
              {spec.value}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
