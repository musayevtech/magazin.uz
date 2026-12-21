import React from 'react';
import { ShoppingCart, Plus, Minus, Trash2 } from 'lucide-react';

export default function CartPage({
    cart,
    cartTotal,
    onUpdateQuantity,
    onRemove,
    onCheckout,
    onGoHome,
    formatPrice,
}) {
    return (
        <div className="max-w-3xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">Savatcha</h1>

            {cart.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
                    <ShoppingCart className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                    <h3 className="font-semibold text-slate-900">Savatchangiz bo‘sh</h3>
                    <p className="text-sm text-slate-500 mt-1 mb-5">
                        Xarid qilish uchun mahsulotlarni savatchaga qo‘shing.
                    </p>
                    <button
                        onClick={onGoHome}
                        className="px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 cursor-pointer"
                    >
                        Mahsulotlarni ko‘rish
                    </button>
                </div>
            ) : (
                <div className="space-y-4">
                    <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
                        {cart.map((item) => (
                            <div key={item.id} className="p-4 flex items-center gap-4">
                                <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-16 h-16 rounded-lg object-cover bg-slate-100 shrink-0"
                                />
                                <div className="flex-1 min-w-0">
                                    <h3 className="font-semibold text-sm sm:text-base truncate">
                                        {item.name}
                                    </h3>
                                    <p className="text-sm text-slate-500">
                                        {formatPrice(item.price)}
                                    </p>
                                </div>

                                <div className="flex items-center gap-2 border border-slate-200 rounded-lg p-1">
                                    <button
                                        onClick={() => onUpdateQuantity(item.id, -1)}
                                        className="p-1 hover:bg-slate-100 rounded cursor-pointer"
                                    >
                                        <Minus className="w-3.5 h-3.5" />
                                    </button>
                                    <span className="w-6 text-center text-sm font-medium">
                                        {item.quantity}
                                    </span>
                                    <button
                                        onClick={() => onUpdateQuantity(item.id, 1)}
                                        className="p-1 hover:bg-slate-100 rounded cursor-pointer"
                                    >
                                        <Plus className="w-3.5 h-3.5" />
                                    </button>
                                </div>

                                <button
                                    onClick={() => onRemove(item.id)}
                                    className="p-2 text-slate-400 hover:text-red-600 transition cursor-pointer"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div>
                            <p className="text-sm text-slate-500">Umumiy narx:</p>
                            <p className="text-2xl font-bold text-slate-900">
                                {formatPrice(cartTotal)}
                            </p>
                        </div>
                        <button
                            onClick={onCheckout}
                            className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-lg font-medium transition cursor-pointer"
                        >
                            Sotib olish
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}