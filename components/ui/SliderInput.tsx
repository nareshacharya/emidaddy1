'use client';

interface SliderInputProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  unit?: string;
  presets?: number[];
  formatValue?: (value: number) => string;
  color?: string;
}

export default function SliderInput({
  label,
  value,
  min,
  max,
  step,
  onChange,
  unit = '',
  presets,
  formatValue,
  color = 'blue'
}: SliderInputProps) {
  const displayValue = formatValue ? formatValue(value) : value.toLocaleString('en-IN');
  
  const colorClasses = {
    blue: 'accent-blue-600 dark:accent-blue-500',
    green: 'accent-green-600 dark:accent-green-500',
    purple: 'accent-purple-600 dark:accent-purple-500',
    amber: 'accent-amber-600 dark:accent-amber-500',
    orange: 'accent-orange-600 dark:accent-orange-500',
    indigo: 'accent-indigo-600 dark:accent-indigo-500',
    red: 'accent-red-600 dark:accent-red-500'
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = parseFloat(e.target.value);
    if (!isNaN(newValue)) {
      onChange(newValue);
    }
  };

  const handleInputBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    let newValue = parseFloat(e.target.value);
    if (isNaN(newValue)) {
      onChange(value);
    } else {
      if (newValue < min) newValue = min;
      if (newValue > max) newValue = max;
      onChange(newValue);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
          {label}
        </label>
        <div className="flex items-center gap-2">
          <input
            type="number"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={handleInputChange}
            onBlur={handleInputBlur}
            className="w-28 px-3 py-1 text-right text-lg font-semibold text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-600 rounded-lg focus:border-blue-500 dark:focus:border-blue-400 focus:outline-none"
          />
          {unit && <span className="text-sm font-medium text-slate-600 dark:text-slate-400">{unit}</span>}
        </div>
      </div>
      {presets && (
        <div className="flex gap-2 mb-3 flex-wrap">
          {presets.map((preset) => (
            <button
              key={preset}
              onClick={() => onChange(preset)}
              className={`px-3 py-2 text-sm rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                value === preset
                  ? 'border-blue-500 dark:border-blue-400 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
                  : 'border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:border-blue-400 dark:hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20'
              }`}
            >
              {formatValue ? formatValue(preset) : preset.toLocaleString('en-IN')}
            </button>
          ))}
        </div>
      )}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className={`w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer ${colorClasses[color as keyof typeof colorClasses]}`}
      />
    </div>
  );
}
