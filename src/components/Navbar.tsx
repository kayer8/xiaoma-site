import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  currentPage: 'home' | 'faq';
  onNavigateSection: (sectionId: string) => void;
  onOpenFaqPage: () => void;
  onOpenConsult: () => void;
}

const NAV_LINKS = [
  { id: 'card-showcase', label: '电子名片' },
  { id: 'workflow', label: '名片制作' },
  { id: 'team-management', label: '企业名片' },
  { id: 'analytics', label: '数据追踪' },
  { id: 'pricing', label: '价格方案' },
  { id: 'about', label: '关于我们' },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigateSection,
  onOpenFaqPage,
  onOpenConsult,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigateSection(id);
  };

  const handleFaqClick = () => {
    setMobileOpen(false);
    onOpenFaqPage();
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b border-slate-200/80">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigateSection('hero')}
          className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1447E6] rounded-md"
        >
          <img
            src="/logo.png"
            alt=""
            aria-hidden="true"
            className="w-8 h-8 shrink-0 object-contain"
          />
          <span className="text-lg font-bold tracking-tight text-slate-900">小马名片通</span>
        </button>

        {/* Zone 2: Concise Navigation Links */}
        <nav className="hidden md:flex items-center gap-5 lg:gap-6 text-sm font-medium text-slate-600" aria-label="主导航">
          {NAV_LINKS.map((item) => (
            <a
              key={item.id}
              href={`/#${item.id}`}
              onClick={(event) => {
                event.preventDefault();
                handleLinkClick(item.id);
              }}
              className="relative py-1 text-slate-600 hover:text-[#1447E6] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#1447E6] after:transition-all hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1447E6] rounded-sm"
            >
              {item.label}
            </a>
          ))}
          <a
            href="/news"
            className="relative py-1 text-slate-600 hover:text-[#1447E6] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#1447E6] after:transition-all hover:after:w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1447E6] rounded-sm"
          >
            新闻动态
          </a>
          <a
            href="/faq"
            onClick={(event) => {
              event.preventDefault();
              handleFaqClick();
            }}
            className={`relative py-1 transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-[#1447E6] after:transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1447E6] rounded-sm ${
              currentPage === 'faq'
                ? 'text-[#1447E6] after:w-full'
                : 'text-slate-600 hover:text-[#1447E6] after:w-0 hover:after:w-full'
            }`}
          >
            常见问题
          </a>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenConsult}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#1447E6] hover:bg-[#1039B8] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1447E6]"
          >
            微信咨询
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1447E6]"
            aria-label={mobileOpen ? '关闭菜单' : '打开菜单'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-1">
          {NAV_LINKS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleLinkClick(item.id)}
              className="w-full text-left px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#1447E6] rounded-lg transition-colors"
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={handleFaqClick}
            className={`w-full text-left px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
              currentPage === 'faq'
                ? 'bg-[#EFF4FF] text-[#1447E6]'
                : 'text-slate-700 hover:bg-slate-50 hover:text-[#1447E6]'
            }`}
          >
            常见问题
          </button>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenConsult();
              }}
              className="w-full py-2.5 px-4 text-sm font-medium text-white bg-[#1447E6] hover:bg-[#1039B8] rounded-lg transition-colors"
            >
              微信咨询
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
