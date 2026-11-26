import React, { useEffect, useState } from 'react';
import { RotateCcw, Settings, X } from 'lucide-react';
import { DEFAULT_PRICING, DEFAULT_SHOP_INFO, PricingConfig, ShopInfo } from '../types';
import { formatNum } from '../utils/pricing';
import { InstagramIcon, TelegramIcon, WhatsAppIcon } from './SocialIcons';

interface SettingsModalProps {
  isOpen: boolean;
  shopInfo: ShopInfo;
  pricing: PricingConfig;
  onSave: (newShopInfo: ShopInfo, newPricing: PricingConfig) => void;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  shopInfo,
  pricing,
  onSave,
  onClose,
}) => {
  const [shopDraft, setShopDraft] = useState<ShopInfo>(shopInfo);
  const [pricingDraft, setPricingDraft] = useState<PricingConfig>(pricing);

  useEffect(() => {
    if (isOpen) {
      setShopDraft(shopInfo);
      setPricingDraft(pricing);
    }
  }, [isOpen, shopInfo, pricing]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const updatePricingField = (key: keyof PricingConfig, value: string) => {
    const num = Math.max(0, parseInt(value, 10) || 0);
    setPricingDraft((prev) => ({ ...prev, [key]: num }));
  };

  const handleResetAll = () => {
    setShopDraft(DEFAULT_SHOP_INFO);
    setPricingDraft(DEFAULT_PRICING);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(
      {
        libraryName: shopDraft.libraryName.trim() || DEFAULT_SHOP_INFO.libraryName,
        telegram: shopDraft.telegram.trim().replace(/^@/, '') || DEFAULT_SHOP_INFO.telegram,
        instagram: shopDraft.instagram.trim().replace(/^@/, '') || DEFAULT_SHOP_INFO.instagram,
        whatsapp: shopDraft.whatsapp.trim() || DEFAULT_SHOP_INFO.whatsapp,
      },
      pricingDraft,
    );
  };

  return (
    <div
      className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 print:hidden"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="settingsModalTitle"
    >
      <div
        className="bg-white rounded-2xl max-w-lg w-full p-6 border border-slate-200 shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-100 pb-3.5 mb-4">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-indigo-600" />
            <h3 id="settingsModalTitle" className="text-lg font-extrabold text-slate-900">
              إعدادات المطبعة والتسعيرة
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 text-sm">
          {/* بيانات المطبعة وحسابات التواصل */}
          <div className="space-y-3">
            <div>
              <label
                htmlFor="settingLibNameInput"
                className="block font-extrabold text-slate-800 mb-1.5"
              >
                اسم المطبعة / المكتبة (يظهر في الوصل المطبوع)
              </label>
              <input
                id="settingLibNameInput"
                type="text"
                value={shopDraft.libraryName}
                onChange={(e) =>
                  setShopDraft((prev) => ({ ...prev, libraryName: e.target.value }))
                }
                placeholder="مطبعه حسين صاحب"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-indigo-600 outline-none font-bold text-slate-900"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              <div>
                <label className="flex items-center gap-1.5 font-bold text-slate-700 mb-1">
                  <TelegramIcon className="w-4 h-4" />
                  <span>يوزر التلكرام</span>
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={shopDraft.telegram}
                  onChange={(e) =>
                    setShopDraft((prev) => ({ ...prev, telegram: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 font-bold text-left"
                />
              </div>

              <div>
                <label className="flex items-center gap-1.5 font-bold text-slate-700 mb-1">
                  <InstagramIcon className="w-4 h-4" />
                  <span>يوزر الانستكرام</span>
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={shopDraft.instagram}
                  onChange={(e) =>
                    setShopDraft((prev) => ({ ...prev, instagram: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 font-bold text-left"
                />
              </div>

              <div>
                <label className="flex items-center gap-1.5 font-bold text-slate-700 mb-1">
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>رقم الواتساب</span>
                </label>
                <input
                  type="text"
                  dir="ltr"
                  value={shopDraft.whatsapp}
                  onChange={(e) =>
                    setShopDraft((prev) => ({ ...prev, whatsapp: e.target.value }))
                  }
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 font-bold text-left tabular-nums"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 pt-4">
            <div className="flex items-center justify-between mb-3">
              <span className="font-extrabold text-slate-800">تخصيص الأسعار (بالدينار العراقي)</span>
              <button
                type="button"
                onClick={handleResetAll}
                className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-800"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>استعادة الافتراضي</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-bold text-slate-600 mb-1">سعر باقة الملزمة (د.ع)</label>
                <input
                  type="number"
                  min={0}
                  value={pricingDraft.bookletTierPrice}
                  onChange={(e) => updatePricingField('bookletTierPrice', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 font-bold tabular-nums"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">غلاف وجلاد الملزمة (د.ع)</label>
                <input
                  type="number"
                  min={0}
                  value={pricingDraft.bookletCoverPrice}
                  onChange={(e) => updatePricingField('bookletCoverPrice', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 font-bold tabular-nums"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">صفحات العادي لكل باقة</label>
                <input
                  type="number"
                  min={1}
                  value={pricingDraft.bookletBwPagesPerTier}
                  onChange={(e) => updatePricingField('bookletBwPagesPerTier', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 font-bold tabular-nums"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">صفحات الملون لكل باقة</label>
                <input
                  type="number"
                  min={1}
                  value={pricingDraft.bookletColorPagesPerTier}
                  onChange={(e) => updatePricingField('bookletColorPagesPerTier', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 font-bold tabular-nums"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">كل 3 بطاقات مستمسك (د.ع)</label>
                <input
                  type="number"
                  min={0}
                  value={pricingDraft.idPackOfThreePrice}
                  onChange={(e) => updatePricingField('idPackOfThreePrice', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 font-bold tabular-nums"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">فايل شفاف للمستمسكات (د.ع)</label>
                <input
                  type="number"
                  min={0}
                  value={pricingDraft.idFolderPrice}
                  onChange={(e) => updatePricingField('idFolderPrice', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 font-bold tabular-nums"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">استنساخ عادي وجه (د.ع)</label>
                <input
                  type="number"
                  min={0}
                  value={pricingDraft.quickBw1Price}
                  onChange={(e) => updatePricingField('quickBw1Price', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 font-bold tabular-nums"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">استنساخ عادي وجهين (د.ع)</label>
                <input
                  type="number"
                  min={0}
                  value={pricingDraft.quickBw2Price}
                  onChange={(e) => updatePricingField('quickBw2Price', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 font-bold tabular-nums"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-600 mb-1">استنساخ ملون (د.ع)</label>
                <input
                  type="number"
                  min={0}
                  value={pricingDraft.quickColorPrice}
                  onChange={(e) => updatePricingField('quickColorPrice', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 font-bold tabular-nums"
                />
              </div>
            </div>
          </div>

          <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs text-slate-600 space-y-1 tabular-nums">
            <p className="font-extrabold text-slate-900">ملخص التسعيرة الحالية:</p>
            <p>
              • ملازم عادي: كل {pricingDraft.bookletBwPagesPerTier} صفحات بـ{' '}
              {formatNum(pricingDraft.bookletTierPrice)} د.ع | ملون: كل{' '}
              {pricingDraft.bookletColorPagesPerTier} صفحات بـ{' '}
              {formatNum(pricingDraft.bookletTierPrice)} د.ع
            </p>
            <p>• غلاف أمامي وجلاد خلفي: +{formatNum(pricingDraft.bookletCoverPrice)} د.ع</p>
            <p>
              • مستمسكات ملون: كل 3 بطاقات بـ {formatNum(pricingDraft.idPackOfThreePrice)} د.ع + فايل{' '}
              {formatNum(pricingDraft.idFolderPrice)} د.ع
            </p>
            <p>
              • استنساخ ورق: عادي وجه {formatNum(pricingDraft.quickBw1Price)} | عادي وجهين{' '}
              {formatNum(pricingDraft.quickBw2Price)} | ملون {formatNum(pricingDraft.quickColorPrice)}
            </p>
          </div>

          <div className="flex gap-2.5 pt-1">
            <button
              type="submit"
              className="flex-grow bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold py-3 px-4 rounded-xl transition-colors"
            >
              حفظ الإعدادات
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition-colors"
            >
              إغلاق
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
