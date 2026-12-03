import { describe, it, expect } from 'vitest';
import { buildBaseUrl } from '../services/api';

describe('buildBaseUrl', () => {
  it('appends /api when no suffix present', () => {
    expect(buildBaseUrl('http://localhost:4000')).toBe('http://localhost:4000/api');
  });

  it('removes trailing slash before appending /api', () => {
    expect(buildBaseUrl('http://localhost:4000/')).toBe('http://localhost:4000/api');
  });

  it('does not duplicate /api when already present', () => {
    expect(buildBaseUrl('http://localhost:4000/api')).toBe('http://localhost:4000/api');
  });

  it('removes trailing slash from existing /api/ suffix', () => {
    expect(buildBaseUrl('http://localhost:4000/api/')).toBe('http://localhost:4000/api');
  });

  it('uses default host when value is undefined', () => {
    expect(buildBaseUrl(undefined)).toBe('http://localhost:4000/api');
  });

  it('works with Docker service hostname', () => {
    expect(buildBaseUrl('http://backend:4000')).toBe('http://backend:4000/api');
  });

  it('works with production HTTPS URL', () => {
    expect(buildBaseUrl('https://api.example.com')).toBe('https://api.example.com/api');
  });

  it('does not duplicate /api with HTTPS', () => {
    expect(buildBaseUrl('https://api.example.com/api')).toBe(
      'https://api.example.com/api',
    );
  });
});