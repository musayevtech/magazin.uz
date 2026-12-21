import React from 'react';
import { Search, Package, Loader2 } from 'lucide-react';

export default function HomePage({
    products,
    loadingProducts,
    categories,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    onSelectProduct,
    formatPrice,
}) {
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Mahsulotlar katalogi</h1>
                    <p className="text-sm text-slate-500">
                        Supabase bazasidan yuklangan barcha mahsulotlar
                    </p>
                </div>

                <div className="relative w-full sm:w-72">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Mahsulot qidirish..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                    />
                </div>
            </div>

            {categories.length > 1 && (
                <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setSelectedCategory(cat)}
                            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition cursor-pointer ${selectedCategory === cat
                                    ? 'bg-slate-900 text-white border-slate-900'
                                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            )}

            {loadingProducts ? (
                <div className="flex flex-col items-center justify-center py-20 text-slate-500">
                    <Loader2 className="w-8 h-8 animate-spin mb-2" />
                    <p className="text-sm">Mahsulotlar yuklanmoqda...</p>
                </div>
            ) : products.length === 0 ? (
                <div className="text-center py-20 bg-white border border-slate-200 rounded-xl">
                    <Package className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                    <h3 className="font-semibold text-slate-800">Mahsulotlar topilmadi</h3>
                    <p className="text-sm text-slate-500 mt-1">
                        Hozircha bu yerda mahsulotlar mavjud emas.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.map((product) => (
                        <div
                            key={product.id}
                            onClick={() => onSelectProduct(product)}
                            className="group bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition cursor-pointer flex flex-col"
                        >
                            <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                                />
                            </div>
                            <div className="p-4 flex flex-col flex-1">
                                <span className="text-xs font-medium text-slate-500 mb-1">
                                    {product.category || 'Texnologiya'}
                                </span>
                                <h2 className="font-semibold text-base text-slate-900 line-clamp-1">
                                    {product.name}
                                </h2>
                                <p className="text-lg font-bold text-slate-900 mt-auto pt-3">
                                    {formatPrice(product.price)}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}