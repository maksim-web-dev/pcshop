import { describe, it, expect } from 'vitest';
import {
  REGISTRY,
  REGISTRY_BY_GROUP,
  GROUP_LABELS,
  ALL_GROUPS,
  findEntry,
  filterRegistry,
} from '../showcase/registry';
import type { ComponentGroup } from '../showcase/types';

// ── Catalog inventory ─────────────────────────────────────────────────────────

describe('REGISTRY — catalog inventory', () => {
  it('contains exactly 43 entries', () => {
    expect(REGISTRY).toHaveLength(43);
  });

  it('all catalog numbers 1–43 are present', () => {
    const numbers = new Set(REGISTRY.map((e) => e.catalogNumber));
    for (let n = 1; n <= 43; n++) {
      expect(numbers.has(n), `catalog number ${n} is missing`).toBe(true);
    }
  });

  it('all component ids are unique', () => {
    const ids = REGISTRY.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('all catalog numbers are unique', () => {
    const numbers = REGISTRY.map((e) => e.catalogNumber);
    expect(new Set(numbers).size).toBe(numbers.length);
  });

  it('all entries have non-empty id, name, and specRef', () => {
    for (const entry of REGISTRY) {
      expect(entry.id.trim().length, `${entry.name} id is empty`).toBeGreaterThan(0);
      expect(entry.name.trim().length, `entry ${entry.id} name is empty`).toBeGreaterThan(0);
      expect(entry.specRef.trim().length, `${entry.name} specRef is empty`).toBeGreaterThan(0);
    }
  });
});

// ── Group breakdown ───────────────────────────────────────────────────────────

describe('REGISTRY_BY_GROUP — category grouping', () => {
  it('primitives group has 11 entries', () => {
    expect(REGISTRY_BY_GROUP.primitives).toHaveLength(11);
  });

  it('shell group has 9 entries', () => {
    expect(REGISTRY_BY_GROUP.shell).toHaveLength(9);
  });

  it('product group has 16 entries', () => {
    expect(REGISTRY_BY_GROUP.product).toHaveLength(16);
  });

  it('sections group has 7 entries', () => {
    expect(REGISTRY_BY_GROUP.sections).toHaveLength(7);
  });

  it('total across all groups is 43', () => {
    const total = ALL_GROUPS.reduce(
      (sum, g) => sum + REGISTRY_BY_GROUP[g].length,
      0,
    );
    expect(total).toBe(43);
  });

  it('ALL_GROUPS has 4 entries in correct order', () => {
    expect(ALL_GROUPS).toEqual(['primitives', 'shell', 'product', 'sections']);
  });

  it('GROUP_LABELS has a label for every group', () => {
    for (const group of ALL_GROUPS) {
      expect(GROUP_LABELS[group].trim().length).toBeGreaterThan(0);
    }
  });

  it('all entries in each group have the correct group field', () => {
    for (const group of ALL_GROUPS) {
      for (const entry of REGISTRY_BY_GROUP[group]) {
        expect(entry.group, `${entry.name} has wrong group`).toBe(group);
      }
    }
  });
});

// ── Implemented vs planned ────────────────────────────────────────────────────

describe('REGISTRY — implementation status', () => {
  it('ThemeSwitcher (#18) has status implemented', () => {
    const entry = REGISTRY.find((e) => e.catalogNumber === 18);
    expect(entry?.status).toBe('implemented');
  });

  it('ThemeSwitcher has scenarios', () => {
    const entry = REGISTRY.find((e) => e.id === 'theme-switcher');
    expect(Array.isArray(entry?.scenarios)).toBe(true);
    expect(entry?.scenarios!.length).toBeGreaterThan(0);
  });

  it('ThemeSwitcher is marked store-connected', () => {
    const entry = REGISTRY.find((e) => e.id === 'theme-switcher');
    expect(entry?.storeConnected).toBe(true);
  });

  it('planned entries have no scenarios field', () => {
    const planned = REGISTRY.filter((e) => e.status === 'planned');
    for (const entry of planned) {
      expect(entry.scenarios, `${entry.name} should have no scenarios`).toBeUndefined();
    }
  });

  it('Button (#1) is implemented (Step 37)', () => {
    const entry = REGISTRY.find((e) => e.catalogNumber === 1);
    expect(entry?.status).toBe('implemented');
  });

  it('IconButton (#2) is implemented (Step 37)', () => {
    const entry = REGISTRY.find((e) => e.catalogNumber === 2);
    expect(entry?.status).toBe('implemented');
  });

  it('Spinner (#9) is implemented (Step 37)', () => {
    const entry = REGISTRY.find((e) => e.catalogNumber === 9);
    expect(entry?.status).toBe('implemented');
  });

  it('implemented components (Button, IconButton, Spinner, ThemeSwitcher) have scenarios', () => {
    const implementedIds = ['button', 'icon-button', 'spinner', 'theme-switcher'];
    for (const id of implementedIds) {
      const entry = REGISTRY.find((e) => e.id === id);
      expect(Array.isArray(entry?.scenarios), `${id} should have scenarios`).toBe(true);
      expect(entry?.scenarios!.length, `${id} should have at least 1 scenario`).toBeGreaterThan(0);
    }
  });
});

// ── findEntry ─────────────────────────────────────────────────────────────────

describe('findEntry', () => {
  it('returns correct entry for known group/id', () => {
    const entry = findEntry('shell', 'theme-switcher');
    expect(entry?.name).toBe('ThemeSwitcher');
    expect(entry?.catalogNumber).toBe(18);
  });

  it('returns undefined for unknown component id', () => {
    expect(findEntry('shell', 'nonexistent')).toBeUndefined();
  });

  it('returns undefined for unknown group', () => {
    expect(findEntry('unknown' as ComponentGroup, 'theme-switcher')).toBeUndefined();
  });

  it('does not cross groups (button is primitives, not shell)', () => {
    expect(findEntry('shell', 'button')).toBeUndefined();
    expect(findEntry('primitives', 'button')).toBeDefined();
  });
});

// ── filterRegistry ────────────────────────────────────────────────────────────

describe('filterRegistry — component filtering', () => {
  it('empty query returns all 43 entries', () => {
    expect(filterRegistry('')).toHaveLength(43);
  });

  it('whitespace-only query returns all entries', () => {
    expect(filterRegistry('   ')).toHaveLength(43);
  });

  it('exact name match (case-insensitive)', () => {
    const results = filterRegistry('ThemeSwitcher');
    expect(results.some((e) => e.id === 'theme-switcher')).toBe(true);
  });

  it('lowercase partial match on name', () => {
    const results = filterRegistry('theme');
    expect(results.some((e) => e.id === 'theme-switcher')).toBe(true);
  });

  it('partial match on id segment', () => {
    const results = filterRegistry('filter');
    const ids = results.map((e) => e.id);
    expect(ids).toContain('filter-panel');
    expect(ids).toContain('filter-chip');
    expect(ids).toContain('filter-section');
  });

  it('no match returns empty array', () => {
    expect(filterRegistry('xyznonexistent')).toHaveLength(0);
  });
});

// ── Scenario ids ──────────────────────────────────────────────────────────────

describe('ThemeSwitcher scenarios', () => {
  const entry = REGISTRY.find((e) => e.id === 'theme-switcher')!;

  it('scenario ids are unique within the component', () => {
    const ids = entry.scenarios!.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('every scenario has id and label', () => {
    for (const s of entry.scenarios!) {
      expect(s.id.trim().length).toBeGreaterThan(0);
      expect(s.label.trim().length).toBeGreaterThan(0);
    }
  });

  it('icon-variant scenario has a render function', () => {
    const s = entry.scenarios!.find((s) => s.id === 'icon-variant');
    expect(typeof s?.render).toBe('function');
  });

  it('list-variant scenario has a render function', () => {
    const s = entry.scenarios!.find((s) => s.id === 'list-variant');
    expect(typeof s?.render).toBe('function');
  });
});