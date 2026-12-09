/**
 * Pagination — page navigation for catalog results.
 *
 * Renders null when totalPages <= 1 (nothing to paginate).
 * Prev/Next buttons use aria-disabled when at bounds — they remain
 * in the tab order so keyboard users can discover the boundary.
 * onPageChange is suppressed (not called) on disabled buttons.
 *
 * domain/ component — no store or router knowledge; caller owns URL state.
 */

import { ChevronLeftIcon, ChevronRightIcon } from '../ui/icons';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  siblingCount?: number;
}

type PageItem = number | 'ellipsis';

function getPageRange(
  currentPage: number,
  totalPages: number,
  siblingCount: number,
): PageItem[] {
  const pagesSet = new Set<number>();
  pagesSet.add(1);
  pagesSet.add(totalPages);
  for (let i = currentPage - siblingCount; i <= currentPage + siblingCount; i++) {
    if (i >= 1 && i <= totalPages) pagesSet.add(i);
  }
  const pages = Array.from(pagesSet).sort((a, b) => a - b);

  const result: PageItem[] = [];
  for (let i = 0; i < pages.length; i++) {
    result.push(pages[i]);
    if (i < pages.length - 1 && pages[i + 1] - pages[i] > 1) {
      result.push('ellipsis');
    }
  }
  return result;
}

const BTN_BASE =
  'inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-button text-body-sm font-body transition-colors duration-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-1';
const BTN_ACTIVE = 'bg-action-primary text-action-fg';
const BTN_DEFAULT =
  'border border-border-default text-text-primary bg-transparent hover:bg-bg-secondary';
const BTN_DISABLED =
  'border border-border-default text-text-muted bg-transparent cursor-not-allowed';

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  siblingCount = 1,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const range = getPageRange(currentPage, totalPages, siblingCount);
  const isPrevDisabled = currentPage === 1;
  const isNextDisabled = currentPage === totalPages;

  return (
    <nav aria-label="Pagination">
      <ul className="flex items-center gap-1 flex-wrap">
        <li>
          <button
            type="button"
            aria-label="Previous page"
            aria-disabled={isPrevDisabled ? true : undefined}
            onClick={isPrevDisabled ? undefined : () => onPageChange(currentPage - 1)}
            className={`${BTN_BASE} ${isPrevDisabled ? BTN_DISABLED : BTN_DEFAULT} px-2`}
          >
            <span className="h-4 w-4">
              <ChevronLeftIcon />
            </span>
          </button>
        </li>

        {range.map((item, index) =>
          item === 'ellipsis' ? (
            <li key={`ellipsis-${index}`}>
              <span
                aria-hidden="true"
                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-text-muted text-body-sm font-body select-none"
              >
                …
              </span>
            </li>
          ) : (
            <li key={item}>
              <button
                type="button"
                aria-label={`Page ${item}`}
                aria-current={item === currentPage ? 'page' : undefined}
                onClick={item !== currentPage ? () => onPageChange(item) : undefined}
                className={`${BTN_BASE} ${item === currentPage ? BTN_ACTIVE : BTN_DEFAULT} px-3`}
              >
                {item}
              </button>
            </li>
          ),
        )}

        <li>
          <button
            type="button"
            aria-label="Next page"
            aria-disabled={isNextDisabled ? true : undefined}
            onClick={isNextDisabled ? undefined : () => onPageChange(currentPage + 1)}
            className={`${BTN_BASE} ${isNextDisabled ? BTN_DISABLED : BTN_DEFAULT} px-2`}
          >
            <span className="h-4 w-4">
              <ChevronRightIcon />
            </span>
          </button>
        </li>
      </ul>
    </nav>
  );
}