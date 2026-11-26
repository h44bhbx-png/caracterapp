import React from 'react';
import {
  BadgePercent,
  Copy,
  Eye,
  LayoutGrid,
  Minus,
  Palette,
  Plus,
  Printer,
  Receipt,
  RotateCcw,
  Trash2,
  User,
  UserPlus,
} from 'lucide-react';
import { CartItem, PrintColorMode, PrintSize, QueuedReceipt } from '../types';
import { formatNum } from '../utils/pricing';

interface ReceiptPanelProps {
  items: CartItem[];
  customerName: string;
  receiptNumber: number;
  subtotal: number;
  discount: number;
  effectiveDiscount: number;
  grandTotal: number;
  printSize: PrintSize;
  printColorMode: PrintColorMode;
  queuedReceipts: QueuedReceipt[];
  onCustomerNameChange: (name: string) => void;
  onDiscountChange: (amount: number) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  onPrintSizeChange: (size: PrintSize) => void;
  onPrintColorModeChange: (mode: PrintColorMode) => void;
  onQueueCurrentReceipt: () => void;
  onRemoveQueuedReceipt: (id: string) => void;
  onClearQueue: () => void;
  onOpenPreview: () => void;
  onPrintReceipt: () => void;
  onCopyReceipt: () => void;
}

