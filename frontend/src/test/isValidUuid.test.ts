import { describe, it, expect } from 'vitest';
import { isValidUuid } from '../utils/isValidUuid';

const VALID_V4 = '550e8400-e29b-41d4-a716-446655440000';
const VALID_V1 = '6ba7b810-9dad-11d1-80b4-00c04fd430c8';

describe('isValidUuid', () => {
  it('accepts a valid UUID v4', () => {
    expect(isValidUuid(VALID_V4)).toBe(true);
  });

  it('accepts a valid UUID v1', () => {
    expect(isValidUuid(VALID_V1)).toBe(true);
  });

  it('accepts uppercase UUID', () => {
    expect(isValidUuid(VALID_V4.toUpperCase())).toBe(true);
  });

  it('rejects undefined', () => {
    expect(isValidUuid(undefined)).toBe(false);
  });

  it('rejects null', () => {
    expect(isValidUuid(null)).toBe(false);
  });

  it('rejects empty string', () => {
    expect(isValidUuid('')).toBe(false);
  });

  it('rejects arbitrary non-UUID string', () => {
    expect(isValidUuid('some-id')).toBe(false);
    expect(isValidUuid('123')).toBe(false);
    expect(isValidUuid('not-a-uuid-at-all')).toBe(false);
  });

  it('rejects UUID with missing segment', () => {
    expect(isValidUuid('550e8400-e29b-41d4-a716')).toBe(false);
  });

  it('rejects UUID with extra characters', () => {
    expect(isValidUuid(`${VALID_V4}x`)).toBe(false);
  });

  it('rejects UUID with wrong variant character', () => {
    // variant byte must be 8, 9, a, or b
    expect(isValidUuid('550e8400-e29b-41d4-c716-446655440000')).toBe(false);
  });

  // ── Regression: enabled guard behavior ───────────────────────────────────
  // These mirror what happens when useProduct / useCategory receive non-UUID
  // ids such as "cat-1" test fixtures.

  it('rejects legacy test fixture id "cat-1"', () => {
    expect(isValidUuid('cat-1')).toBe(false);
  });

  it('rejects legacy test fixture id "prod-1"', () => {
    expect(isValidUuid('prod-1')).toBe(false);
  });

  it('rejects slug-style strings', () => {
    expect(isValidUuid('laptops')).toBe(false);
    expect(isValidUuid('gaming-laptops')).toBe(false);
  });
});