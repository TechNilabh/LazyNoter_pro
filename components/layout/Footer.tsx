import React from 'react';
import Link from 'next/link';
import { Cloud, Share2, Terminal, ArrowRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#F9F9F7] border-t-[2.5px] border-[#111111] py-16 px-6 md:px-16 mt-32">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Brand Information */}
        <div className="flex flex-col gap-4">
          <Link href="/" className="flex items-center gap-2.5 select-none">
            <div className="w-10 h-10 bg-[#6366F1] border-[2.5px] border-[#111111] shadow-[3px_3px_0_0_#111111] flex items-center justify-center text-white">
              <Cloud className="w-5 h-5 fill-white" />
            </div>
            <span className="font-headline text-2xl font-extrabold tracking-tighter text-[#111111]">
              LazyNoter
            </span>
          </Link>
          <p className="text-[#494454] text-sm max-w-xs">
            Effortlessly Sophisticated AI. Capturing the world while you dream.
          </p>
          <div className="flex gap-4 mt-2">
            <a
              href="#"
              className="w-10 h-10 border-[2.5px] border-[#111111] bg-white flex items-center justify-center text-[#111111] hover:bg-[#eaedff] transition-colors"
            >
              <Share2 className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 border-[2.5px] border-[#111111] bg-white flex items-center justify-center text-[#111111] hover:bg-[#eaedff] transition-colors"
            >
              <Terminal className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Product Links */}
        <div>
          <h4 className="font-headline text-xs tracking-wider uppercase text-[#111111] mb-6">
            Product
          </h4>
          <ul className="flex flex-col gap-3 font-body font-bold text-sm">
            <li>
              <Link href="/how-to" className="text-[#494454] hover:text-[#6366F1] transition-colors">
                How-to
              </Link>
            </li>
            <li>
              <a href="#" className="text-[#494454] hover:text-[#6366F1] transition-colors">
                Pricing
              </a>
            </li>
            <li>
              <Link href="/profile" className="text-[#494454] hover:text-[#6366F1] transition-colors">
                Extension
              </Link>
            </li>
          </ul>
        </div>

        {/* Company Links */}
        <div>
          <h4 className="font-headline text-xs tracking-wider uppercase text-[#111111] mb-6">
            Company
          </h4>
          <ul className="flex flex-col gap-3 font-body font-bold text-sm">
            <li>
              <Link href="/about" className="text-[#494454] hover:text-[#6366F1] transition-colors">
                About
              </Link>
            </li>
            <li>
              <a href="#" className="text-[#494454] hover:text-[#6366F1] transition-colors">
                Privacy
              </a>
            </li>
            <li>
              <a href="#" className="text-[#494454] hover:text-[#6366F1] transition-colors">
                Terms
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter Sign-up */}
        <div className="flex flex-col gap-4">
          <h4 className="font-headline text-xs tracking-wider uppercase text-[#111111] mb-2">
            Newsletter
          </h4>
          <div className="flex w-full">
            <input
              type="email"
              placeholder="Email"
              className="w-full px-4 py-2 border-[2.5px] border-[#111111] bg-white font-body text-sm outline-none focus:shadow-[2px_2px_0_0_#6366F1]"
            />
            <button className="bg-[#6366F1] text-white p-2 border-[2.5px] border-[#111111] border-l-0 hover:bg-[#8455ef] transition-colors flex items-center justify-center cursor-pointer">
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto border-t-[1.5px] border-[#111111]/10 pt-8 mt-12 flex flex-col md:flex-row justify-between items-center text-xs text-[#494454]/60 gap-4">
        <span>© 2026 LazyNoter. Effortlessly Sophisticated AI.</span>
        <div className="flex gap-4">
          <span>Designed for focus</span>
          <span>v4.0.2</span>
        </div>
      </div>
    </footer>
  );
};
