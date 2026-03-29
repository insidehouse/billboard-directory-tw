import { describe, it, expect } from 'vitest';
import {
  formatPrice,
  formatDimensions,
  formatArea,
  getBillboardTypeLabel,
  getAvailabilityLabel,
  filterBillboards,
  sortBillboards,
  groupBillboardsByCity,
  getUniqueCities,
  getUniqueTypes,
  generateSlug,
} from './utils';
import type { Billboard } from './schema';

const makeBillboard = (overrides: Partial<Billboard> = {}): Billboard => ({
  id: 'test-001',
  name: '測試看板',
  type: 'wall',
  city: '台北',
  city_slug: 'taipei',
  district: '信義區',
  address: '台北市信義區',
  lat: 25.033,
  lng: 121.565,
  ...overrides,
});

describe('formatPrice', () => {
  it('formats price range with both min and max', () => {
    expect(formatPrice(15000, 30000)).toBe('NT$15,000 – 30,000/月');
  });

  it('formats single price when min equals max', () => {
    expect(formatPrice(50000, 50000)).toBe('NT$50,000/月');
  });

  it('formats with only min', () => {
    expect(formatPrice(10000, undefined)).toBe('NT$10,000起/月');
  });

  it('formats with only max', () => {
    expect(formatPrice(undefined, 80000)).toBe('最高 NT$80,000/月');
  });

  it('returns placeholder when no price', () => {
    expect(formatPrice(undefined, undefined)).toBe('洽詢');
  });

  it('supports custom price unit', () => {
    expect(formatPrice(100000, 200000, 'year')).toBe('NT$100,000 – 200,000/年');
  });
});

describe('formatDimensions', () => {
  it('formats width × height', () => {
    expect(formatDimensions(12, 8)).toBe('12m × 8m');
  });

  it('returns empty string when dimensions missing', () => {
    expect(formatDimensions(undefined, undefined)).toBe('');
  });

  it('handles partial dimensions', () => {
    expect(formatDimensions(12, undefined)).toBe('寬 12m');
    expect(formatDimensions(undefined, 8)).toBe('高 8m');
  });
});

describe('formatArea', () => {
  it('calculates area from dimensions', () => {
    expect(formatArea(12, 8)).toBe('96 m²');
  });

  it('returns empty when dimensions missing', () => {
    expect(formatArea(undefined, 8)).toBe('');
  });
});

describe('getBillboardTypeLabel', () => {
  it('returns Chinese label for each type', () => {
    expect(getBillboardTypeLabel('t_bar')).toBe('T霸');
    expect(getBillboardTypeLabel('wall')).toBe('牆面廣告');
    expect(getBillboardTypeLabel('led')).toBe('LED電視牆');
    expect(getBillboardTypeLabel('bus_shelter')).toBe('公車候車亭');
    expect(getBillboardTypeLabel('mrt')).toBe('捷運廣告');
    expect(getBillboardTypeLabel('rooftop')).toBe('頂樓廣告');
    expect(getBillboardTypeLabel('bridge')).toBe('橋體廣告');
    expect(getBillboardTypeLabel('other')).toBe('其他');
  });
});

describe('getAvailabilityLabel', () => {
  it('returns Chinese label for each status', () => {
    expect(getAvailabilityLabel('available')).toBe('可租');
    expect(getAvailabilityLabel('occupied')).toBe('已租出');
    expect(getAvailabilityLabel('unknown')).toBe('洽詢');
  });
});

