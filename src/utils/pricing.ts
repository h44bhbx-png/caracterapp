import {
  BookletCalculation,
  BookletType,
  CartItem,
  IdsCalculation,
  PricingConfig,
  QuickCalculation,
  QuickMode,
  ShopInfo,
} from '../types';

export function formatNum(n: number): string {
  return Number(n || 0).toLocaleString('en-US');
}

export function computeBooklet(
  pages: number,
  type: BookletType,
  hasCover: boolean,
  pricing: PricingConfig,
): BookletCalculation {
  const safePages = Math.max(0, Math.floor(pages || 0));
  const perTier =
    type === 'bw'
      ? Math.max(1, pricing.bookletBwPagesPerTier)
      : Math.max(1, pricing.bookletColorPagesPerTier);
  const tiers = safePages > 0 ? Math.ceil(safePages / perTier) : 0;
  const printCost = tiers * pricing.bookletTierPrice;
  const coverCost = hasCover ? pricing.bookletCoverPrice : 0;
  const total = printCost + coverCost;
  const sheets = Math.ceil(safePages / 2);
  const maxInTier = tiers * perTier;
  const freeRemaining = Math.max(0, maxInTier - safePages);

  return {
    pages: safePages,
    sheets,
    tiers,
    printCost,
    coverCost,
    total,
    hasCover,
    freeRemaining,
    maxInTier,
  };
}

export function computeIds(
  count: number,
  hasFolder: boolean,
  pricing: PricingConfig,
): IdsCalculation {
  const safeCount = Math.max(0, Math.floor(count || 0));
  const fullPacks = Math.floor(safeCount / 3);
  const remainder = safeCount % 3;

  let cardsCost = fullPacks * pricing.idPackOfThreePrice;
  if (remainder === 1) {
    cardsCost += pricing.idSinglePrice;
  } else if (remainder === 2) {
    cardsCost += pricing.idPackOfThreePrice;
  }

  const folderCost = hasFolder ? pricing.idFolderPrice : 0;
  const total = cardsCost + folderCost;

  return {
    count: safeCount,
    cardsCost,
    folderCost,
    total,
    hasFolder,
  };
}

export function computeQuick(
  count: number,
  mode: QuickMode,
  pricing: PricingConfig,
): QuickCalculation {
  const safeCount = Math.max(0, Math.floor(count || 0));
  let unitPrice = pricing.quickBw1Price;
  let modeLabel = 'عادي - وجه واحد';

  if (mode === 'bw2') {
    unitPrice = pricing.quickBw2Price;
    modeLabel = 'عادي - وجهين';
  } else if (mode === 'color') {
    unitPrice = pricing.quickColorPrice;
    modeLabel = 'ملون (وجه/وجهين)';
  }

  return {
    count: safeCount,
    unitPrice,
    total: safeCount * unitPrice,
    modeLabel,
  };
}

export function formatReceiptDateTime(date: Date = new Date()): string {
  return date.toLocaleString('ar-IQ', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function buildReceiptText(params: {
  shopInfo: ShopInfo;
  customerName: string;
  receiptNumber: number;
  items: CartItem[];
  subtotal: number;
  discount: number;
  grandTotal: number;
}): string {
  const { shopInfo, customerName, receiptNumber, items, subtotal, discount, grandTotal } = params;
  const cleanCustomer = customerName.trim() || 'زبون نقدي';
  const lines: string[] = [
    `🖨️ ${shopInfo.libraryName}`,
    `وصل استنساخ وطباعة رقم: #${receiptNumber}`,
    `الزبون: ${cleanCustomer}`,
    `التاريخ: ${formatReceiptDateTime()}`,
    '────────────────────────',
  ];

  items.forEach((item, index) => {
    const qtySuffix = item.quantity > 1 ? ` × ${item.quantity}` : '';
    const lineTotal = item.unitPrice * item.quantity;
    lines.push(`${index + 1}. ${item.title}${qtySuffix} — ${formatNum(lineTotal)} د.ع`);
  });

  lines.push('────────────────────────');
  if (discount > 0) {
    lines.push(`المجموع قبل الخصم: ${formatNum(subtotal)} د.ع`);
    lines.push(`الخصم: -${formatNum(discount)} د.ع`);
    lines.push(`السعر بعد الخصم: ${formatNum(grandTotal)} دينار عراقي`);
  } else {
    lines.push(`المجموع الكلي: ${formatNum(grandTotal)} دينار عراقي`);
  }
  lines.push(`تيليكرام: @${shopInfo.telegram} | انستكرام: @${shopInfo.instagram}`);
  lines.push(`واتساب: ${shopInfo.whatsapp}`);
  lines.push('شكراً لزيارتكم • نتمنى لكم التوفيق');

  return lines.join('\n');
}
