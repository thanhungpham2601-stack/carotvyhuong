import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  reverse?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, reverse = false }) => {
  return (
    <div className={`flex flex-col ${reverse ? 'md:flex-row-reverse text-left md:text-right' : 'md:flex-row text-left'} gap-8 items-center mb-16 group`}>
      {/* Image Container */}
      <div className="w-full md:w-1/2 overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-500">
        <div 
          className="w-full aspect-[4/3] bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
          style={{ backgroundImage: `url("${product.image}")` }}
          aria-label={product.name}
        ></div>
      </div>

      {/* Content Container */}
      <div className={`w-full md:w-1/2 flex flex-col gap-4 ${reverse ? 'md:pr-8 md:items-end' : 'md:pl-8 md:items-start'}`}>
        <div className={`flex flex-col w-full ${reverse ? 'md:items-end' : ''}`}>
          <div className={`flex flex-row ${reverse ? 'md:flex-row-reverse' : ''} justify-between items-start w-full gap-4`}>
            <div>
              <h3 className="text-3xl font-bold text-text-main mb-2">{product.name}</h3>
              <div className={`flex items-center gap-1 text-yellow-500 mb-2 ${reverse ? 'md:justify-end' : ''}`}>
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={`material-symbols-outlined text-lg ${i < Math.floor(product.rating) ? 'fill-1' : (i < product.rating ? 'fill-1' : '')}`}>
                    {i < Math.floor(product.rating) ? 'star' : (i < product.rating ? 'star_half' : 'star')}
                  </span>
                ))}
                <span className="text-text-secondary text-sm ml-1">
                  ({product.reviewCount === 'New' ? 'New' : `${product.reviewCount} đánh giá`})
                </span>
              </div>
            </div>
            <span className="text-2xl font-black text-primary whitespace-nowrap">{product.price}</span>
          </div>
        </div>

        <p className="text-text-secondary text-lg leading-relaxed">
          {product.description}
        </p>

        <div className={`flex flex-wrap gap-2 mt-2 ${reverse ? 'md:justify-end' : ''}`}>
          {product.tags.map((tag, idx) => {
            let colorClass = "bg-orange-100 text-primary";
            if (tag.includes("Phô mai") || tag.includes("Vàng")) colorClass = "bg-yellow-100 text-yellow-700";
            if (tag.includes("Cay") || tag.includes("Đặc sản") || tag.includes("Bia")) colorClass = "bg-red-100 text-red-700";
            
            return (
              <span key={idx} className={`px-3 py-1 text-sm font-medium rounded-full ${colorClass}`}>
                {tag}
              </span>
            );
          })}
        </div>

        <button className="mt-4 flex w-fit cursor-pointer items-center justify-center rounded-full h-12 px-8 bg-text-main text-white hover:bg-primary transition-colors text-sm font-bold shadow-lg active:scale-95 duration-200">
          {product.price === '150.000đ' ? 'Mua Ngay' : (product.price === '30.000đ' ? 'Thêm Vào Giỏ' : 'Đặt Món Ngay')}
        </button>
      </div>
    </div>
  );
};