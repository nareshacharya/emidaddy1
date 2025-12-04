'use client';

interface ResultItem {
  label: string;
  value: string;
  highlight?: boolean;
}

interface ResultCardProps {
  title: string;
  icon: string;
  items: ResultItem[];
  color?: string;
}

export default function ResultCard({ title, icon, items, color = 'blue' }: ResultCardProps) {
  const colorClasses = {
    blue: 'bg-blue-600 dark:bg-blue-700',
    green: 'bg-green-600 dark:bg-green-700',
    purple: 'bg-purple-600 dark:bg-purple-700',
    amber: 'bg-amber-600 dark:bg-amber-700',
    orange: 'bg-orange-600 dark:bg-orange-700'
  };

  return (
    <div className={`${colorClasses[color as keyof typeof colorClasses]} rounded-2xl shadow-lg p-6 text-white`}>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 flex items-center justify-center bg-white/20 rounded-full">
          <i className={`${icon} text-2xl`}></i>
        </div>
        <h3 className="text-xl font-semibold">{title}</h3>
      </div>
      
      <div className="space-y-3">
        {items.map((item, index) => (
          <div
            key={index}
            className={`flex justify-between ${
              item.highlight ? 'pt-3 border-t border-white/20' : ''
            }`}
          >
            <span className={item.highlight ? 'text-white' : 'text-white/80'}>
              {item.label}
            </span>
            <span className={`font-semibold ${item.highlight ? 'text-2xl' : ''}`}>
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
