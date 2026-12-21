import React, { useState, useEffect, useMemo } from 'react';
import { supabase } from './supabaseClient';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';
import CartPage from './pages/CartPage';
import LoginPage from './pages/LoginPage';
import SuccessPage from './pages/SuccessPage';
import AdminDashboard from './pages/AdminDashboard';

export default function App() {
  const [page, setPage] = useState('home');
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Barchasi');

  const [user, setUser] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [authMode, setAuthMode] = useState('login');
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [redirectAfterLogin, setRedirectAfterLogin] = useState('home');

  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('magazin_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [editingId, setEditingId] = useState(null);
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    image: '',
    description: '',
    category: 'Texnologiya',
  });
  const [savingProduct, setSavingProduct] = useState(false);
  const [adminMessage, setAdminMessage] = useState('');

  const isAdmin = user && userRole === 'admin';

  useEffect(() => {
    localStorage.setItem('magazin_cart', JSON.stringify(cart));
  }, [cart]);

  const fetchUserRole = async (userId) => {
    if (!userId) {
      setUserRole(null);
      return null;
    }
    const { data, error } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', userId)
      .single();

    const role = error || !data ? 'user' : data.role;
    setUserRole(role);
    return role;
  };

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      fetchUserRole(currentUser?.id);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      const currentUser = session?.user ?? null;
      setUser(currentUser);
      fetchUserRole(currentUser?.id);
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchProducts = async () => {
    setLoadingProducts(true);
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error) setProducts(data || []);
    setLoadingProducts(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const categories = useMemo(() => {
    const cats = new Set(products.map((p) => p.category || 'Texnologiya'));
    return ['Barchasi', ...Array.from(cats)];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesSearch = p.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesCat =
        selectedCategory === 'Barchasi' ||
        (p.category || 'Texnologiya') === selectedCategory;
      return matchesSearch && matchesCat;
    });
  }, [products, searchQuery, selectedCategory]);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setPage('cart');
  };

  const updateQuantity = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  );

  const handleCheckout = () => {
    if (!user) {
      setRedirectAfterLogin('success');
      setAuthMode('login');
      setPage('login');
      return;
    }
    setCart([]);
    setPage('success');
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');
    setAuthSuccess('');

    if (authMode === 'signup') {
      const { data, error } = await supabase.auth.signUp({
        email: loginEmail,
        password: loginPassword,
      });
      setAuthLoading(false);

      if (error) {
        setAuthError('Ro‘yxatdan o‘tishda xatolik: ' + error.message);
        return;
      }

      if (data.session) {
        setLoginPassword('');
        await fetchUserRole(data.user.id);
        if (redirectAfterLogin === 'success') setCart([]);
        setPage(redirectAfterLogin);
        setRedirectAfterLogin('home');
      } else {
        setAuthSuccess(
          'Muvaffaqiyatli ro‘yxatdan o‘tdingiz! Emailingizni tasdiqlang yoki tizimga kiring.'
        );
        setAuthMode('login');
      }
      return;
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: loginEmail,
      password: loginPassword,
    });
    setAuthLoading(false);

    if (error) {
      setAuthError('Email yoki parol noto‘g‘ri: ' + error.message);
      return;
    }

    const role = await fetchUserRole(data.user.id);
    setLoginPassword('');

    if (redirectAfterLogin === 'success') {
      setCart([]);
      setPage('success');
    } else if (redirectAfterLogin === 'admin' && role === 'admin') {
      setPage('admin');
    } else {
      setPage('home');
    }
    setRedirectAfterLogin('home');
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setUserRole(null);
    if (page === 'admin') setPage('home');
  };

  const handleEditClick = (product) => {
    setEditingId(product.id);
    setNewProduct({
      name: product.name || '',
      price: String(product.price || ''),
      image: product.image || '',
      description: product.description || '',
      category: product.category || 'Texnologiya',
    });
    setAdminMessage('');
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setNewProduct({
      name: '',
      price: '',
      image: '',
      description: '',
      category: 'Texnologiya',
    });
    setAdminMessage('');
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    if (!isAdmin || !newProduct.name || !newProduct.price || !newProduct.image) return;

    setSavingProduct(true);
    setAdminMessage('');

    const payload = {
      name: newProduct.name,
      price: Number(newProduct.price),
      image: newProduct.image,
      description: newProduct.description,
      category: newProduct.category || 'Texnologiya',
    };

    const { error } = editingId
      ? await supabase.from('products').update(payload).eq('id', editingId)
      : await supabase.from('products').insert([payload]);

    setSavingProduct(false);

    if (error) {
      setAdminMessage('Xatolik yuz berdi: ' + error.message);
      return;
    }

    setAdminMessage(
      editingId
        ? 'Mahsulot muvaffaqiyatli yangilandi!'
        : 'Mahsulot muvaffaqiyatli qo‘shildi!'
    );
    setEditingId(null);
    setNewProduct({
      name: '',
      price: '',
      image: '',
      description: '',
      category: 'Texnologiya',
    });
    fetchProducts();
  };

  const handleDeleteProduct = async (id) => {
    if (!isAdmin) return;
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) {
      alert('O‘chirishda xatolik: ' + error.message);
      return;
    }
    if (editingId === id) handleCancelEdit();
    fetchProducts();
  };

  const formatPrice = (price) =>
    new Intl.NumberFormat('uz-UZ').format(price) + " so'm";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <Navbar
        page={page}
        setPage={setPage}
        user={user}
        isAdmin={isAdmin}
        cartCount={cartCount}
        onGoToAdmin={() => isAdmin && setPage('admin')}
        onLogout={handleLogout}
        onOpenLogin={() => {
          setRedirectAfterLogin('home');
          setAuthMode('login');
          setAuthError('');
          setAuthSuccess('');
          setPage('login');
        }}
      />

      <main className="max-w-6xl mx-auto px-4 py-8">
        {page === 'home' && (
          <HomePage
            products={filteredProducts}
            loadingProducts={loadingProducts}
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onSelectProduct={(product) => {
              setSelectedProduct(product);
              setPage('product');
            }}
            formatPrice={formatPrice}
          />
        )}

        {page === 'product' && selectedProduct && (
          <ProductPage
            product={selectedProduct}
            onBack={() => setPage('home')}
            onAddToCart={addToCart}
            formatPrice={formatPrice}
          />
        )}

        {page === 'cart' && (
          <CartPage
            cart={cart}
            cartTotal={cartTotal}
            onUpdateQuantity={updateQuantity}
            onRemove={removeFromCart}
            onCheckout={handleCheckout}
            onGoHome={() => setPage('home')}
            formatPrice={formatPrice}
          />
        )}

        {page === 'login' && (
          <LoginPage
            authMode={authMode}
            setAuthMode={setAuthMode}
            loginEmail={loginEmail}
            setLoginEmail={setLoginEmail}
            loginPassword={loginPassword}
            setLoginPassword={setLoginPassword}
            authLoading={authLoading}
            authError={authError}
            setAuthError={setAuthError}
            authSuccess={authSuccess}
            setAuthSuccess={setAuthSuccess}
            onSubmit={handleAuthSubmit}
          />
        )}

        {page === 'success' && (
          <SuccessPage onGoHome={() => setPage('home')} />
        )}

        {page === 'admin' && isAdmin && (
          <AdminDashboard
            user={user}
            products={products}
            editingId={editingId}
            newProduct={newProduct}
            setNewProduct={setNewProduct}
            savingProduct={savingProduct}
            adminMessage={adminMessage}
            onSaveProduct={handleSaveProduct}
            onEditClick={handleEditClick}
            onCancelEdit={handleCancelEdit}
            onDeleteProduct={handleDeleteProduct}
            formatPrice={formatPrice}
          />
        )}
      </main>
    </div>
  );
}