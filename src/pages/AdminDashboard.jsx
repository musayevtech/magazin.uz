import React from 'react';
import { Plus, Pencil, Trash2, Loader2, X } from 'lucide-react';

export default function AdminDashboard({
    user,
    products,
    editingId,
    newProduct,
    setNewProduct,
    savingProduct,
    adminMessage,
    onSaveProduct,
    onEditClick,
    onCancelEdit,
    onDeleteProduct,
    formatPrice,
}) {
    return (
        <div className="space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                    <h1 className="text-2xl font-bold">Admin Dashboard</h1>
                    <p className="text-sm text-slate-500">
                        Moderator:{' '}
                        <span className="font-medium text-slate-700">{user.email}</span>
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="bg-white border border-slate-200 rounded-xl p-6 h-fit">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="font-semibold text-lg">
                            {editingId ? 'Mahsulotni tahrirlash' : 'Yangi mahsulot qo‘shish'}
                        </h2>
                        {editingId && (
                            <button
                                onClick={onCancelEdit}
                                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                                title="Bekor qilish"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        )}
                    </div>

                    {adminMessage && (
                        <div className="mb-4 p-3 rounded-lg bg-slate-100 text-slate-800 text-xs font-medium">
                            {adminMessage}
                        </div>
                    )}

                    <form onSubmit={onSaveProduct} className="space-y-4">
                        <div>
                            <label className="block text-xs font-medium text-slate-700 mb-1">
                                Mahsulot nomi
                            </label>
                            <input
                                type="text"
                                required
                                value={newProduct.name}
                                onChange={(e) =>
                                    setNewProduct({ ...newProduct, name: e.target.value })
                                }
                                placeholder="Masalan: iPhone 16 Pro"
                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-700 mb-1">
                                Narxi (so'mda)
                            </label>
                            <input
                                type="number"
                                required
                                value={newProduct.price}
                                onChange={(e) =>
                                    setNewProduct({ ...newProduct, price: e.target.value })
                                }
                                placeholder="14500000"
                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-700 mb-1">
                                Rasm URL manzili
                            </label>
                            <input
                                type="url"
                                required
                                value={newProduct.image}
                                onChange={(e) =>
                                    setNewProduct({ ...newProduct, image: e.target.value })
                                }
                                placeholder="https://images.unsplash.com/..."
                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-700 mb-1">
                                Kategoriya
                            </label>
                            <input
                                type="text"
                                value={newProduct.category}
                                onChange={(e) =>
                                    setNewProduct({ ...newProduct, category: e.target.value })
                                }
                                placeholder="Texnologiya"
                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-medium text-slate-700 mb-1">
                                Mahsulot tavsifi
                            </label>
                            <textarea
                                rows={3}
                                value={newProduct.description}
                                onChange={(e) =>
                                    setNewProduct({
                                        ...newProduct,
                                        description: e.target.value,
                                    })
                                }
                                placeholder="Batafsil ma'lumot..."
                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900 resize-none"
                            />
                        </div>
                        <div className="flex gap-2">
                            <button
                                type="submit"
                                disabled={savingProduct}
                                className="flex-1 py-2.5 bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white rounded-lg text-sm font-medium flex items-center justify-center gap-2 transition cursor-pointer"
                            >
                                {savingProduct ? (
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                ) : editingId ? (
                                    <Pencil className="w-4 h-4" />
                                ) : (
                                    <Plus className="w-4 h-4" />
                                )}
                                {editingId ? 'Saqlash' : 'Mahsulot qo‘shish'}
                            </button>
                            {editingId && (
                                <button
                                    type="button"
                                    onClick={onCancelEdit}
                                    className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-medium transition cursor-pointer"
                                >
                                    Bekor
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl overflow-hidden h-fit">
                    <div className="px-6 py-4 border-b border-slate-100">
                        <h2 className="font-semibold text-lg">
                            Barcha mahsulotlar ({products.length})
                        </h2>
                    </div>
                    <div className="divide-y divide-slate-100">
                        {products.length === 0 ? (
                            <p className="p-6 text-sm text-slate-500 text-center">
                                Hozircha bazada mahsulot yo‘q.
                            </p>
                        ) : (
                            products.map((product) => (
                                <div
                                    key={product.id}
                                    className={`p-4 flex items-center justify-between gap-4 ${editingId === product.id ? 'bg-slate-50' : ''
                                        }`}
                                >
                                    <div className="flex items-center gap-3 min-w-0">
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="w-12 h-12 rounded-lg object-cover bg-slate-100 shrink-0"
                                        />
                                        <div className="min-w-0">
                                            <p className="font-medium text-sm text-slate-900 truncate">
                                                {product.name}
                                            </p>
                                            <p className="text-xs text-slate-500">
                                                {formatPrice(product.price)}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-1 shrink-0">
                                        <button
                                            onClick={() => onEditClick(product)}
                                            className="p-2 text-slate-400 hover:text-slate-900 transition cursor-pointer"
                                            title="Tahrirlash"
                                        >
                                            <Pencil className="w-4 h-4" />
                                        </button>
                                        <button
                                            onClick={() => onDeleteProduct(product.id)}
                                            className="p-2 text-slate-400 hover:text-red-600 transition cursor-pointer"
                                            title="O‘chirish"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}