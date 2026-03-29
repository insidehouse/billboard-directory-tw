import type { Billboard, BillboardType, Availability } from './schema';

const PRICE_UNIT_LABELS: Record<string, string> = {
  month: '月',
  quarter: '季',
  year: '年',
  campaign: '檔期',
};

const TYPE_LABELS: Record<BillboardType, string> = {
  t_bar: 'T霸',
  wall: '牆面廣告',
  led: 'LED電視牆',
  bus_shelter: '公車候車亭',
  mrt: '捷運廣告',
  rooftop: '頂樓廣告',
  bridge: '橋體廣告',
  other: '其他',
};

const AVAILABILITY_LABELS: Record<Availability, string> = {
  available: '可租',
  occupied: '已租出',
  unknown: '洽詢',
};

export function formatPrice(
  min: number | undefined,
  max: number | undefined,
  unit: string = 'month',
): string {
  const unitLabel = PRICE_UNIT_LABELS[unit] ?? '月';
  const fmt = (n: number) => `NT$${n.toLocaleString('en-US')}`;

  if (min === undefined && max === undefined) return '洽詢';
  if (min !== undefined && max !== undefined) {
    if (min === max) return `${fmt(min)}/${unitLabel}`;
    return `${fmt(min)} – ${max.toLocaleString('en-US')}/${unitLabel}`;
  }
  if (min !== undefined) return `${fmt(min)}起/${unitLabel}`;
  return `最高 ${fmt(max!)}/${unitLabel}`;
}

export function formatDimensions(
  width: number | undefined,
  height: number | undefined,
): string {
  if (width !== undefined && height !== undefined) return `${width}m × ${height}m`;
  if (width !== undefined) return `寬 ${width}m`;
  if (height !== undefined) return `高 ${height}m`;
  return '';
}

export function formatArea(
  width: number | undefined,
  height: number | undefined,
): string {
  if (width === undefined || height === undefined) return '';
  return `${width * height} m²`;
}

export function getBillboardTypeLabel(type: BillboardType): string {
  return TYPE_LABELS[type];
}

export function getAvailabilityLabel(status: Availability): string {
  return AVAILABILITY_LABELS[status];
}

export interface FilterOptions {
  city_slug?: string;
  type?: BillboardType;
}

export function filterBillboards(
  billboards: readonly Billboard[],
  filters: FilterOptions,
): Billboard[] {
  return billboards.filter((b) => {
    if (filters.city_slug && b.city_slug !== filters.city_slug) return false;
    if (filters.type && b.type !== filters.type) return false;
    return true;
  });
}

export type SortKey = 'price_asc' | 'price_desc' | 'name';

export function sortBillboards(
  billboards: readonly Billboard[],
  sortBy: SortKey,
): Billboard[] {
  const sorted = [...billboards];

  switch (sortBy) {
    case 'price_asc':
      return sorted.sort((a, b) => {
        const pa = a.price_min ?? Infinity;
        const pb = b.price_min ?? Infinity;
        return pa - pb;
      });
    case 'price_desc':
      return sorted.sort((a, b) => {
        const pa = a.price_min ?? -Infinity;
        const pb = b.price_min ?? -Infinity;
        return pb - pa;
      });
    case 'name':
      return sorted.sort((a, b) => a.name.localeCompare(b.name, 'zh-TW'));
    default:
      return sorted;
  }
}

export function groupBillboardsByCity(
  billboards: readonly Billboard[],
): Record<string, Billboard[]> {
  const grouped: Record<string, Billboard[]> = {};
  for (const b of billboards) {
    const key = b.city_slug;
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(b);
  }
  return grouped;
}

export function getUniqueCities(
  billboards: readonly Billboard[],
): Array<{ name: string; slug: string }> {
  const seen = new Map<string, string>();
  for (const b of billboards) {
    if (!seen.has(b.city_slug)) {
      seen.set(b.city_slug, b.city);
    }
  }
  return Array.from(seen.entries()).map(([slug, name]) => ({ slug, name }));
}

export function getUniqueTypes(billboards: readonly Billboard[]): BillboardType[] {
  const seen = new Set<BillboardType>();
  const result: BillboardType[] = [];
  for (const b of billboards) {
    if (!seen.has(b.type)) {
      seen.add(b.type);
      result.push(b.type);
    }
  }
  return result;
}

export function generateSlug(...parts: string[]): string {
  return parts.filter(Boolean).join('-');
}
