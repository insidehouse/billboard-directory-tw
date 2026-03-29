import { describe, it, expect } from 'vitest';
import { BillboardSchema, CityContentSchema } from '../lib/schema';
import billboards from './billboards.json';
import cityContent from './city-content.json';

describe('billboards.json data integrity', () => {
  it('has at least 10 billboard entries', () => {
    expect(billboards.length).toBeGreaterThanOrEqual(10);
  });

  it('every entry passes schema validation', () => {
    for (const billboard of billboards) {
      const result = BillboardSchema.safeParse(billboard);
      expect(result.success, `Billboard "${billboard.id}" failed: ${JSON.stringify(result.error?.issues)}`).toBe(true);
    }
  });

  it('every entry has a unique id', () => {
    const ids = billboards.map((b: { id: string }) => b.id);
    const unique = new Set(ids);
    expect(unique.size).toBe(ids.length);
  });

  it('every entry has valid coordinates in Taiwan region', () => {
    for (const b of billboards) {
      expect(b.lat).toBeGreaterThan(21);
      expect(b.lat).toBeLessThan(26);
      expect(b.lng).toBeGreaterThan(119);
      expect(b.lng).toBeLessThan(123);
    }
  });

  it('covers at least 2 different cities', () => {
    const cities = new Set(billboards.map((b: { city_slug: string }) => b.city_slug));
    expect(cities.size).toBeGreaterThanOrEqual(2);
  });

  it('covers at least 2 different billboard types', () => {
    const types = new Set(billboards.map((b: { type: string }) => b.type));
    expect(types.size).toBeGreaterThanOrEqual(2);
  });
});

describe('city-content.json data integrity', () => {
  it('has at least 2 city entries', () => {
    expect(Object.keys(cityContent).length).toBeGreaterThanOrEqual(2);
  });

  it('every entry passes schema validation', () => {
    for (const [slug, content] of Object.entries(cityContent)) {
      const result = CityContentSchema.safeParse({ ...content, slug });
      expect(result.success, `City "${slug}" failed validation`).toBe(true);
    }
  });

  it('every city referenced in billboards has content', () => {
    const billboardCities = new Set(billboards.map((b: { city_slug: string }) => b.city_slug));
    for (const city of billboardCities) {
      expect(cityContent).toHaveProperty(city);
    }
  });
});
