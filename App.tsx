import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { ContactSection } from './components/ContactSection';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { Product } from './types';

const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Gà Rán Giòn Rụm',
    price: '50.000đ',
    description: 'Da giòn tan rôm rốp, thịt bên trong mềm ngọt tự nhiên. Được tẩm ướp bằng công thức gia vị độc quyền, chiên trong dầu thực vật mới mỗi ngày đảm bảo sức khỏe.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCR0rupkCPH7xpU2-4CfJpBrGHLb87Xd36h5IMtY2qu4MvnLwoE0vbMgAzzQhZhaT51xEHnrinzQLy988f4n17VbEgyr_2YEZKNVLOIg6WFEK4_E9nWDGq5VmALZDEuyWEW_SHTrVfHTs61cT7zziLz3K0ZRNx4d4gkXbylw-eObo1jn5GicRHkjZWATNm7UPC3Y-nUfBFlksr0Vbmv13_BKkMkGhdn80_Ck72CnV2JiwCCaGeIbCZEW-OjIkRfCcDIbXVkKZjylcRD',
    rating: 5,
    reviewCount: 128,
    tags: ['Giòn tan', 'Nóng hổi', 'Kèm sốt đặc biệt']
  },
  {
    id: '2',
    name: 'Khoai Tây Lắc Phô Mai',
    price: '30.000đ',
    description: 'Từng thớ khoai tây vàng ươm, được cắt dày vừa phải giữ độ bùi. Lắc đều với bột phô mai ngoại nhập thơm lừng, béo ngậy mà không hề ngấy.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDpXjg4hdtVGkDieGDev2KQnbnRSmcKKAlbPSWgkg_qpRhOUcP7EtYX9KYocQ76-mIwH_2Y_KfLAnPXC0qNiRnPT1IqKwXP5-g9J3ni1CSqNhJ4mNr8eDuxUA6FQDlV0Z9PHB7X-_CtA5r94Pqe00Cmo5a91yiFvEgvQ38SWg_z0RvQRbGVg6_niSDs__kmfVT9Tsq8QOHZ3i-fQRAN3_osDdMDJdOinaf7udEIFzLNaETpHNq_dFpM5dWVDd9OTjshbLgxs26HnycR',
    rating: 4.5,
    reviewCount: 85,
    tags: ['Phô mai nhập khẩu', 'Vàng ươm']
  },
  {
    id: '3',
    name: 'Heo Một Nắng Đặc Biệt',
    price: '150.000đ',
    description: 'Đặc sản mang đậm hương vị nắng gió. Thịt heo tươi ngon được tẩm ướp sả ớt đậm đà, phơi qua một nắng dẻo thơm. Nướng lên làm mồi nhậu là hết ý!',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAWsWjPgrLQki9IlbhHN-DdekVw-P4u-8Vk0UXhdnzSyGHz0j277r_WhBjkiRmk2cm2-6igJoLWwgrPLyu5yxuX2qd0N3-G0794CIMT4gIFNmvKT3Dadt4-psNd6s9UG4MPnJTpYa9yE1eg5z1P3PZxX6vG7vS0xUqXlHTxJPV09nbDt_DmVnwDTsudZRlWcJSr5iMfBtwQko7YTFKi0lpXJi6nop-5T-40bjtpWrcHMGfP6iEPoBu3FZbwIINKR1JHCuM_QaIgvAvO',
    rating: 5,
    reviewCount: 'New',
    tags: ['Cay nồng', 'Đặc sản', 'Bia mồi']
  }
];

const App: React.FC = () => {
  return (
    <div className="w-full overflow-x-hidden min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        <Hero />

        {/* Headline Section */}
        <div id="products" className="flex justify-center pt-16 pb-8 px-4">
          <div className="text-center max-w-2xl">
            <span className="text-primary font-bold tracking-widest uppercase text-sm animate-fade-in">Thực đơn của chúng tôi</span>
            <h2 className="text-text-main text-4xl font-bold mt-2 animate-fade-in">Món Ngon Đặc Biệt</h2>
            <div className="h-1 w-20 bg-primary mx-auto mt-4 rounded-full"></div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="px-4 md:px-10 pb-20 max-w-[1200px] mx-auto">
          {PRODUCTS.map((product, index) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              reverse={index % 2 !== 0} // Reverse layout for every second item
            />
          ))}
        </div>

        <ContactSection />
        <Testimonials />
      </main>

      <Footer />

      {/* Floating Action Button for Mobile Call */}
      <a 
        href="tel:0909123456"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform md:hidden animate-bounce-slow"
        aria-label="Call Now"
      >
        <span className="material-symbols-outlined text-2xl">call</span>
      </a>
    </div>
  );
};

export default App;