describe('filterBillboards', () => {
  const billboards: Billboard[] = [
    makeBillboard({ id: '1', city_slug: 'taipei', type: 'wall', price_min: 10000 }),
    makeBillboard({ id: '2', city_slug: 'taipei', type: 'led', price_min: 50000 }),
    makeBillboard({ id: '3', city_slug: 'taichung', city: '台中', type: 'wall', price_min: 8000 }),
    makeBillboard({ id: '4', city_slug: 'kaohsiung', city: '高雄', type: 't_bar', price_min: 80000 }),
  ];

  it('returns all when no filters', () => {
    expect(filterBillboards(billboards, {}).length).toBe(4);
  });

  it('filters by city', () => {
    const result = filterBillboards(billboards, { city_slug: 'taipei' });
    expect(result.length).toBe(2);
    expect(result.every((b) => b.city_slug === 'taipei')).toBe(true);
  });

  it('filters by type', () => {
    const result = filterBillboards(billboards, { type: 'wall' });
    expect(result.length).toBe(2);
  });

  it('filters by both city and type', () => {
    const result = filterBillboards(billboards, { city_slug: 'taipei', type: 'wall' });
    expect(result.length).toBe(1);
    expect(result[0].id).toBe('1');
  });

  it('returns empty array when no matches', () => {
    const result = filterBillboards(billboards, { city_slug: 'tainan' });
    expect(result.length).toBe(0);
  });
});

describe('sortBillboards', () => {
  const billboards: Billboard[] = [
    makeBillboard({ id: 'a', name: 'C看板', price_min: 30000 }),
    makeBillboard({ id: 'b', name: 'A看板', price_min: 10000 }),
    makeBillboard({ id: 'c', name: 'B看板', price_min: 50000 }),
  ];

  it('sorts by price ascending', () => {
    const sorted = sortBillboards(billboards, 'price_asc');
    expect(sorted[0].id).toBe('b');
    expect(sorted[2].id).toBe('c');
  });

  it('sorts by price descending', () => {
    const sorted = sortBillboards(billboards, 'price_desc');
    expect(sorted[0].id).toBe('c');
  });

  it('sorts by name', () => {
    const sorted = sortBillboards(billboards, 'name');
    expect(sorted[0].name).toBe('A看板');
  });

  it('puts billboards without price at end when sorting by price', () => {
    const withNoPrice = [...billboards, makeBillboard({ id: 'd', name: 'D看板' })];
    const sorted = sortBillboards(withNoPrice, 'price_asc');
    expect(sorted[3].id).toBe('d');
  });
});

describe('groupBillboardsByCity', () => {
  const billboards: Billboard[] = [
    makeBillboard({ id: '1', city_slug: 'taipei' }),
    makeBillboard({ id: '2', city_slug: 'taipei' }),
    makeBillboard({ id: '3', city_slug: 'taichung', city: '台中' }),
  ];

  it('groups billboards by city_slug', () => {
    const grouped = groupBillboardsByCity(billboards);
    expect(Object.keys(grouped)).toEqual(['taipei', 'taichung']);
    expect(grouped.taipei.length).toBe(2);
    expect(grouped.taichung.length).toBe(1);
  });
});

describe('getUniqueCities', () => {
  it('returns unique city entries', () => {
    const billboards: Billboard[] = [
      makeBillboard({ city: '台北', city_slug: 'taipei' }),
      makeBillboard({ city: '台北', city_slug: 'taipei' }),
      makeBillboard({ city: '台中', city_slug: 'taichung' }),
    ];
    const cities = getUniqueCities(billboards);
    expect(cities.length).toBe(2);
    expect(cities.map((c) => c.slug)).toContain('taipei');
    expect(cities.map((c) => c.slug)).toContain('taichung');
  });
});

describe('getUniqueTypes', () => {
  it('returns unique billboard types', () => {
    const billboards: Billboard[] = [
      makeBillboard({ type: 'wall' }),
      makeBillboard({ type: 'wall' }),
      makeBillboard({ type: 'led' }),
    ];
    const types = getUniqueTypes(billboards);
    expect(types).toEqual(['wall', 'led']);
  });
});

describe('generateSlug', () => {
  it('generates slug from Chinese text', () => {
    expect(generateSlug('taipei', 'xinyi', 'wall', '001')).toBe('taipei-xinyi-wall-001');
  });

  it('handles missing parts gracefully', () => {
    expect(generateSlug('taipei', '', 'led', '002')).toBe('taipei-led-002');
  });
});
