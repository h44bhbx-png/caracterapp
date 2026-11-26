import React from 'react';
import { Printer } from 'lucide-react';
import { CartItem, PrintColorMode, PrintSize, ShopInfo } from '../types';
import { formatNum } from '../utils/pricing';
import { InstagramIcon, TelegramIcon, WhatsAppIcon } from './SocialIcons';

interface ReceiptCardProps {
  shopInfo: ShopInfo;
  receiptNumber: number;
  customerName: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  grandTotal: number;
  size: PrintSize;
  colorMode: PrintColorMode;
}

export const ReceiptCard: React.FC<ReceiptCardProps> = ({
  shopInfo,
  receiptNumber,
  customerName,
  createdAt,
  items,
  subtotal,
  discount,
  grandTotal,
  size,
  colorMode,
}) => {
  const isColor = colorMode === 'color';
  const isA6 = size === 'a6';
  const isA4 = size === 'a4';
  const cleanCustomer = customerName.trim() || 'زبون نقدي';
  const hasDiscount = discount > 0;

  return (
    <div
      dir="rtl"
      className={`w-full h-full flex flex-col justify-between overflow-hidden rounded-xl border ${
        isColor
          ? 'bg-white border-indigo-200 text-slate-900'
          : 'bg-white border-neutral-800 text-black'
      }`}
    >
      {/* الجزء العلوي + الجدول */}
      <div className="flex flex-col flex-grow">
        {/* ترويسة المطبعة */}
        <div
          className={`${isA4 ? 'px-6 py-5' : isA6 ? 'px-3 py-2.5' : 'px-4 py-3'} ${
            isColor
              ? 'bg-gradient-to-l from-indigo-900 via-blue-800 to-indigo-950 text-white'
              : 'bg-neutral-100 text-black border-b-2 border-neutral-900'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div
                className={`rounded-lg flex items-center justify-center shrink-0 ${
                  isA4 ? 'w-11 h-11' : isA6 ? 'w-7 h-7' : 'w-9 h-9'
                } ${
                  isColor
                    ? 'bg-white/15 border border-white/25 text-amber-300'
                    : 'bg-white border border-neutral-800 text-black'
                }`}
              >
                <Printer className={isA4 ? 'w-6 h-6' : isA6 ? 'w-4 h-4' : 'w-5 h-5'} />
              </div>
              <div className="min-w-0">
                <div
                  className={`font-black leading-tight truncate ${
                    isA4 ? 'text-2xl' : isA6 ? 'text-sm' : 'text-lg'
                  }`}
                >
                  {shopInfo.libraryName}
                </div>
                <div
                  className={`font-semibold truncate ${
                    isA4 ? 'text-xs mt-0.5' : isA6 ? 'text-[9px]' : 'text-[11px]'
                  } ${isColor ? 'text-indigo-100' : 'text-neutral-700'}`}
                >
                  طباعة ملازم · مستمسكات · استنساخ سريع
                </div>
              </div>
            </div>

            <div
              className={`rounded-lg text-center shrink-0 tabular-nums ${
                isA4 ? 'px-3.5 py-2' : isA6 ? 'px-2 py-1' : 'px-2.5 py-1.5'
              } ${
                isColor
                  ? 'bg-amber-400 text-slate-950 font-black'
                  : 'border border-neutral-900 bg-white text-black font-black'
              }`}
            >
              <div className={isA4 ? 'text-[10px]' : isA6 ? 'text-[8px]' : 'text-[9px]'}>
                رقم الوصل
              </div>
              <div
                className={
                  isA4
                    ? 'text-base leading-none mt-0.5'
                    : isA6
                      ? 'text-xs leading-none'
                      : 'text-sm leading-none'
                }
              >
                #{receiptNumber}
              </div>
            </div>
          </div>
        </div>

        {/* شريط بيانات الزبون */}
        <div
          className={`flex items-center justify-between gap-2 border-b ${
            isA4 ? 'px-6 py-3 text-sm' : isA6 ? 'px-3 py-1.5 text-[10px]' : 'px-4 py-2 text-xs'
          } ${
            isColor
              ? 'bg-indigo-50/80 border-indigo-100 text-slate-800'
              : 'bg-neutral-50 border-neutral-300 text-black'
          }`}
        >
          <div className="truncate">
            <span className={isColor ? 'text-indigo-700 font-bold' : 'font-bold'}>الاسم: </span>
            <span className="font-black">{cleanCustomer}</span>
          </div>
          <div className="tabular-nums shrink-0 text-left opacity-80 font-semibold">
            {createdAt}
          </div>
        </div>

        {/* جدول الطلبات */}
        <div className={`flex-grow ${isA4 ? 'px-6 py-4' : isA6 ? 'px-2.5 py-2' : 'px-4 py-2.5'}`}>
          <table className="w-full border-collapse">
            <thead>
              <tr
                className={`${isA4 ? 'text-xs' : isA6 ? 'text-[9px]' : 'text-[11px]'} ${
                  isColor
                    ? 'bg-indigo-100/70 text-indigo-950 border-y border-indigo-200'
                    : 'bg-neutral-200/70 text-black border-y border-neutral-800'
                }`}
              >
                <th className={`text-right font-extrabold ${isA6 ? 'py-1 px-1' : 'py-1.5 px-2'}`}>
                  التفاصيل
                </th>
                <th
                  className={`text-center font-extrabold w-10 ${
                    isA6 ? 'py-1 px-1' : 'py-1.5 px-2'
                  }`}
                >
                  العدد
                </th>
                <th className={`text-left font-extrabold ${isA6 ? 'py-1 px-1' : 'py-1.5 px-2'}`}>
                  السعر
                </th>
              </tr>
            </thead>
            <tbody className={isA4 ? 'text-sm' : isA6 ? 'text-[10px]' : 'text-xs'}>
              {items.map((item, idx) => {
                const lineTotal = item.unitPrice * item.quantity;
                return (
                  <tr
                    key={item.id}
                    className={`border-b ${
                      isColor
                        ? idx % 2 === 1
                          ? 'bg-slate-50/90 border-slate-100'
                          : 'bg-white border-slate-100'
                        : 'border-neutral-300'
                    }`}
                  >
                    <td className={`font-bold leading-snug ${isA6 ? 'py-1 px-1' : 'py-1.5 px-2'}`}>
                      {item.title}
                    </td>
                    <td
                      className={`text-center font-bold tabular-nums ${
                        isA6 ? 'py-1 px-1' : 'py-1.5 px-2'
                      }`}
                    >
                      {item.quantity}
                    </td>
                    <td
                      className={`text-left font-black whitespace-nowrap tabular-nums ${
                        isA6 ? 'py-1 px-1' : 'py-1.5 px-2'
                      } ${isColor ? 'text-indigo-950' : 'text-black'}`}
                    >
                      {formatNum(lineTotal)} <span className="font-semibold opacity-75">د.ع</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* المجموع + الخصم + التذييل ووسائل التواصل */}
      <div>
        {hasDiscount && (
          <div
            className={`flex items-center justify-between border-t border-dashed tabular-nums ${
              isA4
                ? 'mx-6 px-2 py-2 text-sm'
                : isA6
                  ? 'mx-2.5 px-1 py-1 text-[10px]'
                  : 'mx-4 px-2 py-1.5 text-xs'
            } ${
              isColor
                ? 'border-slate-200 text-slate-700'
                : 'border-neutral-400 text-black'
            }`}
          >
            <div>
              <span className="font-bold">قبل الخصم: </span>
              <span className="font-extrabold">{formatNum(subtotal)} د.ع</span>
            </div>
            <div className={isColor ? 'text-rose-600 font-extrabold' : 'font-extrabold'}>
              <span>الخصم: </span>
              <span>-{formatNum(discount)} د.ع</span>
            </div>
          </div>
        )}

        {/* شريط المجموع أو السعر بعد الخصم */}
        <div
          className={`flex items-center justify-between ${
            isA4
              ? 'mx-6 mb-4 px-5 py-3.5 rounded-xl'
              : isA6
                ? 'mx-2.5 mb-2 px-3 py-1.5 rounded-lg'
                : 'mx-4 mb-2.5 px-4 py-2.5 rounded-xl'
          } ${
            isColor
              ? 'bg-gradient-to-l from-emerald-700 to-teal-700 text-white'
              : 'border-2 border-neutral-900 bg-neutral-100 text-black'
          }`}
        >
          <span className={`font-extrabold ${isA4 ? 'text-base' : isA6 ? 'text-[11px]' : 'text-sm'}`}>
            {hasDiscount ? 'السعر بعد الخصم' : 'المجموع الكلي'}
          </span>
          <span
            className={`font-black tabular-nums ${
              isA4 ? 'text-2xl' : isA6 ? 'text-sm' : 'text-lg'
            }`}
          >
            {formatNum(grandTotal)} د.ع
          </span>
        </div>

        {/* شريط وسائل التواصل مع أيقونة كل تطبيق */}
        <div
          className={`border-t ${
            isA4 ? 'px-6 py-3.5' : isA6 ? 'px-2.5 py-2' : 'px-4 py-2.5'
          } ${
            isColor
              ? 'bg-slate-50 border-indigo-100 text-slate-800'
              : 'bg-white border-neutral-300 text-black'
          }`}
        >
          <div
            className={`flex flex-wrap items-center justify-between gap-y-1.5 gap-x-2 ${
              isA4 ? 'text-sm' : isA6 ? 'text-[9.5px]' : 'text-xs'
            }`}
          >
            {/* تلكرام */}
            <div className="inline-flex items-center gap-1 font-extrabold shrink-0">
              <TelegramIcon
                monochrome={!isColor}
                className={isA4 ? 'w-5 h-5 shrink-0' : isA6 ? 'w-3.5 h-3.5 shrink-0' : 'w-4 h-4 shrink-0'}
              />
              <span dir="ltr" className="tracking-tight">
                @{shopInfo.telegram}
              </span>
            </div>

            {/* انستكرام */}
            <div className="inline-flex items-center gap-1 font-extrabold shrink-0">
              <InstagramIcon
                monochrome={!isColor}
                className={isA4 ? 'w-5 h-5 shrink-0' : isA6 ? 'w-3.5 h-3.5 shrink-0' : 'w-4 h-4 shrink-0'}
              />
              <span dir="ltr" className="tracking-tight">
                @{shopInfo.instagram}
              </span>
            </div>

            {/* واتساب */}
            <div className="inline-flex items-center gap-1 font-extrabold shrink-0">
              <WhatsAppIcon
                monochrome={!isColor}
                className={isA4 ? 'w-5 h-5 shrink-0' : isA6 ? 'w-3.5 h-3.5 shrink-0' : 'w-4 h-4 shrink-0'}
              />
              <span dir="ltr" className="tabular-nums tracking-tight">
                {shopInfo.whatsapp}
              </span>
            </div>
          </div>

          <div
            className={`text-center font-bold mt-1.5 ${
              isA4 ? 'text-xs' : isA6 ? 'text-[8.5px]' : 'text-[10px]'
            } ${isColor ? 'text-indigo-700' : 'text-neutral-700'}`}
          >
            شكراً لزيارتكم • نتمنى لكم التوفيق الدائم
          </div>
        </div>
      </div>
    </div>
  );
};
