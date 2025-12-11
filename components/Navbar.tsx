import React, { useState, useEffect } from 'react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`sticky top-0 z-50 flex items-center justify-between px-6 md:px-10 py-4 transition-all duration-300 border-b ${
        isScrolled 
          ? 'bg-background-light/95 backdrop-blur-md border-gray-200 shadow-sm' 
          : 'bg-background-light/95 backdrop-blur-md border-transparent'
      }`}
    >
      <div className="flex items-center gap-3 cursor-pointer group">
        <div className="size-8 text-primary group-hover:scale-110 transition-transform">
          <span className="material-symbols-outlined text-[32px]">restaurant_menu</span>
        </div>
        <h2 className="text-xl font-black leading-tight tracking-tight text-text-main group-hover:text-primary transition-colors">
          Carotvyhuong
        </h2>
      </div>

      <nav className="hidden md:flex flex-1 justify-center gap-10">
        <a href="#products" className="text-text-main text-sm font-semibold hover:text-primary transition-colors relative after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-[-4px] after:left-0 after:bg-primary after:origin-bottom-right after:transition-transform hover:after:scale-x-100 hover:after:origin-bottom-left">
          Sản phẩm
        </a>
        <a href="#about" className="text-text-main text-sm font-semibold hover:text-primary transition-colors relative after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-[-4px] after:left-0 after:bg-primary after:origin-bottom-right after:transition-transform hover:after:scale-x-100 hover:after:origin-bottom-left">
          Về chúng tôi
        </a>
        <a href="#contact" className="text-text-main text-sm font-semibold hover:text-primary transition-colors relative after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-[-4px] after:left-0 after:bg-primary after:origin-bottom-right after:transition-transform hover:after:scale-x-100 hover:after:origin-bottom-left">
          Liên hệ
        </a>
      </nav>

      <div className="flex items-center gap-4">
        <button className="flex items-center justify-center overflow-hidden rounded-full h-10 px-6 bg-primary hover:bg-primary-hover transition-all text-white shadow-lg shadow-orange-200 text-sm font-bold active:scale-95">
          <span className="truncate">Đặt Hàng Ngay</span>
        </button>
      </div>
    </header>
  );
};