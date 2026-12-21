import React from 'react';
import {
  ShoppingCart,
  LogIn,
  LogOut,
  LayoutDashboard,
  Store,
} from 'lucide-react';

export default function Navbar({
  page,
  setPage,
  user,
  isAdmin,
  cartCount,
  onGoToAdmin,
  onLogout,
  onOpenLogin,
}) {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <button
          onClick={() => setPage('home')}
          className="flex items-center gap-2 font-bold text-xl tracking-tight text-slate-900 cursor-pointer"
        >
          <div className="bg-slate-900 text-white p-1.5 rounded-lg">
            <Store className="w-5 h-5" />
          </div>
          <span>Magazin.uz</span>
        </button>

        <nav className="flex items-center gap-2 sm:gap-4">
          <button
            onClick={() => setPage('home')}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition cursor-pointer ${
              page === 'home'
                ? 'bg-slate-100 text-slate-900'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Bosh sahifa
          </button>

          {isAdmin && (
            <button
              onClick={onGoToAdmin}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition cursor-pointer ${
                page === 'admin'
                  ? 'bg-slate-100 text-slate-900'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span className="hidden sm:inline">Admin Panel</span>
            </button>
          )}

          <button
            onClick={() => setPage('cart')}
            className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium border border-slate-200 bg-white hover:bg-slate-50 transition cursor-pointer"
          >
            <ShoppingCart className="w-4 h-4" />
            <span className="hidden sm:inline">Savatcha</span>
            {cartCount > 0 && (
              <span className="bg-slate-900 text-white text-xs font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center">
                {cartCount}
              </span>
            )}
          </button>

          {user ? (
            <button
              onClick={onLogout}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium bg-slate-100 hover:bg-slate-200 text-slate-900 transition cursor-pointer"
              title={user.email}
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Chiqish</span>
            </button>
          ) : (
            <button
              onClick={onOpenLogin}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-sm font-medium bg-slate-900 hover:bg-slate-800 text-white transition cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>Kirish</span>
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}