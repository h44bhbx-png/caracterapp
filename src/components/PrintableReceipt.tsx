import React from 'react';
import { PrintColorMode, PrintSize, QueuedReceipt, ShopInfo } from '../types';
import { PrintableSheet } from './PrintableSheet';

interface PrintableReceiptProps {
  shopInfo: ShopInfo;
  receipts: QueuedReceipt[];
  size: PrintSize;
  colorMode: PrintColorMode;
}

export const PrintableReceipt: React.FC<PrintableReceiptProps> = ({
  shopInfo,
  receipts,
  size,
  colorMode,
}) => {
  return (
    <div id="printableReceiptArea" className="hidden print:block w-full bg-white" dir="rtl">
      <PrintableSheet
        shopInfo={shopInfo}
        receipts={receipts}
        size={size}
        colorMode={colorMode}
        isPreview={false}
      />
    </div>
  );
};
