import React, { useEffect } from 'react';
import { Palette, Printer, Trash2, X } from 'lucide-react';
import { PrintColorMode, PrintSize, QueuedReceipt, ShopInfo } from '../types';
import { PrintableSheet } from './PrintableSheet';

interface PrintPreviewModalProps {
  isOpen: boolean;
  shopInfo: ShopInfo;
  receipts: QueuedReceipt[];
  size: PrintSize;
  colorMode: PrintColorMode;
  hasQueuedReceipts: boolean;
  onSizeChange: (size: PrintSize) => void;
  onColorModeChange: (mode: PrintColorMode) => void;
  onPrintNow: () => void;
  onClearQueue: () => void;
  onClose: () => void;
}

export const PrintPreviewModal: React.FC<PrintPreviewModalProps> = ({
  isOpen,
  shopInfo,
  receipts,
  size,
  colorMode,
  hasQueuedReceipts,
  onSizeChange,
  onColorModeChange,
  onPrintNow,
  onClearQueue,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizeOptions: Array<{ id: PrintSize; label: string }> = [
    { id: 'a4', label: 'A4 (وصل 1)' },
    { id: 'a5', label: 'A5 (وصلين 2)' },
    { id: 'a6', label: 'A6 (4 وصولات)' },
  ];

  return (
    <div
      className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs z-50 flex items-center justify-center p-3 sm:p-5 print:hidden"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="printPreviewTitle"
    >
      <div
        className="bg-slate-100 rounded-2xl max-w-4xl w-full max-h-[92vh] flex flex-col border border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* شريط التحكم العلوي للمعاينة */}
        <div className="bg-white border-b border-slate-200 px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Printer className="w-5 h-5 text-indigo-600 shrink-0" />
            <div>
              <h3 id="printPreviewTitle" className="text-base sm:text-lg font-black text-slate-900">
                معاينة ورقة الطباعة (A4)
              </h3>
              <p className="text-xs text-slate-500 font-semibold tabular-nums">
                عدد الوصولات الجاهزة على الورقة: {receipts.length}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* اختيار الحجم */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
              {sizeOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onSizeChange(opt.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition-colors whitespace-nowrap ${
                    size === opt.id
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* اختيار اللون */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
              <button
                type="button"
                onClick={() => onColorModeChange('color')}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition-colors whitespace-nowrap ${
                  colorMode === 'color'
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Palette className="w-3.5 h-3.5" />
                <span>ملون</span>
              </button>
              <button
                type="button"
                onClick={() => onColorModeChange('bw')}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition-colors whitespace-nowrap ${
                  colorMode === 'bw'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                عادي
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق المعاينة"
              className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* منطقة المعاينة */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-grow">
          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-slate-200 shadow-xs max-w-3xl mx-auto">
            <PrintableSheet
              shopInfo={shopInfo}
              receipts={receipts}
              size={size}
              colorMode={colorMode}
              isPreview={true}
            />
          </div>
        </div>

        {/* شريط الأزرار السفلي */}
        <div className="bg-white border-t border-slate-200 px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div>
            {hasQueuedReceipts && (
              <button
                type="button"
                onClick={onClearQueue}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 hover:bg-rose-50 px-3 py-2 rounded-xl transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                <span>تفريغ الوصولات المحفوظة بالورقة</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-2.5 mr-auto">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition-colors"
            >
              إغلاق
            </button>
            <button
              type="button"
              onClick={onPrintNow}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>طباعة الورقة الآن / PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
