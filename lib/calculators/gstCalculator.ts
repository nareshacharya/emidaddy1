import { GSTCalculation } from '../models/calculatorModels';

export function calculateGST(
  originalPrice: number,
  gstRate: number,
  includeGST: boolean = false
): GSTCalculation {
  let gstAmount: number;
  let finalPrice: number;
  let basePrice: number;
  
  if (includeGST) {
    basePrice = originalPrice / (1 + gstRate / 100);
    gstAmount = originalPrice - basePrice;
    finalPrice = originalPrice;
  } else {
    basePrice = originalPrice;
    gstAmount = originalPrice * (gstRate / 100);
    finalPrice = originalPrice + gstAmount;
  }
  
  return {
    originalPrice: Math.round(basePrice),
    gstRate,
    gstAmount: Math.round(gstAmount),
    finalPrice: Math.round(finalPrice)
  };
}

export function reverseGST(
  priceWithGST: number,
  gstRate: number
): GSTCalculation {
  const basePrice = priceWithGST / (1 + gstRate / 100);
  const gstAmount = priceWithGST - basePrice;
  
  return {
    originalPrice: Math.round(basePrice),
    gstRate,
    gstAmount: Math.round(gstAmount),
    finalPrice: Math.round(priceWithGST)
  };
}
