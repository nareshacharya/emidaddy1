'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ThemeToggle from '@/components/ui/ThemeToggle';

interface VehicleRecommendation {
  name: string;
  type: string;
  price: number;
  fuelType: string;
  mileage: string;
  seating: number;
  features: string[];
  matchScore: number;
  image: string;
  pros: string[];
  cons: string[];
}

export default function VehicleAdvisorWizard() {
  const [step, setStep] = useState(1);
  const [mounted, setMounted] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const [formData, setFormData] = useState({
    budget: 1000000,
    usage: '',
    fuelPreference: '',
    seating: 5,
    priority: '',
    features: [] as string[],
    monthlyIncome: 100000,
    existingLoans: 0,
    downPayment: 200000,
    cityDriving: 50,
    highwayDriving: 50
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  const updateFormData = (key: string, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const toggleFeature = (feature: string) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter(f => f !== feature)
        : [...prev.features, feature]
    }));
  };

  const getRecommendations = (): VehicleRecommendation[] => {
    const recommendations: VehicleRecommendation[] = [];

    if (formData.budget <= 800000) {
      recommendations.push({
        name: 'Maruti Suzuki Swift',
        type: 'Hatchback',
        price: 599000,
        fuelType: 'Petrol',
        mileage: '23.2 km/l',
        seating: 5,
        features: ['Touchscreen Infotainment', 'Automatic Climate Control', 'Rear Parking Sensors'],
        matchScore: 92,
        image: 'https://readdy.ai/api/search-image?query=modern%20maruti%20suzuki%20swift%20hatchback%20car%20in%20vibrant%20red%20color%20parked%20in%20clean%20white%20studio%20background%20with%20professional%20automotive%20photography%20lighting%20showing%20front%20three%20quarter%20view%20sleek%20design%20compact%20city%20car%20with%20sporty%20styling%20and%20aerodynamic%20body%20lines&width=800&height=600&seq=swift001&orientation=landscape',
        pros: ['Excellent fuel efficiency', 'Low maintenance cost', 'Great resale value'],
        cons: ['Basic interior quality', 'Limited boot space']
      });
      recommendations.push({
        name: 'Hyundai i20',
        type: 'Hatchback',
        price: 699000,
        fuelType: 'Petrol',
        mileage: '20.4 km/l',
        seating: 5,
        features: ['Digital Cluster', 'Sunroof', 'Wireless Charging', 'Connected Car Tech'],
        matchScore: 89,
        image: 'https://readdy.ai/api/search-image?query=premium%20hyundai%20i20%20hatchback%20in%20sleek%20silver%20metallic%20color%20on%20clean%20white%20studio%20background%20with%20professional%20lighting%20showing%20side%20profile%20modern%20premium%20hatchback%20with%20sophisticated%20design%20sporty%20alloy%20wheels%20and%20elegant%20body%20contours&width=800&height=600&seq=i20001&orientation=landscape',
        pros: ['Premium features', 'Spacious cabin', 'Modern design'],
        cons: ['Higher maintenance cost', 'Slightly expensive']
      });
    }

    if (formData.budget >= 700000 && formData.budget <= 1500000) {
      recommendations.push({
        name: 'Hyundai Creta',
        type: 'SUV',
        price: 1099000,
        fuelType: 'Diesel',
        mileage: '18.5 km/l',
        seating: 5,
        features: ['Panoramic Sunroof', 'Ventilated Seats', 'ADAS', '360° Camera'],
        matchScore: 95,
        image: 'https://readdy.ai/api/search-image?query=stylish%20hyundai%20creta%20suv%20in%20deep%20blue%20metallic%20color%20on%20pristine%20white%20studio%20background%20with%20professional%20automotive%20lighting%20showing%20front%20three%20quarter%20angle%20modern%20compact%20suv%20with%20bold%20grille%20led%20headlights%20and%20muscular%20stance&width=800&height=600&seq=creta001&orientation=landscape',
        pros: ['Feature-rich', 'Comfortable ride', 'Strong brand value'],
        cons: ['Expensive variants', 'Diesel maintenance']
      });
      recommendations.push({
        name: 'Kia Seltos',
        type: 'SUV',
        price: 1099000,
        fuelType: 'Petrol',
        mileage: '16.8 km/l',
        seating: 5,
        features: ['Connected Tech', 'Bose Sound System', 'Air Purifier', 'Cruise Control'],
        matchScore: 93,
        image: 'https://readdy.ai/api/search-image?query=premium%20kia%20seltos%20suv%20in%20glossy%20white%20pearl%20color%20on%20clean%20white%20studio%20background%20with%20professional%20lighting%20showing%20side%20three%20quarter%20view%20sporty%20compact%20suv%20with%20tiger%20nose%20grille%20sharp%20led%20lights%20and%20dynamic%20design%20elements&width=800&height=600&seq=seltos001&orientation=landscape',
        pros: ['Loaded with tech', 'Sporty design', 'Good warranty'],
        cons: ['Firm suspension', 'Average mileage']
      });
    }

    if (formData.budget >= 1200000 && formData.budget <= 2000000) {
      recommendations.push({
        name: 'Mahindra Scorpio-N',
        type: 'SUV',
        price: 1399000,
        fuelType: 'Diesel',
        mileage: '15.2 km/l',
        seating: 7,
        features: ['4WD', 'Terrain Modes', 'Wireless Android Auto', 'Dual-Zone AC'],
        matchScore: 90,
        image: 'https://readdy.ai/api/search-image?query=rugged%20mahindra%20scorpio%20n%20suv%20in%20bold%20black%20color%20on%20white%20studio%20background%20with%20dramatic%20lighting%20showing%20front%20angle%20powerful%20seven%20seater%20suv%20with%20aggressive%20grille%20high%20ground%20clearance%20and%20commanding%20road%20presence&width=800&height=600&seq=scorpion001&orientation=landscape',
        pros: ['Powerful engine', '7-seater option', 'Off-road capable'],
        cons: ['Bulky size', 'Higher fuel cost']
      });
      recommendations.push({
        name: 'Toyota Fortuner',
        type: 'SUV',
        price: 3299000,
        fuelType: 'Diesel',
        mileage: '14.2 km/l',
        seating: 7,
        features: ['4x4', 'Leather Seats', 'JBL Audio', 'Hill Assist'],
        matchScore: 88,
        image: 'https://readdy.ai/api/search-image?query=luxurious%20toyota%20fortuner%20suv%20in%20elegant%20silver%20metallic%20on%20clean%20white%20studio%20background%20with%20premium%20lighting%20showing%20three%20quarter%20front%20view%20premium%20seven%20seater%20suv%20with%20imposing%20chrome%20grille%20sophisticated%20design%20and%20commanding%20presence&width=800&height=600&seq=fortuner001&orientation=landscape',
        pros: ['Premium brand', 'Excellent resale', 'Reliable'],
        cons: ['Very expensive', 'High running cost']
      });
    }

    if (formData.budget >= 2000000) {
      recommendations.push({
        name: 'BMW X1',
        type: 'Luxury SUV',
        price: 4590000,
        fuelType: 'Petrol',
        mileage: '14.8 km/l',
        seating: 5,
        features: ['iDrive System', 'Panoramic Sunroof', 'Premium Audio', 'Ambient Lighting'],
        matchScore: 87,
        image: 'https://readdy.ai/api/search-image?query=premium%20bmw%20x1%20luxury%20suv%20in%20sophisticated%20dark%20grey%20metallic%20on%20pristine%20white%20studio%20background%20with%20elegant%20lighting%20showing%20side%20profile%20luxury%20compact%20suv%20with%20iconic%20kidney%20grille%20sleek%20lines%20and%20premium%20german%20engineering&width=800&height=600&seq=bmwx1001&orientation=landscape',
        pros: ['Luxury brand', 'Premium features', 'Driving dynamics'],
        cons: ['Expensive maintenance', 'High insurance']
      });
    }

    return recommendations.sort((a, b) => b.matchScore - a.matchScore).slice(0, 4);
  };

  const calculateAffordability = () => {
    const maxEMI = formData.monthlyIncome * 0.4;
    const loanAmount = formData.budget - formData.downPayment;
    const monthlyRate = 9.5 / 12 / 100;
    const months = 5 * 12;
    const emi = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    
    return {
      emi: Math.round(emi),
      maxEMI: Math.round(maxEMI),
      affordable: emi <= maxEMI,
      utilizationPercent: Math.round((emi / maxEMI) * 100)
    };
  };

  const recommendations = getRecommendations();
  const affordability = calculateAffordability();

  const renderStep1 = () => (
    <div className="space-y-6">
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">What's your budget?</label>
          <div className="text-xl font-semibold text-slate-900 dark:text-slate-100">₹{formData.budget.toLocaleString('en-IN')}</div>
        </div>
        <div className="flex gap-2 mb-3 flex-wrap">
          {[500000, 1000000, 1500000, 2000000, 3000000].map((preset) => (
            <button
              key={preset}
              onClick={() => updateFormData('budget', preset)}
              className={`whitespace-nowrap px-4 py-2 text-sm rounded-lg border transition-colors cursor-pointer ${
                formData.budget === preset
                  ? 'bg-orange-600 dark:bg-orange-500 text-white border-orange-600 dark:border-orange-500'
                  : 'bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-600 hover:border-orange-600 dark:hover:border-orange-500'
              }`}
            >
              ₹{preset >= 100000 ? `${preset / 100000}L` : `${preset / 1000}K`}
            </button>
          ))}
        </div>
        <input
          type="range"
          min="300000"
          max="5000000"
          step="50000"
          value={formData.budget}
          onChange={(e) => updateFormData('budget', Number(e.target.value))}
          className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-orange-600 dark:accent-orange-500"
        />
      </div>

      <div>
        <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3 block">Primary usage?</label>
        <div className="grid grid-cols-2 gap-3">
          {[
            { value: 'city', label: 'City Commute', icon: 'ri-building-line' },
            { value: 'highway', label: 'Highway Travel', icon: 'ri-road-map-line' },
            { value: 'family', label: 'Family Trips', icon: 'ri-group-line' },
            { value: 'offroad', label: 'Off-Road', icon: 'ri-compass-3-line' }
          ].map((option) => (
            <button
              key={option.value}
              onClick={() => updateFormData('usage', option.value)}
              className={`whitespace-nowrap p-4 rounded-xl border-2 transition-all cursor-pointer ${
                formData.usage === option.value
                  ? 'bg-orange-50 dark:bg-orange-900/20 border-orange-600 dark:border-orange-500'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-orange-300 dark:hover:border-orange-600'
              }`}
            >
              <div className={`w-10 h-10 flex items-center justify-center rounded-lg mb-2 ${
                formData.usage === option.value ? 'bg-orange-600 dark:bg-orange-500' : 'bg-slate-100 dark:bg-slate-700'
              }`}>
                <i className={`${option.icon} text-xl ${formData.usage === option.value ? 'text-white' : 'text-slate-600 dark:text-slate-400'}`}></i>
              </div>
              <div className={`text-sm font-medium ${formData.usage === option.value ? 'text-orange-600 dark:text-orange-400' : 'text-slate-700 dark:text-slate-300'}`}>
                {option.label}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3 block">Fuel preference?</label>
        <div className="grid grid-cols-3 gap-3">
          {[
            { value: 'petrol', label: 'Petrol', icon: 'ri-gas-station-line' },
            { value: 'diesel', label: 'Diesel', icon: 'ri-oil-line' },
            { value: 'electric', label: 'Electric', icon: 'ri-charging-pile-2-line' }
          ].map((option) => (
            <button
              key={option.value}
              onClick={() => updateFormData('fuelPreference', option.value)}
              className={`whitespace-nowrap p-4 rounded-xl border-2 transition-all cursor-pointer ${
                formData.fuelPreference === option.value
                  ? 'bg-orange-50 dark:bg-orange-900/20 border-orange-600 dark:border-orange-500'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-orange-300 dark:hover:border-orange-600'
              }`}
            >
              <div className={`w-10 h-10 flex items-center justify-center rounded-lg mb-2 mx-auto ${
                formData.fuelPreference === option.value ? 'bg-orange-600 dark:bg-orange-500' : 'bg-slate-100 dark:bg-slate-700'
              }`}>
                <i className={`${option.icon} text-xl ${formData.fuelPreference === option.value ? 'text-white' : 'text-slate-600 dark:text-slate-400'}`}></i>
              </div>
              <div className={`text-sm font-medium ${formData.fuelPreference === option.value ? 'text-orange-600 dark:text-orange-400' : 'text-slate-700 dark:text-slate-300'}`}>
                {option.label}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Seating capacity needed?</label>
          <div className="text-xl font-semibold text-slate-900 dark:text-slate-100">{formData.seating} seats</div>
        </div>
        <div className="flex gap-2 mb-3">
          {[5, 7, 8].map((seats) => (
            <button
              key={seats}
              onClick={() => updateFormData('seating', seats)}
              className={`whitespace-nowrap flex-1 px-4 py-3 text-sm rounded-lg border-2 transition-colors cursor-pointer ${
                formData.seating === seats
                  ? 'bg-orange-600 dark:bg-orange-500 text-white border-orange-600 dark:border-orange-500'
                  : 'bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-300 dark:border-slate-600 hover:border-orange-600 dark:hover:border-orange-500'
              }`}
            >
              {seats} Seats
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3 block">What's most important to you?</label>
        <div className="grid grid-cols-2 gap-3">
          {[
            { value: 'mileage', label: 'Fuel Efficiency', icon: 'ri-leaf-line' },
            { value: 'performance', label: 'Performance', icon: 'ri-speed-line' },
            { value: 'comfort', label: 'Comfort', icon: 'ri-armchair-line' },
            { value: 'safety', label: 'Safety', icon: 'ri-shield-check-line' }
          ].map((option) => (
            <button
              key={option.value}
              onClick={() => updateFormData('priority', option.value)}
              className={`whitespace-nowrap p-4 rounded-xl border-2 transition-all cursor-pointer ${
                formData.priority === option.value
                  ? 'bg-orange-50 dark:bg-orange-900/20 border-orange-600 dark:border-orange-500'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-orange-300 dark:hover:border-orange-600'
              }`}
            >
              <div className={`w-10 h-10 flex items-center justify-center rounded-lg mb-2 ${
                formData.priority === option.value ? 'bg-orange-600 dark:bg-orange-500' : 'bg-slate-100 dark:bg-slate-700'
              }`}>
                <i className={`${option.icon} text-xl ${formData.priority === option.value ? 'text-white' : 'text-slate-600 dark:text-slate-400'}`}></i>
              </div>
              <div className={`text-sm font-medium ${formData.priority === option.value ? 'text-orange-600 dark:text-orange-400' : 'text-slate-700 dark:text-slate-300'}`}>
                {option.label}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3 block">Must-have features?</label>
        <div className="grid grid-cols-2 gap-2">
          {[
            'Sunroof',
            'Touchscreen',
            'Parking Sensors',
            'Cruise Control',
            'Leather Seats',
            'Wireless Charging',
            'Connected Car',
            'ADAS'
          ].map((feature) => (
            <button
              key={feature}
              onClick={() => toggleFeature(feature)}
              className={`whitespace-nowrap px-4 py-3 text-sm rounded-lg border-2 transition-all cursor-pointer ${
                formData.features.includes(feature)
                  ? 'bg-orange-50 dark:bg-orange-900/20 border-orange-600 dark:border-orange-500 text-orange-600 dark:text-orange-400'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-orange-300 dark:hover:border-orange-600'
              }`}
            >
              <i className={`${formData.features.includes(feature) ? 'ri-checkbox-circle-fill' : 'ri-checkbox-blank-circle-line'} mr-2`}></i>
              {feature}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Monthly income</label>
          <div className="text-xl font-semibold text-slate-900 dark:text-slate-100">₹{formData.monthlyIncome.toLocaleString('en-IN')}</div>
        </div>
        <input
          type="range"
          min="30000"
          max="500000"
          step="10000"
          value={formData.monthlyIncome}
          onChange={(e) => updateFormData('monthlyIncome', Number(e.target.value))}
          className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-orange-600 dark:accent-orange-500"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Down payment you can make</label>
          <div className="text-xl font-semibold text-slate-900 dark:text-slate-100">₹{formData.downPayment.toLocaleString('en-IN')}</div>
        </div>
        <input
          type="range"
          min="0"
          max={formData.budget}
          step="50000"
          value={formData.downPayment}
          onChange={(e) => updateFormData('downPayment', Number(e.target.value))}
          className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-orange-600 dark:accent-orange-500"
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Existing loan EMIs</label>
          <div className="text-xl font-semibold text-slate-900 dark:text-slate-100">₹{formData.existingLoans.toLocaleString('en-IN')}</div>
        </div>
        <input
          type="range"
          min="0"
          max="100000"
          step="5000"
          value={formData.existingLoans}
          onChange={(e) => updateFormData('existingLoans', Number(e.target.value))}
          className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-orange-600 dark:accent-orange-500"
        />
      </div>

      <div className={`rounded-xl p-6 border-l-4 ${affordability.affordable ? 'bg-green-50 dark:bg-green-900/20 border-green-500' : 'bg-red-50 dark:bg-red-900/20 border-red-500'}`}>
        <div className="flex items-start gap-4">
          <div className={`w-12 h-12 flex items-center justify-center rounded-full ${affordability.affordable ? 'bg-green-500' : 'bg-red-500'}`}>
            <i className={`text-white text-2xl ${affordability.affordable ? 'ri-check-line' : 'ri-alert-line'}`}></i>
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Affordability Check</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Estimated Monthly EMI</span>
                <span className="font-semibold text-slate-900 dark:text-slate-100">₹{affordability.emi.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">Maximum Recommended EMI</span>
                <span className="font-semibold text-slate-900 dark:text-slate-100">₹{affordability.maxEMI.toLocaleString('en-IN')}</span>
              </div>
              <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden mt-3">
                <div
                  className={`h-full rounded-full transition-all ${affordability.affordable ? 'bg-green-500' : 'bg-red-500'}`}
                  style={{ width: `${Math.min(affordability.utilizationPercent, 100)}%` }}
                ></div>
              </div>
              <p className={`text-xs mt-2 ${affordability.affordable ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                {affordability.affordable 
                  ? `Great! This vehicle is within your budget (${affordability.utilizationPercent}% of recommended EMI)`
                  : `This might stretch your budget (${affordability.utilizationPercent}% of recommended EMI). Consider a lower budget or higher down payment.`
                }
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderResults = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-orange-600 to-amber-600 dark:from-orange-700 dark:to-amber-700 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 flex items-center justify-center bg-white/20 rounded-full backdrop-blur-sm">
            <i className="ri-trophy-line text-2xl"></i>
          </div>
          <div>
            <h3 className="text-xl font-bold">Your Perfect Matches</h3>
            <p className="text-sm opacity-90">Based on your preferences and budget</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4 bg-white/10 rounded-xl p-4 backdrop-blur-sm">
          <div>
            <div className="text-xs opacity-90 mb-1">Budget</div>
            <div className="text-lg font-semibold">₹{formData.budget.toLocaleString('en-IN')}</div>
          </div>
          <div>
            <div className="text-xs opacity-90 mb-1">Usage</div>
            <div className="text-lg font-semibold capitalize">{formData.usage}</div>
          </div>
          <div>
            <div className="text-xs opacity-90 mb-1">Fuel</div>
            <div className="text-lg font-semibold capitalize">{formData.fuelPreference}</div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {recommendations.map((vehicle, index) => (
          <div key={index} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-xl transition-all">
            <div className="grid lg:grid-cols-5 gap-6 p-6">
              <div className="lg:col-span-2">
                <div className="relative h-48 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-900">
                  <Image
                    src={vehicle.image}
                    alt={vehicle.name}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-3 right-3 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                    {vehicle.matchScore}% Match
                  </div>
                </div>
              </div>
              
              <div className="lg:col-span-3 space-y-4">
                <div>
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="text-xl font-bold text-slate-900 dark:text-white">{vehicle.name}</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{vehicle.type}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">₹{(vehicle.price / 100000).toFixed(2)}L</div>
                      <div className="text-xs text-slate-600 dark:text-slate-400">Ex-showroom</div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <div className="bg-slate-50 dark:bg-slate-900 rounded-lg p-3">
                      <div className="w-8 h-8 flex items-center justify-center bg-blue-100 dark:bg-blue-900/30 rounded-lg mb-2">
                        <i className="ri-gas-station-line text-blue-600 dark:text-blue-400"></i>
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400">Mileage</div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">{vehicle.mileage}</div>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-900 rounded-lg p-3">
                      <div className="w-8 h-8 flex items-center justify-center bg-purple-100 dark:bg-purple-900/30 rounded-lg mb-2">
                        <i className="ri-user-line text-purple-600 dark:text-purple-400"></i>
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400">Seating</div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">{vehicle.seating} Seats</div>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-900 rounded-lg p-3">
                      <div className="w-8 h-8 flex items-center justify-center bg-green-100 dark:bg-green-900/30 rounded-lg mb-2">
                        <i className="ri-oil-line text-green-600 dark:text-green-400"></i>
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400">Fuel</div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">{vehicle.fuelType}</div>
                    </div>
                  </div>

                  <div className="grid lg:grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs font-medium text-green-600 dark:text-green-400 mb-2 flex items-center gap-1">
                        <i className="ri-check-line"></i>
                        Pros
                      </div>
                      <ul className="space-y-1">
                        {vehicle.pros.map((pro, i) => (
                          <li key={i} className="text-xs text-slate-600 dark:text-slate-400 flex items-start gap-2">
                            <i className="ri-arrow-right-s-line text-green-500 mt-0.5"></i>
                            {pro}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <div className="text-xs font-medium text-red-600 dark:text-red-400 mb-2 flex items-center gap-1">
                        <i className="ri-close-line"></i>
                        Cons
                      </div>
                      <ul className="space-y-1">
                        {vehicle.cons.map((con, i) => (
                          <li key={i} className="text-xs text-slate-600 dark:text-slate-400 flex items-start gap-2">
                            <i className="ri-arrow-right-s-line text-red-500 mt-0.5"></i>
                            {con}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 pt-4 border-t border-slate-200 dark:border-slate-700">
                  <button className="whitespace-nowrap flex-1 py-2 bg-orange-600 dark:bg-orange-500 text-white rounded-lg text-sm font-medium hover:bg-orange-700 dark:hover:bg-orange-600 transition-colors cursor-pointer">
                    Get Best Price
                  </button>
                  <button className="whitespace-nowrap px-4 py-2 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg text-sm font-medium hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors cursor-pointer">
                    Compare
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors" suppressHydrationWarning={true}>
      <header className="sticky top-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 cursor-pointer">
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">EMIdaddy</span>
            <Image 
              src="https://static.readdy.ai/image/dbeb91d70bf7c7ea8c36eb3ec2049dba/88a435199b08821e99f6af37a151b749.png" 
              alt="Logo" 
              width={40} 
              height={40} 
              className="rounded-lg" 
            />
          </Link>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/" className="w-10 h-10 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer">
              <i className="ri-close-line text-2xl"></i>
            </Link>
          </div>
        </div>
      </header>

      <main className="px-4 sm:px-6 lg:px-8 py-8 pb-24">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 flex items-center justify-center bg-gradient-to-br from-amber-600 to-orange-600 rounded-2xl shadow-lg">
                <i className="ri-car-line text-3xl text-white"></i>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Vehicle Advisor</h1>
                <p className="text-slate-600 dark:text-slate-400">Find your perfect vehicle match</p>
              </div>
            </div>

            {!showResults && (
              <div className="flex items-center gap-2 mb-6">
                {[1, 2, 3].map((s) => (
                  <div key={s} className="flex items-center flex-1">
                    <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-semibold transition-all ${
                      step >= s ? 'bg-orange-600 dark:bg-orange-500 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
                    }`}>
                      {s}
                    </div>
                    {s < 3 && (
                      <div className={`flex-1 h-1 mx-2 rounded-full transition-all ${
                        step > s ? 'bg-orange-600 dark:bg-orange-500' : 'bg-slate-200 dark:bg-slate-700'
                      }`}></div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-8 shadow-sm">
            {!showResults ? (
              <>
                {step === 1 && renderStep1()}
                {step === 2 && renderStep2()}
                {step === 3 && renderStep3()}

                <div className="flex gap-3 mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
                  {step > 1 && (
                    <button
                      onClick={() => setStep(step - 1)}
                      className="whitespace-nowrap px-6 py-3 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl font-medium hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors cursor-pointer"
                    >
                      <i className="ri-arrow-left-line mr-2"></i>
                      Back
                    </button>
                  )}
                  <button
                    onClick={() => {
                      if (step < 3) {
                        setStep(step + 1);
                      } else {
                        setShowResults(true);
                      }
                    }}
                    className="whitespace-nowrap flex-1 py-3 bg-orange-600 dark:bg-orange-500 text-white rounded-xl font-medium hover:bg-orange-700 dark:hover:bg-orange-600 transition-colors shadow-lg cursor-pointer"
                  >
                    {step < 3 ? (
                      <>
                        Continue
                        <i className="ri-arrow-right-line ml-2"></i>
                      </>
                    ) : (
                      <>
                        <i className="ri-search-line mr-2"></i>
                        Find My Vehicle
                      </>
                    )}
                  </button>
                </div>
              </>
            ) : (
              <>
                {renderResults()}
                <div className="flex gap-3 mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
                  <button
                    onClick={() => {
                      setShowResults(false);
                      setStep(1);
                    }}
                    className="whitespace-nowrap flex-1 py-3 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl font-medium hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors cursor-pointer"
                  >
                    <i className="ri-refresh-line mr-2"></i>
                    Start Over
                  </button>
                  <button className="whitespace-nowrap flex-1 py-3 bg-orange-600 dark:bg-orange-500 text-white rounded-xl font-medium hover:bg-orange-700 dark:hover:bg-orange-600 transition-colors cursor-pointer">
                    <i className="ri-download-line mr-2"></i>
                    Download Report
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </main>

      <footer className="bg-slate-900 dark:bg-black text-slate-300 dark:text-slate-400 px-4 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-5 gap-8 mb-8">
            <div>
              <h4 className="font-semibold text-white mb-4">Loan Calculators</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/calculators/emi" className="hover:text-white transition-colors cursor-pointer">EMI Calculator</Link></li>
                <li><Link href="/calculators/loan-preclosure" className="hover:text-white transition-colors cursor-pointer">Loan Pre-closure</Link></li>
                <li><Link href="/calculators/prepayment" className="hover:text-white transition-colors cursor-pointer">Prepayment Calculator</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Investment Calculators</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/calculators/sip" className="hover:text-white transition-colors cursor-pointer">SIP Calculator</Link></li>
                <li><Link href="/calculators/swp" className="hover:text-white transition-colors cursor-pointer">SWP Calculator</Link></li>
                <li><Link href="/calculators/retirement" className="hover:text-white transition-colors cursor-pointer">Retirement Planner</Link></li>
                <li><Link href="/calculators/roi" className="hover:text-white transition-colors cursor-pointer">ROI Calculator</Link></li>
                <li><Link href="/calculators/stock-returns" className="hover:text-white transition-colors cursor-pointer">Stock Returns</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Property & Vehicle</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/calculators/rent-vs-buy" className="hover:text-white transition-colors cursor-pointer">Rent vs Buy</Link></li>
                <li><Link href="/calculators/tco" className="hover:text-white transition-colors cursor-pointer">Vehicle TCO</Link></li>
                <li><Link href="/calculators/vehicle-tco" className="hover:text-white transition-colors cursor-pointer">Vehicle TCO Comparison</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Other Tools</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/calculators/gst" className="hover:text-white transition-colors cursor-pointer">GST Calculator</Link></li>
                <li><Link href="/calculators" className="hover:text-white transition-colors cursor-pointer">All Calculators</Link></li>
                <li><Link href="/decisions/affordability" className="hover:text-white transition-colors cursor-pointer">Affordability Check</Link></li>
                <li><Link href="/dashboard" className="hover:text-white transition-colors cursor-pointer">Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Resources</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/learn" className="hover:text-white transition-colors cursor-pointer">Learn</Link></li>
                <li><Link href="/tools" className="hover:text-white transition-colors cursor-pointer">Tools & Resources</Link></li>
                <li><Link href="/about" className="hover:text-white transition-colors cursor-pointer">About Us</Link></li>
                <li><Link href="/privacy" className="hover:text-white transition-colors cursor-pointer">Privacy Policy</Link></li>
                <li><Link href="/partner" className="hover:text-white transition-colors cursor-pointer">Partner With Us</Link></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 dark:border-slate-700 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <p>© 2024 EMIdaddy. All rights reserved.</p>
            <Link href="https://readdy.ai/?origin=logo" target="_blank" className="hover:text-white transition-colors cursor-pointer">Made with Readdy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
