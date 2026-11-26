import React, { useState } from 'react';
import { Copy, FileText, Minus, Palette, Plus, RotateCcw } from 'lucide-react';
import { ItemCategory, PricingConfig, QuickMode } from '../types';
import { computeQuick, formatNum } from '../utils/pricing';

interface QuickCopyCalculatorProps {
  pricing: PricingConfig;
  onAddToCart: (item: { title: string; category: ItemCategory; unitPrice: number }) => void;
  onShowToast: (message: string) => void;
}

export const QuickCopyCalculator: React.FC<QuickCopyCalculatorProps> = ({
  pricing,
  onAddToCart,
  onShowToast,
}) => {
  const [quickMode, setQuickMode] = useState<QuickMode>('bw1');
  const [count, setCount] = useState<number>(0);

  const calc = computeQuick(count, quickMode, pricing);

  const adjustCount = (delta: number) => {
    setCount((prev) => Math.max(0, prev + delta));
  };

  const resetForm = () => {
    setCount(0);
  };

  const handleAdd = () => {
    if (calc.count <= 0) {
      onShowToast('أدخل عدد الأوراق أولاً');
      return;
    }

    const sheetWord = calc.count === 1 ? 'ورقة' : calc.count <= 10 ? 'أوراق' : 'ورقة';
    onAddToCart({
      title: `استنساخ ${calc.modeLabel} (${calc.count} ${sheetWord})`,
      category: 'استنساخ',
      unitPrice: calc.total,
    });
    resetForm();
    onShowToast('تمت إضافة الاستنساخ إلى الوصل');
  };

  const modes: Array<{
    id: QuickMode;
    title: string;
    subtitle: string;
    price: number;
    icon: React.ReactNode;
  }> = [
    {
      id: 'bw1',
      title: 'عادي - وجه واحد',
      subtitle: `الورقة بـ ${formatNum(pricing.quickBw1Price)} دينار`,
      price: pricing.quickBw1Price,
      icon: <FileText className="w-4 h-4" />,
    },
    {
      id: 'bw2',
      title: 'عادي - وجهين',
      subtitle: `وجه وضهر بـ ${formatNum(pricing.quickBw2Price)} دينار`,
      price: pricing.quickBw2Price,
      icon: <Copy className="w-4 h-4" />,
    },
    {
      id: 'color',
      title: 'ملون (وجه/وجهين)',
      subtitle: `الورقة بـ ${formatNum(pricing.quickColorPrice)} دينار`,
      price: pricing.quickColorPrice,
      icon: <Palette className="w-4 h-4" />,
    },
  ];

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-amber-600 shrink-0" />
            <label htmlFor="quickCountInput" className="text-base sm:text-lg font-extrabold text-slate-900">
              استنساخ الورق السريع (بالورقة)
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

        {/* خيارات الاستنساخ الثلاثة */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mb-5">
          {modes.map((mode) => {
            const active = quickMode === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => setQuickMode(mode.id)}
                className={`text-right rounded-xl p-3.5 border transition-all ${
                  active
                    ? 'border-amber-600 bg-amber-50 text-slate-900 ring-1 ring-amber-600/20'
                    : 'border-slate-200 bg-white hover:border-slate-300 text-slate-800'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className={active ? 'text-amber-700' : 'text-slate-500'}>{mode.icon}</span>
                  <span
                    className={`text-xs font-black tabular-nums ${
                      active ? 'text-amber-800' : 'text-slate-700'
                    }`}
                  >
                    {formatNum(mode.price)} د.ع
                  </span>
                </div>
                <div className="font-extrabold text-sm">{mode.title}</div>
                <div className="text-[11px] text-slate-500 mt-0.5 tabular-nums">{mode.subtitle}</div>
              </button>
            );
          })}
        </div>

        {/* عدد الأوراق */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => adjustCount(-1)}
            aria-label="إنقاص ورقة"
            className="w-14 h-15 rounded-xl bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-700 flex items-center justify-center border border-slate-200 transition-all shrink-0"
          >
            <Minus className="w-5 h-5" />
          </button>

          <div className="relative flex-grow">
            <input
              id="quickCountInput"
              type="number"
              min={0}
              inputMode="numeric"
              value={count === 0 ? '' : count}
              placeholder="0"
              onChange={(e) => setCount(Math.max(0, parseInt(e.target.value, 10) || 0))}
              className="w-full h-15 text-center text-3xl sm:text-4xl font-black text-slate-900 bg-slate-50 border border-slate-300 focus:border-amber-600 focus:bg-white focus:ring-2 focus:ring-amber-600/15 rounded-xl outline-none transition-all tabular-nums"
            />
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 pointer-events-none">
              ورقة / نسخة
            </span>
          </div>

          <button
            type="button"
            onClick={() => adjustCount(1)}
            aria-label="زيادة ورقة"
            className="w-14 h-15 rounded-xl bg-amber-600 hover:bg-amber-700 active:scale-95 text-white flex items-center justify-center transition-all shrink-0"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        {/* أزرار سريعة للأوراق */}
        <div className="grid grid-cols-5 gap-2 mt-3">
          {[1, 2, 3, 5, 10].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => setCount(num)}
              className={`py-2.5 rounded-xl font-bold text-xs sm:text-sm border transition-colors tabular-nums ${
                count === num
                  ? 'bg-amber-600 text-white border-amber-600'
                  : 'bg-slate-50 hover:bg-amber-50 text-slate-700 hover:text-amber-800 border-slate-200'
              }`}
            >
              {num} {num <= 2 ? 'ورقة' : 'أوراق'}
            </button>
          ))}
        </div>

        {/* زر الإضافة للوصل */}
        <button
          type="button"
          onClick={handleAdd}
          className="w-full mt-4 bg-amber-600 hover:bg-amber-700 active:scale-[0.98] text-white font-extrabold py-3.5 px-5 rounded-xl transition-all flex items-center justify-center gap-2 text-base"
        >
          <Plus className="w-4 h-4" />
          <span>إضافة الاستنساخ للوصل</span>
        </button>
      </div>

      {/* بطاقة النتيجة الفورية */}
      <div className="rounded-2xl p-5 bg-slate-900 text-white border border-slate-800">
        <div className="flex items-center justify-between text-xs text-slate-300 font-semibold">
          <span>سعر الاستنساخ السريع</span>
          <span className="tabular-nums text-slate-200">
            {calc.modeLabel} · {formatNum(calc.unitPrice)} د.ع
          </span>
        </div>

        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-4xl sm:text-5xl font-black text-amber-400 tabular-nums">
            {formatNum(calc.total)}
          </span>
          <span className="text-sm font-bold text-slate-300">دينار عراقي</span>
        </div>
      </div>
    </div>
  );
};
