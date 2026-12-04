import React from 'react';
import { ArrowRight, Home } from 'lucide-react';
import { GoldenArches } from '../components/BrandMark';

interface NotFoundPageProps {
  missingPath?: string;
  onNavigate: (path: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({
  missingPath,
  onNavigate,
}) => {
  return (
    <section className="bg-[#FAF9F6] border-b border-[#E6E3DC] py-20 lg:py-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-[#27251F]">
          <GoldenArches className="w-9 h-8" />
        </div>

        <div className="space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-[#DA291C]">
            Error 404 · Page Not Found
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-black tracking-tight text-[#27251F] text-balance">
            We couldn&apos;t find that page.
          </h1>
          <p className="text-base text-[#5E5A52] max-w-xl mx-auto leading-relaxed">
            {missingPath
              ? `The address "${missingPath}" does not match an active page or menu item on McDonald's France.`
              : "The page or menu item you're looking for may have moved or is no longer available."}
          </p>
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-2 bg-[#27251F] hover:bg-black text-white px-6 py-3.5 rounded-md text-sm font-bold whitespace-nowrap transition-colors cursor-pointer"
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>Back to Homepage</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/menu')}
            className="inline-flex items-center gap-2 bg-[#DA291C] hover:bg-[#B51E13] text-white px-6 py-3.5 rounded-md text-sm font-bold whitespace-nowrap transition-colors cursor-pointer"
          >
            <span>Explore Our Menu</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};
