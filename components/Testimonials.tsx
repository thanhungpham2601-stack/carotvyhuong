import React from 'react';
import { Testimonial } from '../types';

const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Thảo Nguyên',
    content: '"Gà rán siêu ngon, vỏ giòn mà không bị ngấm dầu nhiều. Giao hàng nhanh, đồ ăn tới nơi vẫn còn nóng hổi."',
    rating: 5,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCMHQghy1xrL4flJX49zI5tTjMRxOqtqE4mi71uoL_uBMCpn7_PW1g-nA6DIpb5-DPMWsmx4rKOURv9Ns7iNSmUB8WP5L2rS26lodA9kDv8zq8ZefC4TRtLLQRQGybxB3e8tPpn1O7OzHAEXJxhjmvXSvH2EMhhppdgu92wuxOSrrQL4W0RbrRTuKSAqGlQQAtBdtwvd3j1tl4VAoNP4pFziRU8dhWtB_p87zVji-izTRz8ANd0DL7i7TMDJuTOCei2Fc0-nw9fQ7Mf'
  },
  {
    id: '2',
    name: 'Hoàng Tuấn',
    content: '"Heo một nắng đúng chuẩn mồi bén. Đóng gói cẩn thận, sạch sẽ. Sẽ ủng hộ shop dài dài."',
    rating: 5,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAW7j9rKpLbwHZ2ziCKw81pHe6D_aZGnqC1-ScRumhbZL7VYCSTuM56wiGQfEWguFjiPud6Pnvr3Bx7tFw6V_JuFj4GBaoefF-5255kYX99-2O5_HJbGeTPLaJnHUd5vCfY-eN7OiNOHBra8p6Maz8e3B8E_p6zBv8Mu-Mto0CUCtiNgOYiD6FVuq3tjbEBUycDQE03Msm7Qv1rJwaHlCBHl8PeGDK320XnkpFASjVRzf_LaHG1OkzOCK6mr-YgcomsWjM3UkyELTG-'
  },
  {
    id: '3',
    name: 'Minh Anh',
    content: '"Khoai tây lắc phô mai ngon xỉu, các bé nhà mình rất thích. Shop tư vấn nhiệt tình dễ thương lắm."',
    rating: 5,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBPaZAmsrfZCSxR3s01WZGm9_ga1jKguy5cGwWR7NhV-PKWSiyKySCA6_Pac2KPW9BkY0pmdCJRbQfJvDp4Xh4RUkaADhOw7BATLCabUdUE02WmyMhMfXOfWAkp4sV-HSKEGVAt8-_7piPjH3Z5KUpNlRTZY7l1J_K6GsQVs3z-J4JOrY9-sPkUa1h48yvcvSchXuIFEnHjlUJBkJ6DAola0dSZzQ9h75gETl62zMaoNUjdgf1XOAAm1SP-CYUJEsrgNLGO8lAwdFUT'
  }
];

export const Testimonials: React.FC = () => {
  return (
    <div className="bg-background-light py-20 px-4 border-t border-gray-100">
      <div className="max-w-[1200px] mx-auto">
        <h2 className="text-2xl font-bold text-center mb-10 text-text-main">Khách hàng nói gì về Carotvyhuong?</h2>
        
        <div className="flex overflow-x-auto gap-6 pb-6 hide-scrollbar snap-x md:justify-center">
          {TESTIMONIALS.map((review) => (
            <div 
              key={review.id}
              className="snap-center shrink-0 w-[300px] md:w-[350px] bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-3">
                <div 
                  className="w-10 h-10 rounded-full bg-gray-200 bg-cover bg-center" 
                  style={{ backgroundImage: `url("${review.avatar}")` }}
                ></div>
                <div>
                  <p className="font-bold text-sm text-text-main">{review.name}</p>
                  <div className="flex text-yellow-500 text-xs">
                    {[...Array(5)].map((_, i) => (
                       <span key={i} className="material-symbols-outlined text-sm fill-1">star</span>
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-text-secondary text-sm leading-relaxed">{review.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};