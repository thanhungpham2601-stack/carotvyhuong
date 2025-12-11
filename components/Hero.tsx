import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="relative w-full h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center animate-fade-in" 
          style={{ 
            backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCmwMvQpd9pgwZpxTiR15G9tngMVRxMR0RsYwYvF1CrtnZuhT07AAbycJv3mN-qpue_0aZk6f_4bbwgfraN1bIuqd98fBmc53TNQ23YULcqfAqkE0zJLi-YTQHOd7N7Q_oXepL8QeEu1_YR5MFrXTKxjMRzAAHbLM62Z9zFQvwaf4tAbV18WgjqghtExJLiTqoy6TOJsoHVP4kP_nKLHH0W6llp4J5_IpnqMG9WGjZDJRez4tr1sZ6BopA1kOwkXPNsampgw_VZBNm_")'
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-[1200px] w-full px-6 md:px-10 flex flex-col justify-center items-start gap-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm border border-white/10 text-white text-xs font-bold uppercase tracking-wider animate-slide-up" style={{animationDelay: '0.1s'}}>
          <span className="material-symbols-outlined text-sm">verified</span> 
          Đảm bảo vệ sinh an toàn thực phẩm
        </div>
        
        <h1 className="text-white text-5xl md:text-7xl font-black leading-[1.1] tracking-tight max-w-2xl drop-shadow-sm animate-slide-up" style={{animationDelay: '0.2s'}}>
          Hương vị nhà làm,<br/>
          <span className="text-primary">giòn tan</span> khó cưỡng
        </h1>
        
        <p className="text-white/90 text-lg md:text-xl font-medium max-w-xl leading-relaxed drop-shadow-sm animate-slide-up" style={{animationDelay: '0.3s'}}>
          Carotvyhuong mang đến những món ăn vặt đậm đà, nóng hổi. Thử ngay Gà Rán, Khoai Tây và Heo Một Nắng trứ danh!
        </p>
        
        <div className="flex flex-wrap gap-4 mt-4 animate-slide-up" style={{animationDelay: '0.4s'}}>
          <a href="#products" className="flex h-12 px-8 cursor-pointer items-center justify-center rounded-full bg-primary hover:bg-primary-hover text-white text-base font-bold shadow-xl transition-all hover:scale-105 active:scale-95">
            Xem Thực Đơn
          </a>
          <a href="#contact" className="flex h-12 px-8 cursor-pointer items-center justify-center rounded-full bg-white text-text-main hover:bg-gray-100 text-base font-bold shadow-xl transition-all hover:scale-105 active:scale-95">
            Liên Hệ Ngay
          </a>
        </div>
      </div>
    </section>
  );
};