export const ReceiptPanel: React.FC<ReceiptPanelProps> = ({
  items,
  customerName,
  receiptNumber,
  subtotal,
  discount,
  effectiveDiscount,
  grandTotal,
  printSize,
  printColorMode,
  queuedReceipts,
  onCustomerNameChange,
  onDiscountChange,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onPrintSizeChange,
  onPrintColorModeChange,
  onQueueCurrentReceipt,
  onRemoveQueuedReceipt,
  onClearQueue,
  onOpenPreview,
  onPrintReceipt,
  onCopyReceipt,
}) => {
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const maxSlots = printSize === 'a4' ? 1 : printSize === 'a5' ? 2 : 4;
  const showBatchSection = printSize !== 'a4' || queuedReceipts.length > 0;
  const isQueueFull = queuedReceipts.length >= maxSlots;

  const sizeOptions: Array<{ id: PrintSize; label: string; sub: string }> = [
    { id: 'a4', label: 'A4', sub: 'وصل 1' },
    { id: 'a5', label: 'A5', sub: 'وصلين 2' },
    { id: 'a6', label: 'A6', sub: '4 وصولات' },
  ];

  const discountPresets: Array<{ label: string; value: number }> = [
    { label: 'بدون', value: 0 },
    { label: 'ربع (250)', value: 250 },
    { label: '500', value: 500 },
    { label: '1,000', value: 1000 },
    { label: '2,000', value: 2000 },
  ];

  return (
    <div className="bg-white rounded-2xl p-5 sm:p-6 border border-slate-200 shadow-xs space-y-4">
      {/* رأس الوصل */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
        <div className="flex items-center gap-2.5">
          <Receipt className="w-5 h-5 text-indigo-600 shrink-0" />
          <div>
            <h2 className="text-base sm:text-lg font-black text-slate-900 leading-tight">
              وصل الزبون الموحد
            </h2>
            <p className="text-xs text-slate-500 font-medium tabular-nums">
              رقم الوصل #{receiptNumber} · ملازم ومستمسكات واستنساخ
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClearCart}
          className="inline-flex items-center gap-1.5 text-xs font-bold bg-rose-50 hover:bg-rose-100 text-rose-700 px-3 py-2 rounded-xl transition-colors whitespace-nowrap shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>زبون جديد</span>
        </button>
      </div>

      {/* حقل اسم الزبون */}
      <div>
        <label
          htmlFor="customerNameInput"
          className="flex items-center gap-1.5 text-xs font-extrabold text-slate-700 mb-1.5"
        >
          <User className="w-3.5 h-3.5 text-slate-400" />
          <span>اسم الزبون (يظهر في الوصل المطبوع)</span>
        </label>
        <input
          id="customerNameInput"
          type="text"
          value={customerName}
          onChange={(e) => onCustomerNameChange(e.target.value)}
          placeholder="اكتب اسم الزبون هنا (مثلاً: علي محمد)..."
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-indigo-600 focus:bg-white outline-none text-sm font-bold text-slate-900 transition-colors"
        />
      </div>

      {/* قائمة العناصر المضافة */}
      <div className="space-y-2 max-h-60 overflow-y-auto">
        {items.length === 0 ? (
          <div className="text-center py-7 px-4 text-slate-400 border border-dashed border-slate-200 rounded-xl bg-slate-50/50">
            <p className="text-sm font-bold text-slate-500">لا توجد طلبات مضافة بعد</p>
            <p className="text-xs text-slate-400 mt-1">
              اختر من الأقسام الجانبية ثم اضغط «إضافة للوصل»
            </p>
          </div>
        ) : (
          items.map((item) => {
            const lineTotal = item.unitPrice * item.quantity;
            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200/80"
              >
                <div className="min-w-0 flex-grow">
                  <p className="text-sm font-bold text-slate-900 leading-snug break-words">
                    {item.title}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                    {item.category}
                    {item.quantity > 1 && ` · سعر القطعة ${formatNum(item.unitPrice)} د.ع`}
                  </p>
                </div>

                {/* تحكم الكمية والحذف */}
                <div className="flex items-center gap-2 shrink-0">
                  <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white">
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      aria-label="إنقاص الكمية"
                      className="w-7 h-7 flex items-center justify-center text-slate-600 hover:bg-slate-100 rounded-r-lg transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="w-6 text-center text-xs font-black text-slate-800 tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      aria-label="زيادة الكمية"
                      className="w-7 h-7 flex items-center justify-center text-slate-600 hover:bg-slate-100 rounded-l-lg transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  <div className="text-left min-w-[64px]">
                    <span className="text-sm font-black text-slate-900 tabular-nums block">
                      {formatNum(lineTotal)}
                    </span>
                    <span className="text-[10px] font-bold text-slate-400 block">د.ع</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.id)}
                    aria-label="حذف العنصر"
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* قسم الخصم الاختياري */}
      <div className="pt-3 border-t border-slate-100 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="customDiscountInput"
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-700"
          >
            <BadgePercent className="w-4 h-4 text-rose-600" />
            <span>الخصم (اختياري)</span>
          </label>
          {discount > 0 && (
            <span className="text-[11px] font-extrabold text-rose-600 tabular-nums">
              خصم {formatNum(effectiveDiscount)} د.ع
            </span>
          )}
        </div>

        <div className="grid grid-cols-5 gap-1.5">
          {discountPresets.map((preset) => {
            const isSelected = discount === preset.value;
            return (
              <button
                key={preset.value}
                type="button"
                onClick={() => onDiscountChange(preset.value)}
                className={`py-2 px-1 rounded-xl border text-[11px] font-extrabold transition-all tabular-nums whitespace-nowrap ${
                  isSelected
                    ? preset.value === 0
                      ? 'bg-slate-800 text-white border-slate-800'
                      : 'bg-rose-600 text-white border-rose-600'
                    : 'bg-slate-50 hover:bg-rose-50 text-slate-700 hover:text-rose-700 border-slate-200'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        <div className="relative">
          <input
            id="customDiscountInput"
            type="number"
            min={0}
            inputMode="numeric"
            value={discount === 0 ? '' : discount}
            onChange={(e) => onDiscountChange(Math.max(0, parseInt(e.target.value, 10) || 0))}
            placeholder="أو اكتب مبلغ الخصم يدوياً (مثلاً: 750)..."
            className="w-full px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:border-rose-500 focus:bg-white outline-none text-xs font-bold text-slate-900 tabular-nums transition-colors"
          />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[11px] font-bold text-slate-400 pointer-events-none">
            د.ع
          </span>
        </div>
      </div>

      {/* المجموع الكلي / السعر بعد الخصم */}
      <div className="bg-slate-900 text-white p-4 rounded-xl space-y-2">
        {effectiveDiscount > 0 && (
          <div className="flex items-center justify-between text-xs text-slate-300 border-b border-slate-800 pb-2 tabular-nums">
            <span>قبل الخصم: {formatNum(subtotal)} د.ع</span>
            <span className="text-rose-300 font-bold">الخصم: -{formatNum(effectiveDiscount)} د.ع</span>
          </div>
        )}

        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-300 font-bold block">
              {effectiveDiscount > 0 ? 'السعر بعد الخصم' : 'المجموع الكلي للوصل'}
            </span>
            <span className="text-xs text-emerald-400 font-semibold tabular-nums">
              {totalCount} {totalCount === 1 ? 'طلب' : totalCount <= 10 && totalCount > 0 ? 'طلبات' : 'طلب'}
            </span>
          </div>
          <div className="text-left tabular-nums">
            <span className="text-3xl font-black text-emerald-400">{formatNum(grandTotal)}</span>
            <span className="text-xs font-bold text-slate-300 mr-1.5">د.ع</span>
          </div>
        </div>
      </div>

      {/* خيارات حجم الورق ولون الطباعة على ورقة A4 */}
      <div className="pt-3 border-t border-slate-100 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-700">
            <LayoutGrid className="w-3.5 h-3.5 text-indigo-600" />
            <span>توزيع الورقة (ورق A4)</span>
          </span>
          <span className="text-[11px] font-semibold text-slate-400">حسب عدد الطلبات</span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {sizeOptions.map((opt) => {
            const active = printSize === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onPrintSizeChange(opt.id)}
                className={`py-2 px-2 rounded-xl border text-center transition-all ${
                  active
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-slate-50 hover:bg-indigo-50 text-slate-800 border-slate-200'
                }`}
              >
                <div className="text-xs font-black">{opt.label}</div>
                <div
                  className={`text-[11px] font-bold ${
                    active ? 'text-indigo-100' : 'text-slate-500'
                  }`}
                >
                  {opt.sub}
                </div>
              </button>
            );
          })}
        </div>

        {/* نمط اللون */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onPrintColorModeChange('color')}
            className={`py-2 px-3 rounded-xl border text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-all ${
              printColorMode === 'color'
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-slate-50 hover:bg-emerald-50 text-slate-700 border-slate-200'
            }`}
          >
            <Palette className="w-3.5 h-3.5" />
            <span>طباعة ملون</span>
          </button>

          <button
            type="button"
            onClick={() => onPrintColorModeChange('bw')}
            className={`py-2 px-3 rounded-xl border text-xs font-extrabold inline-flex items-center justify-center gap-1.5 transition-all ${
              printColorMode === 'bw'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
            }`}
          >
            <Printer className="w-3.5 h-3.5" />
            <span>طباعة عادي (أسود)</span>
          </button>
        </div>

        {/* قائمة تجميع الأسماء على ورقة A4 واحدة (تظهر عند اختيار A5 أو A6) */}
        {showBatchSection && (
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-slate-800 tabular-nums">
                وصولات ورقة A4 المجمعة ({queuedReceipts.length} / {maxSlots})
              </span>
              {queuedReceipts.length > 0 && (
                <button
                  type="button"
                  onClick={onClearQueue}
                  className="text-[11px] font-bold text-rose-600 hover:underline"
                >
                  مسح الورقة
                </button>
              )}
            </div>

            {queuedReceipts.length > 0 ? (
              <div className="space-y-1.5">
                {queuedReceipts.map((entry, idx) => (
                  <div
                    key={entry.id}
                    className="flex items-center justify-between gap-2 bg-white px-3 py-2 rounded-lg border border-slate-200 text-xs"
                  >
                    <div className="min-w-0 truncate">
                      <span className="font-black text-indigo-700 ml-1.5 tabular-nums">
                        {idx + 1}.
                      </span>
                      <span className="font-extrabold text-slate-900">
                        {entry.customerName.trim() || 'زبون نقدي'}
                      </span>
                      <span className="text-slate-400 mx-1.5">·</span>
                      <span className="font-bold text-emerald-700 tabular-nums">
                        {formatNum(entry.grandTotal)} د.ع
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveQueuedReceipt(entry.id)}
                      aria-label="إزالة من الورقة"
                      className="text-slate-400 hover:text-rose-600 p-1 rounded"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-[11px] text-slate-500 leading-relaxed">
                احفظ الوصل الحالي داخل ورقة A4 لإضافة أسماء زبائن آخرين وطباعة حتى {maxSlots} وصولات
                معاً في ورقة واحدة.
              </p>
            )}

            <button
              type="button"
              onClick={onQueueCurrentReceipt}
              disabled={items.length === 0 || isQueueFull}
              className="w-full py-2.5 px-3 rounded-xl border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 disabled:opacity-50 disabled:cursor-not-allowed text-indigo-800 font-extrabold text-xs inline-flex items-center justify-center gap-1.5 transition-colors tabular-nums"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>
                {isQueueFull
                  ? `الورقة ممتلئة (${maxSlots}/${maxSlots}) — جاهزة للطباعة`
                  : `حفظ بالورقة لاسم جديد (${queuedReceipts.length}/${maxSlots})`}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* أزرار المعاينة والطباعة والنسخ */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
        <button
          type="button"
          onClick={onOpenPreview}
          className="sm:col-span-2 bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white font-extrabold py-3.5 px-4 rounded-xl transition-all flex items-center justify-center gap-2 text-sm whitespace-nowrap"
        >
          <Eye className="w-4 h-4 shrink-0" />
          <span>معاينة وطباعة الورقة</span>
        </button>

        <button
          type="button"
          onClick={onPrintReceipt}
          className="bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white font-extrabold py-3.5 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 text-xs sm:text-sm whitespace-nowrap"
        >
          <Printer className="w-4 h-4 shrink-0" />
          <span>طباعة فورية</span>
        </button>
      </div>

      <button
        type="button"
        onClick={onCopyReceipt}
        className="w-full bg-slate-100 hover:bg-slate-200 active:scale-[0.98] text-slate-800 font-extrabold py-2.5 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 text-xs whitespace-nowrap border border-slate-200"
      >
        <Copy className="w-3.5 h-3.5 shrink-0" />
        <span>نسخ نص الوصل الحالي للواتساب أو التلكرام</span>
      </button>
    </div>
  );
};
