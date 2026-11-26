import React, { useState } from 'react';
import { BookOpen, Check, FolderCheck, Minus, Plus, RotateCcw } from 'lucide-react';
import { BookletType, ItemCategory, PricingConfig } from '../types';
import { computeBooklet, formatNum } from '../utils/pricing';

interface BookletsCalculatorProps {
  pricing: PricingConfig;
  onAddToCart: (item: { title: string; category: ItemCategory; unitPrice: number }) => void;
  onShowToast: (message: string) => void;
}

export const BookletsCalculator: React.FC<BookletsCalculatorProps> = ({
  pricing,
  onAddToCart,
  onShowToast,
}) => {
  const [pagesInput, setPagesInput] = useState<string>('');
  const [bookletType, setBookletType] = useState<BookletType>('bw');
  const [hasCover, setHasCover] = useState<boolean>(false);
  const [customName, setCustomName] = useState<string>('');

  const pages = Math.max(0, parseInt(pagesInput, 10) || 0);
  const calc = computeBooklet(pages, bookletType, hasCover, pricing);

  const adjustPages = (delta: number) => {
    const next = Math.max(0, pages + delta);
    setPagesInput(next === 0 ? '' : String(next));
  };

  const resetForm = () => {
    setPagesInput('');
    setHasCover(false);
    setCustomName('');
  };

  const handleAdd = () => {
    if (calc.pages <= 0 && !calc.hasCover) {
      onShowToast('أدخل عدد صفحات الملزمة أولاً');
      return;
    }

    const trimmedName = customName.trim();
    const typeLabel = bookletType === 'bw' ? 'عادي' : 'ملون';
    const coverSuffix = calc.hasCover ? ' + غلاف وجلاد' : '';

    let title = '';
    if (calc.pages === 0 && calc.hasCover) {
      title = trimmedName ? `${trimmedName} (غلاف وجلاد)` : 'غلاف أمامي + جلاد خلفي';
    } else if (trimmedName) {
      title = `${trimmedName} (${calc.pages} ص ${typeLabel}${coverSuffix})`;
    } else {
      title = `ملزمة ${typeLabel} (${calc.pages} صفحة${coverSuffix})`;
    }

    onAddToCart({
      title,
      category: 'ملزمة',
      unitPrice: calc.total,
    });
    resetForm();
    onShowToast('تمت إضافة الملزمة إلى الوصل');
  };

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-xs">
        {/* عنوان القسم وزر التصفير */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-indigo-600 shrink-0" />
            <label htmlFor="bookletPagesInput" className="text-base sm:text-lg font-extrabold text-slate-900">
              عدد صفحات الملزمة
            </label>
          </div>
          <button
            type="button"
            onClick={resetForm}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-rose-600 px-2.5 py-1.5 rounded-lg hover:bg-rose-50 transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>تصفير</span>
          </button>
        </div>

        {/* حقل إدخال الصفحات مع أزرار الزيادة والنقصان */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => adjustPages(-1)}
            aria-label="إنقاص صفحة"
            className="w-14 h-15 rounded-xl bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-700 flex items-center justify-center border border-slate-200 transition-all shrink-0"
          >
            <Minus className="w-5 h-5" />
          </button>

          <div className="relative flex-grow">
            <input
              id="bookletPagesInput"
              type="number"
              min={0}
              inputMode="numeric"
              placeholder="0"
              value={pagesInput}
              onChange={(e) => setPagesInput(e.target.value)}
              className="w-full h-15 text-center text-3xl sm:text-4xl font-black text-slate-900 bg-slate-50 border border-slate-300 focus:border-indigo-600 focus:bg-white focus:ring-2 focus:ring-indigo-600/15 rounded-xl outline-none transition-all tabular-nums"
            />
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 pointer-events-none">
              صفحة
            </span>
          </div>

          <button
            type="button"
            onClick={() => adjustPages(1)}
            aria-label="زيادة صفحة"
            className="w-14 h-15 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white flex items-center justify-center transition-all shrink-0"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        {/* اختصارات الزيادة السريعة */}
        <div className="grid grid-cols-5 gap-2 mt-3">
          {[4, 8, 16, 50, 100].map((step) => (
            <button
              key={step}
              type="button"
              onClick={() => adjustPages(step)}
              className="py-2.5 rounded-xl bg-slate-50 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 font-bold text-xs sm:text-sm border border-slate-200 hover:border-indigo-200 transition-colors tabular-nums"
            >
              +{step}
            </button>
          ))}
        </div>

        {/* اختيار نوع الطباعة */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
          <button
            type="button"
            onClick={() => setBookletType('bw')}
            className={`text-right rounded-xl p-3.5 border transition-all flex items-center justify-between gap-3 ${
              bookletType === 'bw'
                ? 'border-slate-900 bg-slate-900 text-white'
                : 'border-slate-200 bg-white hover:border-slate-300 text-slate-800'
            }`}
          >
            <div>
              <div className="font-extrabold text-sm sm:text-base">عادي (أسود)</div>
              <div
                className={`text-xs mt-0.5 tabular-nums ${
                  bookletType === 'bw' ? 'text-slate-300' : 'text-slate-500'
                }`}
              >
                كل {pricing.bookletBwPagesPerTier} صفحات بـ {formatNum(pricing.bookletTierPrice)} د.ع
              </div>
            </div>
            <span
              className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                bookletType === 'bw'
                  ? 'bg-emerald-400 text-slate-950'
                  : 'border border-slate-300 text-transparent'
              }`}
            >
              <Check className="w-3.5 h-3.5 stroke-[3]" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setBookletType('color')}
            className={`text-right rounded-xl p-3.5 border transition-all flex items-center justify-between gap-3 ${
              bookletType === 'color'
                ? 'border-indigo-700 bg-indigo-700 text-white'
                : 'border-slate-200 bg-white hover:border-indigo-300 text-slate-800'
            }`}
          >
            <div>
              <div className="font-extrabold text-sm sm:text-base">ملون</div>
              <div
                className={`text-xs mt-0.5 tabular-nums ${
                  bookletType === 'color' ? 'text-indigo-100' : 'text-slate-500'
                }`}
              >
                كل {pricing.bookletColorPagesPerTier} صفحات بـ {formatNum(pricing.bookletTierPrice)} د.ع
              </div>
            </div>
            <span
              className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                bookletType === 'color'
                  ? 'bg-emerald-400 text-slate-950'
                  : 'border border-slate-300 text-transparent'
              }`}
            >
              <Check className="w-3.5 h-3.5 stroke-[3]" />
            </span>
          </button>
        </div>

        {/* خيار الغلاف والجلاد */}
        <label
          htmlFor="bookletCoverToggle"
          className={`mt-4 flex items-center justify-between cursor-pointer p-3.5 rounded-xl border transition-colors select-none ${
            hasCover
              ? 'border-indigo-300 bg-indigo-50/70'
              : 'border-slate-200 bg-slate-50/60 hover:bg-slate-50'
          }`}
        >
          <div className="flex items-center gap-3">
            <FolderCheck className={`w-5 h-5 shrink-0 ${hasCover ? 'text-indigo-600' : 'text-slate-500'}`} />
            <div>
              <span className="font-extrabold text-slate-900 block text-sm sm:text-base">
                غلاف أمامي + جلاد خلفي
              </span>
              <span className="text-xs font-bold text-indigo-700 tabular-nums">
                + {formatNum(pricing.bookletCoverPrice)} دينار عراقي
              </span>
            </div>
          </div>

          <div className="relative inline-flex items-center shrink-0">
            <input
              id="bookletCoverToggle"
              type="checkbox"
              checked={hasCover}
              onChange={(e) => setHasCover(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-12 h-6.5 bg-slate-300 rounded-full peer peer-checked:bg-indigo-600 transition-colors after:content-[''] after:absolute after:top-[3px] after:right-[3px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-transform peer-checked:after:-translate-x-[22px]" />
          </div>
        </label>

        {/* اسم الملزمة وزر الإضافة */}
        <div className="flex flex-col sm:flex-row gap-2.5 mt-4">
          <input
            type="text"
            placeholder="اسم الملزمة (اختياري، مثلاً: ملزمة كيمياء)..."
            value={customName}
            onChange={(e) => setCustomName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAdd();
            }}
            className="flex-grow px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-600 focus:bg-white outline-none text-sm font-semibold text-slate-900"
          />
          <button
            type="button"
            onClick={handleAdd}
            className="bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white font-extrabold px-5 py-3 rounded-xl transition-all flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>إضافة للوصل</span>
          </button>
        </div>
      </div>

      {/* بطاقة النتيجة الفورية */}
      <div className="rounded-2xl p-5 bg-slate-900 text-white border border-slate-800">
        <div className="flex items-center justify-between text-xs text-slate-300 font-semibold">
          <span>سعر هذه الملزمة</span>
          <span className="tabular-nums text-slate-200">
            {formatNum(calc.sheets)} ورقة فعلية · {calc.tiers} باقة
          </span>
        </div>

        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-4xl sm:text-5xl font-black text-emerald-400 tabular-nums">
            {formatNum(calc.total)}
          </span>
          <span className="text-sm font-bold text-slate-300">دينار عراقي</span>
        </div>

        {calc.pages > 0 && (
          <p className="text-xs text-slate-300 mt-3 pt-3 border-t border-slate-800 leading-relaxed tabular-nums">
            {calc.freeRemaining > 0 ? (
              <>
                محسوبة على <strong className="text-white">{calc.tiers}</strong> باقة (لحد{' '}
                <strong className="text-white">{calc.maxInTier}</strong> صفحة). متبقي{' '}
                <strong className="text-emerald-400">{calc.freeRemaining}</strong> صفحات مجاناً ضمن نفس
                السعر.
              </>
            ) : (
              <>
                العدد مكتمل على <strong className="text-white">{calc.tiers}</strong> باقة (
                <strong className="text-white">{calc.maxInTier}</strong> صفحة). أي صفحة إضافية تزيد{' '}
                <strong className="text-amber-300">{formatNum(pricing.bookletTierPrice)} د.ع</strong>.
              </>
            )}
          </p>
        )}
      </div>
    </div>
  );
};
