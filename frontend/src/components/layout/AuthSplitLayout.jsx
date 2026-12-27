import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ArrowLeft, Shield, Truck, Zap } from 'lucide-react';

const HIGHLIGHTS = [
  {
    icon: Zap,
    title: 'Genuine Tech & Gadgets',
    desc: 'Authentic smartphones, laptops, smartwatches, and gaming hardware.',
  },
  {
    icon: Truck,
    title: 'Fast Local Delivery',
    desc: 'Same-day and next-day delivery with live order status tracking.',
  },
  {
    icon: Shield,
    title: 'EVC Plus & Secure Checkout',
    desc: 'Pay seamlessly with mobile money or installment plans.',
  },
];

const AuthSplitLayout = ({ title, subtitle, children }) => {
  const { storeName } = useSelector((s) => s.settings);
  const brand = storeName || 'Kobac Electronics';

  return (
    <div className="min-h-screen lg:h-screen lg:overflow-hidden grid lg:grid-cols-2 bg-surface text-fg">
      {/* Left Brand Showcase (Desktop 50%, fits 100vh without scrolling) */}
      <aside className="hidden lg:flex flex-col justify-between bg-[#0B1220] text-white border-r border-line p-10 xl:p-14">
        <div>
          <Link to="/" className="inline-flex items-center gap-3 w-fit">
            <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center overflow-hidden">
              <img src="/favicon.svg" alt={brand} className="w-7 h-7 object-contain" />
            </div>
            <div>
              <p className="font-bold text-lg leading-tight text-white">{brand}</p>
              <p className="text-[11px] uppercase tracking-widest text-blue-300 font-semibold">
                Premium Tech Store
              </p>
            </div>
          </Link>

          <div className="mt-10 max-w-md">
            <h1 className="text-3xl xl:text-4xl font-bold leading-tight text-white mb-3">
              Next-generation tech, delivered fast.
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed mb-7">
              Sign in or create an account to track orders, save favorites, and check out in seconds.
            </p>

            <div className="space-y-3">
              {HIGHLIGHTS.map(({ icon: Icon, title: itemTitle, desc }) => (
                <div
                  key={itemTitle}
                  className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white/5 border border-white/10"
                >
                  <div className="w-9 h-9 rounded-lg bg-primary/20 border border-primary/30 text-blue-300 flex items-center justify-center shrink-0">
                    <Icon size={17} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{itemTitle}</p>
                    <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-400 border-t border-white/10 pt-5">
          <span>© {new Date().getFullYear()} {brand}</span>
          <span>
            Built by{' '}
            <a
              href="https://github.com/Abdalle13"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 font-semibold hover:underline"
            >
              Abdalle Hussein
            </a>
          </span>
        </div>
      </aside>

      {/* Right Form Canvas (Clean full-height surface) */}
      <main className="flex flex-col min-h-screen lg:min-h-0 lg:h-screen lg:overflow-y-auto bg-surface">
        <div className="flex items-center justify-between px-6 sm:px-10 py-5">
          <Link to="/" className="flex items-center gap-2.5 lg:hidden">
            <div className="w-8 h-8 rounded-lg bg-surface-2 border border-line flex items-center justify-center overflow-hidden">
              <img src="/favicon.svg" alt={brand} className="w-5 h-5 object-contain" />
            </div>
            <span className="font-bold text-fg text-sm">{brand}</span>
          </Link>

          <Link
            to="/"
            className="ml-auto inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-line bg-canvas text-xs font-semibold text-muted hover:text-fg transition-colors"
          >
            <ArrowLeft size={14} />
            Back to Store
          </Link>
        </div>

        <div className="flex-1 flex items-center justify-center px-6 sm:px-10 pb-8">
          <div className="w-full max-w-md">
            <div className="mb-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-fg tracking-tight mb-1.5">
                {title}
              </h2>
              <p className="text-sm text-muted">{subtitle}</p>
            </div>
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default AuthSplitLayout;
