import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-background-dark text-white py-12 px-6 md:px-10">
      <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between gap-10">
        <div className="flex flex-col gap-4 max-w-sm">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">restaurant_menu</span>
            <h3 className="text-xl font-bold">Carotvyhuong</h3>
          </div>
          <p className="text-gray-400 text-sm">
            Chuyên cung cấp các món ăn vặt ngon, sạch, rẻ. Cam kết chất lượng vệ sinh an toàn thực phẩm hàng đầu.
          </p>
          <div className="flex gap-4 mt-2">
            <a className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors" href="#">
              <span className="font-bold text-xs">f</span>
            </a>
            <a className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary transition-colors" href="#">
              <span className="font-bold text-xs">Z</span>
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-lg">Liên Hệ</h4>
          <div className="flex flex-col gap-2 text-sm text-gray-400">
            <p className="flex items-center gap-2"><span className="material-symbols-outlined text-sm">location_on</span> Quận Gò Vấp, TP. Hồ Chí Minh</p>
            <p className="flex items-center gap-2"><span className="material-symbols-outlined text-sm">call</span> 0909 123 456</p>
            <p className="flex items-center gap-2"><span className="material-symbols-outlined text-sm">mail</span> contact@carotvyhuong.vn</p>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="font-bold text-lg">Thời Gian Mở Cửa</h4>
          <div className="flex flex-col gap-2 text-sm text-gray-400">
            <p>Thứ 2 - Thứ 6: 8:00 - 22:00</p>
            <p>Thứ 7 - Chủ Nhật: 9:00 - 23:00</p>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-800 mt-10 pt-6 text-center text-xs text-gray-600">
        © 2023 Carotvyhuong. All rights reserved.
      </div>
    </footer>
  );
};