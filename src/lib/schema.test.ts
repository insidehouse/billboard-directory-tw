import { describe, it, expect } from 'vitest';
import {
  BillboardSchema,
  CityContentSchema,
  BillboardTypeEnum,
  type Billboard,
  type CityContent,
} from './schema';

describe('BillboardSchema', () => {
  const validBillboard: Billboard = {
    id: 'taipei-xinyi-wall-001',
    name: '信義區基隆路大型牆面廣告',
    type: 'wall',
    city: '台北',
    city_slug: 'taipei',
    district: '信義區',
    address: '台北市信義區基隆路一段200號',
    lat: 25.0330,
    lng: 121.5654,
    owner_name: '聯億廣告',
    owner_phone: '02-2345-6789',
    owner_email: 'info@lianyi.com.tw',
    owner_line: '@lianyi',
    width_m: 12,
    height_m: 8,
    material: 'vinyl',
    illumination: 'backlit',
    facing: 'east',
    daily_traffic: 50000,
    price_min: 80000,
    price_max: 150000,
    price_unit: 'month',
    photos: ['https://example.com/photo1.jpg'],
    availability: 'available',
    google_maps_url: 'https://maps.google.com/?q=25.033,121.5654',
    notes: '三角窗位置，視野極佳',
    last_verified: '2026-03-15',
    data_sources: ['web_research'],
  };

  it('validates a complete valid billboard', () => {
    const result = BillboardSchema.safeParse(validBillboard);
    expect(result.success).toBe(true);
  });

  it('requires mandatory fields', () => {
    const incomplete = { id: 'test', name: 'test' };
    const result = BillboardSchema.safeParse(incomplete);
    expect(result.success).toBe(false);
  });

  it('validates billboard type enum', () => {
    const invalid = { ...validBillboard, type: 'invalid_type' };
    const result = BillboardSchema.safeParse(invalid);
    expect(result.success).toBe(false);
  });

  it('accepts all valid billboard types', () => {
    const types = ['t_bar', 'wall', 'led', 'bus_shelter', 'mrt', 'rooftop', 'bridge', 'other'];
    for (const type of types) {
      const billboard = { ...validBillboard, type };
      const result = BillboardSchema.safeParse(billboard);
      expect(result.success, `type "${type}" should be valid`).toBe(true);
    }
  });

  it('validates availability enum', () => {
    const validStatuses = ['available', 'occupied', 'unknown'];
    for (const status of validStatuses) {
      const billboard = { ...validBillboard, availability: status };
      const result = BillboardSchema.safeParse(billboard);
      expect(result.success, `availability "${status}" should be valid`).toBe(true);
    }
  });

  it('rejects negative price values', () => {
    const negative = { ...validBillboard, price_min: -1000 };
    const result = BillboardSchema.safeParse(negative);
    expect(result.success).toBe(false);
  });

  it('rejects negative dimensions', () => {
    const negative = { ...validBillboard, width_m: -5 };
    const result = BillboardSchema.safeParse(negative);
    expect(result.success).toBe(false);
  });

  it('allows optional fields to be omitted', () => {
    const minimal: Record<string, unknown> = {
      id: 'min-001',
      name: '測試看板',
      type: 'wall',
      city: '台北',
      city_slug: 'taipei',
      district: '信義區',
      address: '台北市信義區',
      lat: 25.033,
      lng: 121.565,
    };
    const result = BillboardSchema.safeParse(minimal);
    expect(result.success).toBe(true);
  });

  it('validates latitude range (-90 to 90)', () => {
    const outOfRange = { ...validBillboard, lat: 100 };
    const result = BillboardSchema.safeParse(outOfRange);
    expect(result.success).toBe(false);
  });

  it('validates longitude range (-180 to 180)', () => {
    const outOfRange = { ...validBillboard, lng: 200 };
    const result = BillboardSchema.safeParse(outOfRange);
    expect(result.success).toBe(false);
  });

  it('validates price_min <= price_max when both provided', () => {
    const inverted = { ...validBillboard, price_min: 200000, price_max: 100000 };
    const result = BillboardSchema.safeParse(inverted);
    expect(result.success).toBe(false);
  });
});

describe('CityContentSchema', () => {
  const validCity: CityContent = {
    name: '台北',
    slug: 'taipei',
    title: '台北市廣告看板出租 | 完整版位資料庫',
    description: '台北市最完整的戶外廣告看板資料庫。瀏覽信義區、大安區、中山區等熱門地段的廣告看板位置、價格與規格。',
    highlights: ['信義商圈', '捷運站周邊', '國道交流道'],
    faq: [
      { q: '台北市廣告看板租金多少？', a: '依地段和尺寸，月租 TWD 15,000 至 200,000 不等。' },
    ],
  };

  it('validates a complete city content', () => {
    const result = CityContentSchema.safeParse(validCity);
    expect(result.success).toBe(true);
  });

  it('requires name and slug', () => {
    const result = CityContentSchema.safeParse({ name: '台北' });
    expect(result.success).toBe(false);
  });

  it('validates FAQ structure', () => {
    const badFaq = { ...validCity, faq: [{ question: 'wrong key' }] };
    const result = CityContentSchema.safeParse(badFaq);
    expect(result.success).toBe(false);
  });
});

describe('BillboardTypeEnum', () => {
  it('has all expected types', () => {
    const expected = ['t_bar', 'wall', 'led', 'bus_shelter', 'mrt', 'rooftop', 'bridge', 'other'];
    expect(BillboardTypeEnum.options).toEqual(expected);
  });
});
