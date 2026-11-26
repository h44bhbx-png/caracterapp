import React, { useState } from 'react';
import { CreditCard, Folder, Minus, Plus, RotateCcw } from 'lucide-react';
import { ItemCategory, PricingConfig } from '../types';
import { computeIds, formatNum } from '../utils/pricing';

interface IdsCalculatorProps {
  pricing: PricingConfig;
  onAddToCart: (item: { title: string; category: ItemCategory; unitPrice: number }) => void;
  onShowToast: (message: string) => void;
}

export const IdsCalculator: React.FC<IdsCalculatorProps> = ({
  pricing,
  onAddToCart,
  onShowToast,
}) => {
  const [count, setCount] = useState<number>(0);
  const [hasFolder, setHasFolder] = useState<boolean>(false);

  const calc = computeIds(count, hasFolder, pricing);

  const adjustCount = (delta: number) => {
    setCount((prev) => Math.max(0, prev + delta));
  };

  const resetForm = () => {
    setCount(0);
    setHasFolder(false);
  };

  const handleAdd = () => {
    if (calc.count <= 0 && !calc.hasFolder) {
      onShowToast('اختر عدد المستمسكات أولاً');
      return;
    }

    let title = `مستمسكات ملون (${calc.count} بطاقة)`;
    if (calc.count === 0 && calc.hasFolder) {
      title = 'فايل شفاف';
    } else if (calc.hasFolder) {
      title += ' + فايل شفاف';
    }

    onAddToCart({
      title,
      category: 'مستمسكات',
      unitPrice: calc.total,
    });
    resetForm();
    onShowToast('تمت إضافة المستمسكات إلى الوصل');
  };

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <CreditCard className="w-5 h-5 text-emerald-600 shrink-0" />
            <label htmlFor="idCountInput" className="text-base sm:text-lg font-extrabold text-slate-900">
              عدد البطاقات / المستمسكات (ملون)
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

        {/* توضيح قاعدة التسعيرة */}
        <p className="text-xs text-slate-600 bg-emerald-50/70 border border-emerald-200/80 rounded-xl px-3.5 py-2.5 mb-4 leading-relaxed tabular-nums">
          <strong className="text-emerald-900">قاعدة التسعير:</strong> كل 3 بطاقات ملون ={' '}
          <strong className="text-emerald-900">{formatNum(pricing.idPackOfThreePrice)} د.ع</strong> (بطاقة
          واحدة {formatNum(pricing.idSinglePrice)}، بطاقتان أو 3 بـ{' '}
          {formatNum(pricing.idPackOfThreePrice)}، 4 بـ{' '}
          {formatNum(pricing.idPackOfThreePrice + pricing.idSinglePrice)}، 5 أو 6 بـ{' '}
          {formatNum(pricing.idPackOfThreePrice * 2)}).
        </p>

        {/* أزرار الاختيار السريع (1 إلى 6) */}
        <p className="text-xs font-bold text-slate-500 mb-2">اختر العدد مباشرة:</p>
        <div className="grid grid-cols-6 gap-2 mb-4">
          {[1, 2, 3, 4, 5, 6].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => setCount(num)}
              className={`py-3 rounded-xl font-black text-lg transition-all active:scale-95 tabular-nums border ${
                count === num
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-slate-50 hover:bg-emerald-50 text-slate-800 hover:text-emerald-800 border-slate-200'
              }`}
            >
              {num}
            </button>
          ))}
        </div>

        {/* عداد الزيادة والنقصان */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => adjustCount(-1)}
            aria-label="إنقاص بطاقة"
            className="w-14 h-15 rounded-xl bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-700 flex items-center justify-center border border-slate-200 transition-all shrink-0"
          >
            <Minus className="w-5 h-5" />
          </button>

          <div className="relative flex-grow">
            <input
              id="idCountInput"
              type="number"
              min={0}
              inputMode="numeric"
              value={count === 0 ? '' : count}
              placeholder="0"
              onChange={(e) => setCount(Math.max(0, parseInt(e.target.value, 10) || 0))}
              className="w-full h-15 text-center text-3xl font-black text-slate-900 bg-slate-50 border border-slate-300 focus:border-emerald-600 focus:bg-white focus:ring-2 focus:ring-emerald-600/15 rounded-xl outline-none transition-all tabular-nums"
            />
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 pointer-events-none">
              بطاقة / جنسية
            </span>
          </div>

          <button
            type="button"
            onClick={() => adjustCount(1)}
            aria-label="زيادة بطاقة"
            className="w-14 h-15 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white flex items-center justify-center transition-all shrink-0"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        {/* إضافة فايل شفاف */}
        <label
          htmlFor="idFolderToggle"
          className={`mt-4 flex items-center justify-between cursor-pointer p-3.5 rounded-xl border transition-colors select-none ${
            hasFolder
              ? 'border-emerald-300 bg-emerald-50/70'
              : 'border-slate-200 bg-slate-50/60 hover:bg-slate-50'
          }`}
        >
          <div className="flex items-center gap-3">
            <Folder className={`w-5 h-5 shrink-0 ${hasFolder ? 'text-emerald-600' : 'text-slate-500'}`} />
            <div>
              <span className="font-extrabold text-slate-900 block text-sm sm:text-base">
                إضافة فايل شفاف
              </span>
              <span className="text-xs font-bold text-emerald-700 tabular-nums">
                + {formatNum(pricing.idFolderPrice)} دينار عراقي
              </span>
            </div>
          </div>

          <div className="relative inline-flex items-center shrink-0">
            <input
              id="idFolderToggle"
              type="checkbox"
              checked={hasFolder}
              onChange={(e) => setHasFolder(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-12 h-6.5 bg-slate-300 rounded-full peer peer-checked:bg-emerald-600 transition-colors after:content-[''] after:absolute after:top-[3px] after:right-[3px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-transform peer-checked:after:-translate-x-[22px]" />
          </div>
        </label>

        {/* زر الإضافة للوصل */}
        <button
          type="button"
          onClick={handleAdd}
          className="w-full mt-4 bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white font-extrabold py-3.5 px-5 rounded-xl transition-all flex items-center justify-center gap-2 text-base"
        >
          <Plus className="w-4 h-4" />
          <span>إضافة المستمسكات للوصل</span>
        </button>
      </div>

      {/* بطاقة النتيجة الفورية */}
      <div className="rounded-2xl p-5 bg-slate-900 text-white border border-slate-800">
        <div className="flex items-center justify-between text-xs text-slate-300 font-semibold">
          <span>سعر استنساخ المستمسكات</span>
          <span className="tabular-nums text-slate-200">{formatNum(calc.count)} بطاقات</span>
        </div>

        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-4xl sm:text-5xl font-black text-emerald-400 tabular-nums">
            {formatNum(calc.total)}
          </span>
          <span className="text-sm font-bold text-slate-300">دينار عراقي</span>
        </div>

        <p className="text-xs text-slate-300 mt-3 pt-3 border-t border-slate-800 tabular-nums">
          {calc.count === 0 && !calc.hasFolder ? (
            'اختر عدد البطاقات لحساب السعر تلقائياً'
          ) : (
            <>
              {calc.count > 0 &&
                `استنساخ ${calc.count} مستمسك ملون (${formatNum(calc.cardsCost)} د.ع)`}
              {calc.count > 0 && calc.hasFolder && ' · '}
              {calc.hasFolder && `فايل شفاف (${formatNum(calc.folderCost)} د.ع)`}
            </>
          )}
        </p>
      </div>
    </div>
  );
};
