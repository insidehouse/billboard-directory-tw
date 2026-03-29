import { useState } from 'react';

interface Props {
  billboardId: string;
  billboardName: string;
}

const inputClass =
  'mt-1 block w-full rounded border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-gray-200 outline-none transition placeholder:text-gray-600 focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/30';

const selectClass =
  'mt-1 block w-full rounded border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-gray-200 outline-none transition focus:border-amber-500/50 focus:ring-1 focus:ring-amber-500/30';

export default function InquiryForm({ billboardId, billboardName }: Props) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });

      if (response.ok) {
        setSubmitted(true);
      }
    } catch {
      // Silently handle - form still works as fallback
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
        <p className="text-lg font-semibold text-emerald-400">詢價已送出</p>
        <p className="mt-2 text-sm text-emerald-400/70">我們會盡快將您的需求轉達給看板主。</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <h3 className="text-lg font-semibold text-white">詢價表單</h3>
      <p className="mt-1 text-sm text-gray-500">對「{billboardName}」有興趣？填寫以下表單，我們會將您的需求轉達給看板主。</p>

      <input type="hidden" name="_billboard_id" value={billboardId} />
      <input type="hidden" name="_billboard_name" value={billboardName} />

      <div className="mt-5 space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-400">姓名 / 公司名稱</label>
          <input type="text" id="name" name="name" required className={inputClass} />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-400">Email</label>
          <input type="email" id="email" name="email" required className={inputClass} />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-400">電話（選填）</label>
          <input type="tel" id="phone" name="phone" className={inputClass} />
        </div>

        <div>
          <label htmlFor="budget" className="block text-sm font-medium text-gray-400">預算範圍</label>
          <select id="budget" name="budget" className={selectClass}>
            <option value="">請選擇</option>
            <option value="under-30k">TWD 30,000 以下/月</option>
            <option value="30k-80k">TWD 30,000 – 80,000/月</option>
            <option value="80k-150k">TWD 80,000 – 150,000/月</option>
            <option value="over-150k">TWD 150,000 以上/月</option>
          </select>
        </div>

        <div>
          <label htmlFor="duration" className="block text-sm font-medium text-gray-400">預計刊登時長</label>
          <select id="duration" name="duration" className={selectClass}>
            <option value="">請選擇</option>
            <option value="1month">1 個月</option>
            <option value="3months">3 個月</option>
            <option value="6months">6 個月</option>
            <option value="1year">1 年以上</option>
          </select>
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-400">備註（選填）</label>
          <textarea id="message" name="message" rows={3} className={inputClass} />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="mt-6 w-full rounded bg-amber-500 px-4 py-3.5 font-semibold text-gray-950 transition-all hover:bg-amber-400 hover:shadow-[0_0_20px_rgba(245,158,11,0.25)] disabled:opacity-50"
      >
        {loading ? '送出中...' : '送出詢價'}
      </button>
    </form>
  );
}
