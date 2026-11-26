import { useEffect, useRef, useState } from 'react';
import { BookOpen, CreditCard, FileText, Printer, Settings } from 'lucide-react';
import { BookletsCalculator } from './components/BookletsCalculator';
import { IdsCalculator } from './components/IdsCalculator';
import { PrintableReceipt } from './components/PrintableReceipt';
import { PrintPreviewModal } from './components/PrintPreviewModal';
import { QuickCopyCalculator } from './components/QuickCopyCalculator';
import { ReceiptPanel } from './components/ReceiptPanel';
import { SettingsModal } from './components/SettingsModal';
import {
  CartItem,
  DEFAULT_PRICING,
  DEFAULT_SHOP_INFO,
  ItemCategory,
  PricingConfig,
  PrintColorMode,
  PrintSize,
  QueuedReceipt,
  ShopInfo,
  TabId,
} from './types';
import { buildReceiptText, formatReceiptDateTime } from './utils/pricing';

const STORAGE_KEYS = {
  shopInfo: 'lib_calc_shop_v4',
  pricing: 'lib_calc_pricing_v2',
  receiptCounter: 'lib_receipt_counter',
  cart: 'lib_calc_cart_v2',
  customerName: 'lib_calc_customer_v2',
  discount: 'lib_calc_discount_v4',
  printSize: 'lib_calc_print_size_v3',
  printColorMode: 'lib_calc_print_color_v3',
  queuedReceipts: 'lib_calc_queue_v3',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('booklets');
  const [shopInfo, setShopInfo] = useState<ShopInfo>(() => ({
    ...DEFAULT_SHOP_INFO,
    ...readStorage<Partial<ShopInfo>>(STORAGE_KEYS.shopInfo, {}),
  }));
  const [pricing, setPricing] = useState<PricingConfig>(() => ({
    ...DEFAULT_PRICING,
    ...readStorage<Partial<PricingConfig>>(STORAGE_KEYS.pricing, {}),
  }));
  const [receiptNumber, setReceiptNumber] = useState<number>(() => {
    try {
      const saved = parseInt(localStorage.getItem(STORAGE_KEYS.receiptCounter) || '101', 10);
      return Number.isFinite(saved) && saved > 0 ? saved : 101;
    } catch {
      return 101;
    }
  });
  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(STORAGE_KEYS.cart, []));
  const [customerName, setCustomerName] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.customerName) || '';
    } catch {
      return '';
    }
  });
  const [discount, setDiscount] = useState<number>(() => {
    try {
      const saved = parseInt(localStorage.getItem(STORAGE_KEYS.discount) || '0', 10);
      return Number.isFinite(saved) && saved >= 0 ? saved : 0;
    } catch {
      return 0;
    }
  });
  const [printSize, setPrintSize] = useState<PrintSize>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.printSize);
      return saved === 'a4' || saved === 'a5' || saved === 'a6' ? saved : 'a4';
    } catch {
      return 'a4';
    }
  });
  const [printColorMode, setPrintColorMode] = useState<PrintColorMode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.printColorMode);
      return saved === 'color' || saved === 'bw' ? saved : 'color';
    } catch {
      return 'color';
    }
  });
  const [queuedReceipts, setQueuedReceipts] = useState<QueuedReceipt[]>(() =>
    readStorage<QueuedReceipt[]>(STORAGE_KEYS.queuedReceipts, []),
  );

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.customerName, customerName);
    } catch {
      // Ignore storage quota errors
    }
  }, [customerName]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.discount, String(discount));
    } catch {
      // Ignore storage quota errors
    }
  }, [discount]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.printSize, printSize);
    } catch {
      // Ignore storage quota errors
    }
  }, [printSize]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.printColorMode, printColorMode);
    } catch {
      // Ignore storage quota errors
    }
  }, [printColorMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.queuedReceipts, JSON.stringify(queuedReceipts));
    } catch {
      // Ignore storage quota errors
    }
  }, [queuedReceipts]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  };

  const handleAddToCart = (item: { title: string; category: ItemCategory; unitPrice: number }) => {
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (entry) =>
          entry.title === item.title &&
          entry.category === item.category &&
          entry.unitPrice === item.unitPrice,
      );
      if (existingIndex !== -1) {
        return prev.map((entry, idx) =>
          idx === existingIndex ? { ...entry, quantity: entry.quantity + 1 } : entry,
        );
      }
      return [
        ...prev,
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          title: item.title,
          category: item.category,
          unitPrice: item.unitPrice,
          quantity: 1,
        },
      ];
    });
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
    showToast('تم حذف الطلب من الوصل');
  };

  const handleClearCart = () => {
    if (cart.length === 0 && !customerName.trim() && discount === 0) {
      showToast('الوصل فارغ بالفعل');
      return;
    }
    setCart([]);
    setCustomerName('');
    setDiscount(0);
    showToast('تم تجهيز وصل لزبون جديد');
  };

  const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const effectiveDiscount = Math.min(subtotal, Math.max(0, discount));
  const grandTotal = Math.max(0, subtotal - effectiveDiscount);

  const currentReceiptDraft: QueuedReceipt | null =
    cart.length > 0
      ? {
          id: 'active-receipt',
          receiptNumber,
          customerName,
          items: cart,
          subtotal,
          discount: effectiveDiscount,
          grandTotal,
          createdAt: formatReceiptDateTime(),
        }
      : null;

  const maxSlots = printSize === 'a4' ? 1 : printSize === 'a5' ? 2 : 4;

  const receiptsForSheet: QueuedReceipt[] = (() => {
    if (printSize === 'a4') {
      if (currentReceiptDraft) return [currentReceiptDraft];
      return queuedReceipts.slice(0, 1);
    }
    const combined = [...queuedReceipts];
    if (currentReceiptDraft && combined.length < maxSlots) {
      combined.push(currentReceiptDraft);
    }
    return combined.slice(0, maxSlots);
  })();

  const handleQueueCurrentReceipt = () => {
    if (!currentReceiptDraft) {
      showToast('أضف طلباً للوصل الحالي قبل حفظه في الورقة');
      return;
    }
    if (queuedReceipts.length >= maxSlots) {
      showToast(`ورقة ${printSize.toUpperCase()} ممتلئة (${maxSlots}/${maxSlots})`);
      return;
    }

    const savedNum = receiptNumber;
    setQueuedReceipts((prev) => [
      ...prev,
      {
        ...currentReceiptDraft,
        id: `q-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      },
    ]);
    const nextReceiptNum = savedNum + 1;
    setReceiptNumber(nextReceiptNum);
    try {
      localStorage.setItem(STORAGE_KEYS.receiptCounter, String(nextReceiptNum));
    } catch {
      // Ignore storage error
    }
    setCart([]);
    setCustomerName('');
    setDiscount(0);
    showToast(`تم حفظ الوصل #${savedNum} في الورقة — أدخل الزبون التالي`);
  };

  const handleRemoveQueuedReceipt = (id: string) => {
    setQueuedReceipts((prev) => prev.filter((r) => r.id !== id));
    showToast('تمت إزالة الوصل من ورقة الطباعة');
  };

  const handleClearQueue = () => {
    setQueuedReceipts([]);
    showToast('تم تفريغ وصولات ورقة الطباعة');
  };

  const handleOpenPreview = () => {
    if (receiptsForSheet.length === 0) {
      showToast('أضف طلباً واحداً على الأقل قبل المعاينة والطباعة');
      return;
    }
    setIsPreviewOpen(true);
  };

  const handlePrintReceipt = () => {
    if (receiptsForSheet.length === 0) {
      showToast('أضف طلباً واحداً على الأقل قبل الطباعة');
      return;
    }

    window.print();

    if (currentReceiptDraft) {
      const nextReceiptNum = receiptNumber + 1;
      setReceiptNumber(nextReceiptNum);
      try {
        localStorage.setItem(STORAGE_KEYS.receiptCounter, String(nextReceiptNum));
      } catch {
        // Ignore storage error
      }
    }
  };

  const handleCopyReceipt = async () => {
    if (cart.length === 0) {
      showToast('الوصل فارغ، أضف طلبات أولاً');
      return;
    }

    const text = buildReceiptText({
      shopInfo,
      customerName,
      receiptNumber,
      items: cart,
      subtotal,
      discount: effectiveDiscount,
      grandTotal,
    });

    try {
      await navigator.clipboard.writeText(text);
      showToast('تم نسخ نص الوصل إلى الحافظة');
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        showToast('تم نسخ نص الوصل إلى الحافظة');
      } catch {
        showToast('تعذر النسخ التلقائي');
      }
      document.body.removeChild(textarea);
    }
  };

  const handleSaveSettings = (newShopInfo: ShopInfo, newPricing: PricingConfig) => {
    setShopInfo(newShopInfo);
    setPricing(newPricing);
    try {
      localStorage.setItem(STORAGE_KEYS.shopInfo, JSON.stringify(newShopInfo));
      localStorage.setItem(STORAGE_KEYS.pricing, JSON.stringify(newPricing));
    } catch {
      // Ignore storage error
    }
    setIsSettingsOpen(false);
    showToast('تم حفظ إعدادات المطبعة بنجاح');
  };

  const tabs: Array<{ id: TabId; label: string; icon: typeof BookOpen; activeClass: string }> = [
    {
      id: 'booklets',
      label: 'طباعة ملازم',
      icon: BookOpen,
      activeClass: 'bg-indigo-600 text-white border-indigo-600',
    },
    {
      id: 'ids',
      label: 'مستمسكات',
      icon: CreditCard,
      activeClass: 'bg-emerald-600 text-white border-emerald-600',
    },
    {
      id: 'quick',
      label: 'استنساخ ورق',
      icon: FileText,
      activeClass: 'bg-amber-600 text-white border-amber-600',
    },
  ];

  return (
    <>
      <div className="min-h-screen flex flex-col justify-between bg-slate-100 text-slate-900 print:hidden">
        {/* الشريط العلوي */}
        <header className="bg-slate-950 text-white border-b border-slate-800 sticky top-0 z-30">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-15 flex items-center justify-between gap-8">
            {/* المنطقة الأولى: اسم المطبعة */}
            <div className="flex items-center gap-2.5 min-w-0">
              <Printer className="w-5 h-5 text-indigo-400 shrink-0" />
              <h1 className="text-base sm:text-lg font-black tracking-tight text-white truncate">
                {shopInfo.libraryName}
              </h1>
            </div>

            {/* المنطقة الثانية: روابط الأقسام السريعة */}
            <nav className="hidden md:flex items-center gap-6 text-sm font-bold text-slate-300">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                      isActive
                        ? 'text-white border-indigo-400'
                        : 'border-transparent hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </nav>

            {/* المنطقة الثالثة: زر الإعدادات */}
            <button
              type="button"
              onClick={() => setIsSettingsOpen(true)}
              className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 active:scale-[0.98] transition-all px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border border-slate-700 text-white whitespace-nowrap shrink-0"
            >
              <Settings className="w-4 h-4 text-amber-300 shrink-0" />
              <span>إعدادات المطبعة</span>
            </button>
          </div>
        </header>

        {/* المحتوى الرئيسي */}
        <main className="max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-6 flex-grow">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* العمود الأيمن: التبويبات الثلاثة والحاسبة */}
            <section className="lg:col-span-7 space-y-4">
              {/* شريط التنقل بين الأقسام */}
              <div
                role="tablist"
                aria-label="أقسام الحاسبة"
                className="grid grid-cols-3 gap-2 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-xs"
              >
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      role="tab"
                      aria-selected={isActive}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center justify-center gap-2 py-3 px-2 rounded-xl font-extrabold text-xs sm:text-sm transition-all whitespace-nowrap border ${
                        isActive
                          ? tab.activeClass
                          : 'border-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* القسم النشط */}
              {activeTab === 'booklets' && (
                <BookletsCalculator
                  pricing={pricing}
                  onAddToCart={handleAddToCart}
                  onShowToast={showToast}
                />
              )}
              {activeTab === 'ids' && (
                <IdsCalculator
                  pricing={pricing}
                  onAddToCart={handleAddToCart}
                  onShowToast={showToast}
                />
              )}
              {activeTab === 'quick' && (
                <QuickCopyCalculator
                  pricing={pricing}
                  onAddToCart={handleAddToCart}
                  onShowToast={showToast}
                />
              )}
            </section>

            {/* العمود الأيسر: وصل الزبون الموحد */}
            <aside className="lg:col-span-5 lg:sticky lg:top-20">
              <ReceiptPanel
                items={cart}
                customerName={customerName}
                receiptNumber={receiptNumber}
                subtotal={subtotal}
                discount={discount}
                effectiveDiscount={effectiveDiscount}
                grandTotal={grandTotal}
                printSize={printSize}
                printColorMode={printColorMode}
                queuedReceipts={queuedReceipts}
                onCustomerNameChange={setCustomerName}
                onDiscountChange={setDiscount}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                onClearCart={handleClearCart}
                onPrintSizeChange={setPrintSize}
                onPrintColorModeChange={setPrintColorMode}
                onQueueCurrentReceipt={handleQueueCurrentReceipt}
                onRemoveQueuedReceipt={handleRemoveQueuedReceipt}
                onClearQueue={handleClearQueue}
                onOpenPreview={handleOpenPreview}
                onPrintReceipt={handlePrintReceipt}
                onCopyReceipt={handleCopyReceipt}
              />
            </aside>
          </div>
        </main>

        {/* التذييل */}
        <footer className="max-w-[1200px] w-full mx-auto px-4 sm:px-6 py-4 text-xs text-slate-500 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80">
          <span>{shopInfo.libraryName} · ملازم · مستمسكات · استنساخ سريع</span>
          <span className="tabular-nums">التسعيرة المعتمدة بالدينار العراقي (د.ع)</span>
        </footer>
      </div>

      {/* قالب ورقة A4 المخصص للطباعة و PDF */}
      <PrintableReceipt
        shopInfo={shopInfo}
        receipts={receiptsForSheet}
        size={printSize}
        colorMode={printColorMode}
      />

      {/* نافذة معاينة ورقة الطباعة */}
      <PrintPreviewModal
        isOpen={isPreviewOpen}
        shopInfo={shopInfo}
        receipts={receiptsForSheet}
        size={printSize}
        colorMode={printColorMode}
        hasQueuedReceipts={queuedReceipts.length > 0}
        onSizeChange={setPrintSize}
        onColorModeChange={setPrintColorMode}
        onPrintNow={handlePrintReceipt}
        onClearQueue={handleClearQueue}
        onClose={() => setIsPreviewOpen(false)}
      />

      {/* نافذة الإعدادات */}
      <SettingsModal
        isOpen={isSettingsOpen}
        shopInfo={shopInfo}
        pricing={pricing}
        onSave={handleSaveSettings}
        onClose={() => setIsSettingsOpen(false)}
      />

      {/* إشعار منبثق */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-5 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-5 py-3 rounded-xl shadow-lg font-bold text-sm transition-all duration-200 z-50 pointer-events-none print:hidden ${
          toastMessage ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
        }`}
      >
        {toastMessage}
      </div>
    </>
  );
}
