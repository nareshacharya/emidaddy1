'use client';

import Link from 'next/link';
import Image from 'next/image';
import ThemeToggle from './ThemeToggle';

interface CalculatorHeaderProps {
  title: string;
  description: string;
}

export default function CalculatorHeader({ title, description }: CalculatorHeaderProps) {
  return (
    <>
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
            <Link 
              href="/" 
              className="w-10 h-10 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            >
              <i className="ri-close-line text-2xl"></i>
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-white mb-2">
            {title}
          </h1>
          <p className="text-slate-600 dark:text-slate-400">{description}</p>
        </div>
      </div>
    </>
  );
}
