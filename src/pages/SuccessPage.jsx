import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function SuccessPage({ onGoHome }) {
    return (
        <div className="max-w-lg mx-auto mt-12">
            <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center">
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-5">
                    <CheckCircle2 className="w-8 h-8" />
                </div>
                <h1 className="text-2xl font-bold text-slate-900 mb-3">
                    Buyurtma qabul qilindi!
                </h1>
                <p className="text-slate-600 leading-relaxed mb-6">
                    Tabriklaymiz! Sizning buyurtmangiz muvaffaqiyatli amalga
                    oshirildi. Tez orada mahsulotlaringiz yetkazib beriladi!
                </p>
                <button
                    onClick={onGoHome}
                    className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-sm font-medium transition cursor-pointer"
                >
                    Bosh sahifaga qaytish
                </button>
            </div>
        </div>
    );
}