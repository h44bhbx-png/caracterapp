import React from 'react';
import { Scissors } from 'lucide-react';
import { PrintColorMode, PrintSize, QueuedReceipt, ShopInfo } from '../types';
import { ReceiptCard } from './ReceiptCard';

interface PrintableSheetProps {
  shopInfo: ShopInfo;
  receipts: QueuedReceipt[];
  size: PrintSize;
  colorMode: PrintColorMode;
  isPreview?: boolean;
}

export const PrintableSheet: React.FC<PrintableSheetProps> = ({
  shopInfo,
  receipts,
  size,
  colorMode,
  isPreview = false,
}) => {
  const maxSlots = size === 'a4' ? 1 : size === 'a5' ? 2 : 4;
  const slots = Array.from({ length: maxSlots }, (_, index) => receipts[index] || null);

  if (size === 'a4') {
    const first = slots[0];
    return (
      <div
        className="bg-white mx-auto"
        style={{
          width: isPreview ? '100%' : '198mm',
          minHeight: isPreview ? '520px' : '282mm',
        }}
      >
        {first ? (
          <ReceiptCard
            shopInfo={shopInfo}
            receiptNumber={first.receiptNumber}
            customerName={first.customerName}
            createdAt={first.createdAt}
            items={first.items}
            subtotal={first.subtotal ?? first.grandTotal}
            discount={first.discount ?? 0}
            grandTotal={first.grandTotal}
            size="a4"
            colorMode={colorMode}
          />
        ) : null}
      </div>
    );
  }

  if (size === 'a5') {
    return (
      <div
        className="bg-white mx-auto grid grid-rows-2"
        style={{
          width: isPreview ? '100%' : '198mm',
          height: isPreview ? 'auto' : '282mm',
          gap: isPreview ? '12px' : '0',
        }}
      >
        {slots.map((slot, index) => (
          <div
            key={index}
            className={`relative flex flex-col justify-stretch ${
              index === 0
                ? 'border-b-2 border-dashed border-slate-400 pb-3 mb-1'
                : 'pt-2'
            }`}
          >
            {index === 0 && (
              <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 bg-white px-2 text-[10px] text-slate-400 inline-flex items-center gap-1 font-bold">
                <Scissors className="w-3 h-3" />
                <span>قص هنا (A5)</span>
              </span>
            )}
            {slot ? (
              <ReceiptCard
                shopInfo={shopInfo}
                receiptNumber={slot.receiptNumber}
                customerName={slot.customerName}
                createdAt={slot.createdAt}
                items={slot.items}
                subtotal={slot.subtotal ?? slot.grandTotal}
                discount={slot.discount ?? 0}
                grandTotal={slot.grandTotal}
                size="a5"
                colorMode={colorMode}
              />
            ) : (
              <div
                className={`h-full min-h-[180px] rounded-xl border-2 border-dashed border-slate-200 flex items-center justify-center text-xs font-bold text-slate-400 ${
                  isPreview ? 'flex' : 'opacity-0'
                }`}
              >
                خانة A5 الثانية فارغة (يمكنك إضافة اسم زبون آخر)
              </div>
            )}
          </div>
        ))}
      </div>
    );
  }

  // تخطيط A6: 4 وصولات (2 × 2) على ورقة A4 واحدة
  return (
    <div
      className={`bg-white mx-auto grid relative ${
        isPreview ? 'grid-cols-1 sm:grid-cols-2 sm:grid-rows-2' : 'grid-cols-2 grid-rows-2'
      }`}
      style={{
        width: isPreview ? '100%' : '198mm',
        height: isPreview ? 'auto' : '282mm',
        gap: isPreview ? '10px' : '4mm',
      }}
    >
      {slots.map((slot, index) => (
        <div
          key={index}
          className={`flex flex-col ${
            !isPreview ? 'border border-dashed border-slate-300 p-1 rounded-xl' : ''
          }`}
        >
          {slot ? (
            <ReceiptCard
              shopInfo={shopInfo}
              receiptNumber={slot.receiptNumber}
              customerName={slot.customerName}
              createdAt={slot.createdAt}
              items={slot.items}
              subtotal={slot.subtotal ?? slot.grandTotal}
              discount={slot.discount ?? 0}
              grandTotal={slot.grandTotal}
              size="a6"
              colorMode={colorMode}
            />
          ) : (
            <div
              className={`h-full min-h-[190px] rounded-xl border-2 border-dashed border-slate-200 flex items-center justify-center text-xs font-bold text-slate-400 text-center px-3 ${
                isPreview ? 'flex' : 'opacity-0'
              }`}
            >
              خانة A6 رقم {index + 1} فارغة
            </div>
          )}
        </div>
      ))}
    </div>
  );
};
