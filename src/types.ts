export type TabId = 'booklets' | 'ids' | 'quick';

export type BookletType = 'bw' | 'color';

export type QuickMode = 'bw1' | 'bw2' | 'color';

export type ItemCategory = 'ملزمة' | 'مستمسكات' | 'استنساخ';

export type PrintSize = 'a4' | 'a5' | 'a6';

export type PrintColorMode = 'color' | 'bw';

export interface CartItem {
  id: string;
  title: string;
  category: ItemCategory;
  unitPrice: number;
  quantity: number;
}

export interface QueuedReceipt {
  id: string;
  receiptNumber: number;
  customerName: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  grandTotal: number;
  createdAt: string;
}

export interface ShopInfo {
  libraryName: string;
  telegram: string;
  instagram: string;
  whatsapp: string;
}

export const DEFAULT_SHOP_INFO: ShopInfo = {
  libraryName: 'مطبعه حسين صاحب',
  telegram: 'h44bh',
  instagram: 'h44bh',
  whatsapp: '07806994976',
};

export interface PricingConfig {
  bookletBwPagesPerTier: number;
  bookletColorPagesPerTier: number;
  bookletTierPrice: number;
  bookletCoverPrice: number;
  idPackOfThreePrice: number;
  idSinglePrice: number;
  idFolderPrice: number;
  quickBw1Price: number;
  quickBw2Price: number;
  quickColorPrice: number;
}

export const DEFAULT_PRICING: PricingConfig = {
  bookletBwPagesPerTier: 8,
  bookletColorPagesPerTier: 4,
  bookletTierPrice: 250,
  bookletCoverPrice: 500,
  idPackOfThreePrice: 1000,
  idSinglePrice: 500,
  idFolderPrice: 500,
  quickBw1Price: 250,
  quickBw2Price: 500,
  quickColorPrice: 500,
};

export interface BookletCalculation {
  pages: number;
  sheets: number;
  tiers: number;
  printCost: number;
  coverCost: number;
  total: number;
  hasCover: boolean;
  freeRemaining: number;
  maxInTier: number;
}

export interface IdsCalculation {
  count: number;
  cardsCost: number;
  folderCost: number;
  total: number;
  hasFolder: boolean;
}

export interface QuickCalculation {
  count: number;
  unitPrice: number;
  total: number;
  modeLabel: string;
}
