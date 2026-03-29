import { useState, useMemo } from 'react';

const PRICE_RANGES: Record<string, Record<string, [number, number]>> = {
  t_bar: {
    taipei: [100000, 200000],
    newtaipei: [60000, 120000],
    taichung: [60000, 150000],
    kaohsiung: [50000, 120000],
    default: [50000, 150000],
  },
  wall: {
    taipei: [30000, 150000],
    newtaipei: [15000, 60000],
    taichung: [15000, 60000],
    kaohsiung: [10000, 50000],
    default: [15000, 80000],
  },
  led: {
    taipei: [50000, 200000],
    newtaipei: [20000, 80000],
    taichung: [20000, 100000],
    kaohsiung: [15000, 80000],
    default: [20000, 100000],
  },
  bus_shelter: {
    taipei: [8000, 20000],
    newtaipei: [5000, 12000],
    taichung: [4000, 10000],
    kaohsiung: [3000, 10000],
    default: [3000, 15000],
  },
};

const TYPE_LABELS: Record<string, string> = {
  t_bar: 'T霸（國道）',
  wall: '牆面廣告',
  led: 'LED電視牆',
  bus_shelter: '公車候車亭',
};

const CITY_LABELS: Record<string, string> = {
  taipei: '台北',
  newtaipei: '新北',
  taichung: '台中',
  kaohsiung: '高雄',
};

const DURATION_DISCOUNTS: Record<string, number> = {
  '1': 1.0,
  '3': 0.95,
  '6': 0.90,
  '12': 0.85,
};

export default function PricingCalculator() {
  const [type, setType] = useState('wall');
  const [city, setCity] = useState('taipei');
  const [duration, setDuration] = useState('1');

  const estimate = useMemo(() => {
    const ranges = PRICE_RANGES[type];
    if (!ranges) return null;

    const [min, max] = ranges[city] ?? ranges.default;
    const discount = DURATION_DISCOUNTS[duration] ?? 1;
    const months = parseInt(duration);

    return {
      monthlyMin: Math.round(min * discount),
      monthlyMax: Math.round(max * discount),
      totalMin: Math.round(min * discount * months),
      totalMax: Math.round(max * discount * months),
      discount: discount < 1 ? Math.round((1 - discount) * 100) : 0,
    };
  }, [type, city, duration]);

  const fmt = (n: number) => `NT$${n.toLocaleString('en-US')}`;

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-6">
      <h3 className="text-lg font-semibold text-gray-900">戶外廣告費用計算機</h3>
      <p className="mt-1 text-sm text-gray-500">估算你的廣告看板預算</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div>
          <label className="block text-sm font-medium text-gray-700">看板類型</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
          >
            {Object.entries(TYPE_LABELS).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">城市</label>
          <select
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
          >
            {Object.entries(CITY_LABELS).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">刊登時長</label>
          <select
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-sm"
          >
            <option value="1">1 個月</option>
            <option value="3">3 個月</option>
            <option value="6">6 個月</option>
            <option value="12">1 年</option>
          </select>
        </div>
      </div>

      {estimate && (
        <div className="mt-6 rounded-lg bg-blue-50 p-5">
          <div className="text-center">
            <p className="text-sm text-gray-500">預估月租費用</p>
            <p className="mt-1 text-2xl font-bold text-blue-600">
              {fmt(estimate.monthlyMin)} – {fmt(estimate.monthlyMax)}
            </p>
            {estimate.discount > 0 && (
              <p className="mt-1 text-xs text-green-600">長期合約優惠 {estimate.discount}% off</p>
            )}
          </div>

          <div className="mt-4 border-t border-blue-100 pt-4 text-center">
            <p className="text-sm text-gray-500">預估總費用（{duration} 個月）</p>
            <p className="mt-1 text-lg font-semibold text-gray-900">
              {fmt(estimate.totalMin)} – {fmt(estimate.totalMax)}
            </p>
          </div>
        </div>
      )}

      <p className="mt-4 text-xs text-gray-400">
        以上為參考估算，實際費用依版位地段、尺寸、流量等因素而異。
      </p>

      <a
        href="/billboards/"
        className="mt-4 block rounded-lg bg-blue-600 px-4 py-2.5 text-center text-sm font-medium text-white transition hover:bg-blue-700"
      >
        瀏覽實際版位與報價 →
      </a>
    </div>
  );
}
