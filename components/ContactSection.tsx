import React from 'react';
import { ContactChannel } from '../types';

const CONTACT_CHANNELS: ContactChannel[] = [
  {
    id: 'zalo',
    name: 'Chat Zalo',
    description: 'Nhắn tin đặt hàng & nhận ưu đãi riêng',
    qrImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBk14ofXYwhcTqt1Vs55C2XrkYdjVBGK3ga_nHE-dn3-yJrfJLjBbDNE4pd6ozdvwcKgwJF_IsdLvblm6I6Ps8pB5F2sS4JhJ30vCSsSW9EDlLpDXICJTXycoBzLvIOQ9u87s5rIoOgpa43rcT0zcSK5jIQ_HhGmIa6SPh8yv2P5yYES5pKgQ9NTl7mLaoTAW5BeJTZqD7LDR1oWGf0vCwrDOJ7gcey1wejYW3woYrw-sANvtW4_NztyXxwPrs6hVnjH9yzlfjIRRwA',
    colorClass: 'blue',
    icon: 'Z',
    actionText: 'Mở Zalo App'
  },
  {
    id: 'facebook',
    name: 'Chat Facebook',
    description: 'Theo dõi menu mới & livestream',
    qrImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC6DG7MGlq7iHETBV4kyw-iHyWtkOL4qGA-HyVeG9gitBC57521Yz-QsQazwpKpdl3Z_71X8ToeCjpFFVCgv8SRSc-u1TXWBoNvJcxkOKIra8CvbYGvR-iuR_WkbrLTmStcogbfFBNscqin_XbfGiGAkgKX-M0SAJ4K_2bzgM4yXktdJ5C1IQqG4Rdu-msWceFiHzvsChiRDD96qWvD6QnRC0WVgOKAEahrjVL2lCMLUNjpBX3lwWrbEkHTmI974-sVaKkk2BUTK_1L',
    colorClass: 'indigo',
    icon: 'f',
    actionText: 'Ghé thăm Fanpage'
  }
];

export const ContactSection: React.FC = () => {
  return (
    <div id="contact" className="bg-white py-20 px-4 md:px-10">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary font-bold tracking-widest uppercase text-sm">Kết nối với chúng tôi</span>
          <h2 className="text-text-main text-4xl font-bold mt-2">Đặt Hàng Nhanh Chóng</h2>
          <p className="text-text-secondary mt-4 max-w-xl mx-auto">
            Quét mã QR bên dưới để chat trực tiếp với Shop qua Zalo hoặc Facebook. Chúng tôi luôn sẵn sàng phục vụ bạn!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {CONTACT_CHANNELS.map((channel) => {
            const isBlue = channel.colorClass === 'blue';
            const bgClass = isBlue ? 'bg-blue-50 border-blue-100' : 'bg-indigo-50 border-indigo-100';
            const iconBg = isBlue ? 'bg-blue-600 shadow-blue-300' : 'bg-indigo-600 shadow-indigo-300';
            const titleColor = isBlue ? 'text-blue-900' : 'text-indigo-900';
            const descColor = isBlue ? 'text-blue-700' : 'text-indigo-700';
            const linkColor = isBlue ? 'text-blue-600' : 'text-indigo-600';

            return (
              <div 
                key={channel.id}
                className={`${bgClass} rounded-3xl p-8 border flex flex-col items-center text-center shadow-lg transform hover:-translate-y-2 transition-transform duration-300`}
              >
                <div className={`${iconBg} text-white w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg`}>
                  <span className="font-bold text-2xl">{channel.icon}</span>
                </div>
                <h3 className={`text-2xl font-bold ${titleColor} mb-2`}>{channel.name}</h3>
                <p className={`${descColor} mb-6 text-sm`}>{channel.description}</p>
                <div className="bg-white p-4 rounded-xl shadow-inner mb-6">
                  <img 
                    src={channel.qrImage} 
                    alt={`${channel.name} QR Code`} 
                    className="w-40 h-40 object-contain"
                  />
                </div>
                <button className={`${linkColor} font-bold text-sm hover:underline flex items-center gap-1 group`}>
                  {channel.actionText} 
                  <span className="material-symbols-outlined text-sm group-hover:translate-x-0.5 transition-transform">open_in_new</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};