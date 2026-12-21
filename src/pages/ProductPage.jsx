import React from 'react';
import { ArrowLeft, ShoppingCart } from 'lucide-react';

export default function ProductPage({
    product,
    onBack,
    onAddToCart,
    formatPrice,
}) {
    return (
        <div className="max-w-4xl mx-auto">
            <button
                onClick={onBack}
                className="flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 mb-6 cursor-pointer"
            >
                <ArrowLeft className="w-4 h-4" />
                Ortga qaytish
            </button>

            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
                <div className="aspect-square md:aspect-auto bg-slate-100">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="p-6 sm:p-8 flex flex-col">
                    <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                        {product.category || 'Texnologiya'}
                    </span>
                    <h1 className="text-2xl sm:text-3xl font-bold mt-2">
                        {product.name}
                    </h1>
                    <p className="text-2xl font-bold text-slate-900 mt-4">
                        {formatPrice(product.price)}
                    </p>

                    <div className="border-t border-slate-100 my-6 pt-6 flex-1">
                        <h3 className="text-sm font-semibold text-slate-900 mb-2">
                            Mahsulot tavsifi
                        </h3>
                        <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                            {product.description || 'Tavsif kiritilmagan.'}
                        </p>
                    </div>

                    <button
                        onClick={() => onAddToCart(product)}
                        className="w-full py-3 px-4 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-medium flex items-center justify-center gap-2 transition cursor-pointer"
                    >
                        <ShoppingCart className="w-4 h-4" />
                        Savatchaga qo‘shish
                    </button>
                </div>
            </div>
        </div>
    );
}