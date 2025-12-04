import { VehicleTCOCalculation } from '../models/calculatorModels';

const FUEL_PRICES = {
  petrol: 105,
  diesel: 95,
  cng: 75,
  electric: 8
};

const MILEAGE = {
  petrol: 15,
  diesel: 20,
  cng: 18,
  electric: 5
};

export function calculateVehicleTCO(
  vehiclePrice: number,
  downPayment: number,
  loanTenure: number,
  interestRate: number,
  fuelType: 'petrol' | 'diesel' | 'cng' | 'electric',
  monthlyKm: number,
  ownershipYears: number
): VehicleTCOCalculation {
  const loanAmount = vehiclePrice - downPayment;
  const monthlyRate = interestRate / 12 / 100;
  const numPayments = loanTenure * 12;
  
  const emi = loanAmount > 0
    ? (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / 
      (Math.pow(1 + monthlyRate, numPayments) - 1)
    : 0;
  
  const fuelPrice = FUEL_PRICES[fuelType];
  const mileage = MILEAGE[fuelType];
  const fuelCost = fuelType === 'electric'
    ? (monthlyKm * fuelPrice) / 100
    : (monthlyKm / mileage) * fuelPrice;
  
  const maintenanceCost = vehiclePrice * 0.005;
  
  const insuranceCost = vehiclePrice * 0.03 / 12;
  
  const totalMonthlyEMI = emi * Math.min(loanTenure * 12, ownershipYears * 12);
  const totalFuelCost = fuelCost * ownershipYears * 12;
  const totalMaintenanceCost = maintenanceCost * ownershipYears * 12;
  const totalInsuranceCost = insuranceCost * ownershipYears * 12;
  
  const depreciation = vehiclePrice * 0.15 * ownershipYears;
  
  const totalCost = downPayment + totalMonthlyEMI + totalFuelCost + 
                    totalMaintenanceCost + totalInsuranceCost;
  
  const totalKm = monthlyKm * ownershipYears * 12;
  const costPerKm = totalCost / totalKm;
  
  return {
    vehiclePrice,
    downPayment,
    loanTenure,
    interestRate,
    fuelType,
    monthlyKm,
    ownershipYears,
    emi: Math.round(emi),
    fuelCost: Math.round(fuelCost),
    maintenanceCost: Math.round(maintenanceCost),
    insuranceCost: Math.round(insuranceCost),
    totalCost: Math.round(totalCost),
    costPerKm: Math.round(costPerKm * 100) / 100
  };
}
