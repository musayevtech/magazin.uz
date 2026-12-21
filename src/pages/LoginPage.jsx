import React from 'react';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';

export default function LoginPage({
  authMode,
  setAuthMode,
  loginEmail,
  setLoginEmail,
  loginPassword,
  setLoginPassword,
  authLoading,
  authError,
  setAuthError,
  authSuccess,
  setAuthSuccess,
  onSubmit,
}) {
  return (
    <div className="max-w-md mx-auto mt-8">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
        <div className="flex rounded-lg bg-slate-100 p-1 mb-6">
          <button
            type="button"
            onClick={() => {
              setAuthMode('login');
              setAuthError('');
              setAuthSuccess('');
            }}
            className={`flex-1 py-1.5 text-sm font-medium rounded-md transition cursor-pointer ${
              authMode === 'login'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Kirish
          </button>
          <button
            type="button"
            onClick={() => {
              setAuthMode('signup');
              setAuthError('');
              setAuthSuccess('');
            }}
            className={`flex-1 py-1.5 text-sm font-medium rounded-md transition cursor-pointer ${
              authMode === 'signup'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Ro‘yxatdan o‘tish
          </button>
        </div>

        <h1 className="text-2xl font-bold mb-1">
          {authMode === 'login' ? 'Tizimga kirish' : 'Yangi hisob yaratish'}
        </h1>
        <p className="text-sm text-slate-500 mb-6">
          {authMode === 'login'
            ? 'Davom etish uchun hisobingizga kiring.'
            : 'Xarid qilish uchun ro‘yxatdan o‘ting.'}
        </p>

        {authError && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{authError}</span>
          </div>
        )}

        {authSuccess && (
          <div className="mb-4 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{authSuccess}</span>
          </div>
        )}

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Email
            </label>
            <input
              type="email"
              required
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              placeholder="email@example.com"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Parol
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              placeholder="Kamida 6 ta belgi"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
          </div>
          <button
            type="submit"
            disabled={authLoading}
            className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white rounded-lg text-sm font-medium transition flex items-center justify-center gap-2 cursor-pointer"
          >
            {authLoading && <Loader2 className="w-4 h-4 animate-spin" />}
            {authMode === 'login' ? 'Kirish' : 'Ro‘yxatdan o‘tish'}
          </button>
        </form>
      </div>
    </div>
  );
}