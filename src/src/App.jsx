import React, { useState } from 'react';
import { ShoppingBag, Plus, Minus, Globe, Settings, CheckCircle } from 'lucide-react';

const INITIAL_MENU = [
  { id: 1, category: 'salads', name_uz: 'Sezar salati', name_ru: 'Салат Цезарь', price: 42000, weight: '250 gr', img: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=400' },
  { id: 2, category: 'hot', name_uz: 'Toshkent oshi', name_ru: 'Ташкентский плов', price: 48000, weight: '400 gr', img: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=400' },
  { id: 3, category: 'hot', name_uz: 'Qozon kabob', name_ru: 'Казан кебаб', price: 65000, weight: '350 gr', img: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400' },
  { id: 4, category: 'drinks', name_uz: 'Limonad (uy sharoitida)', name_ru: 'Домашний лимонад', price: 18000, weight: '500 ml', img: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400' },
];

export default function App() {
  const [lang, setLang] = useState('uz');
  const [menu, setMenu] = useState(INITIAL_MENU);
  const [activeCat, setActiveCat] = useState('all');
  const [cart, setCart] = useState({});
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [newItem, setNewItem] = useState({ name_uz: '', name_ru: '', price: '', category: 'hot' });
  const [orderSent, setOrderSent] = useState(false);

  const categories = [
    { id: 'all', uz: 'Barchasi', ru: 'Все' },
    { id: 'salads', uz: 'Salatlar', ru: 'Салаты' },
    { id: 'hot', uz: 'Issiq taomlar', ru: 'Горячие блюда' },
    { id: 'drinks', uz: 'Ichimliklar', ru: 'Напитки' },
  ];

  const updateCart = (id, delta) => {
    setCart((prev) => {
      const qty = (prev[id] || 0) + delta;
      if (qty <= 0) {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      }
      return { ...prev, [id]: qty };
    });
  };

  const totalSum = Object.entries(cart).reduce((sum, [id, qty]) => {
    const item = menu.find((m) => m.id === Number(id));
    return sum + (item ? item.price * qty : 0);
  }, 0);

  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newItem.name_uz || !newItem.price) return;
    setMenu([
      ...menu,
      {
        id: Date.now(),
        category: newItem.category,
        name_uz: newItem.name_uz,
        name_ru: newItem.name_ru || newItem.name_uz,
        price: Number(newItem.price),
        weight: '300 gr',
        img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400',
      },
    ]);
    setNewItem({ name_uz: '', name_ru: '', price: '', category: 'hot' });
  };

  const filteredMenu = activeCat === 'all' ? menu : menu.filter((m) => m.category === activeCat);

  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: 480, margin: '0 auto', background: '#f8f7fc', minHeight: '100vh', paddingBottom: 80 }}>
      {/* Header */}
      <header style={{ background: '#fff', padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 10, boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
        <div style={{ fontWeight: 800, fontSize: 22, color: '#7c3aed' }}>foodee</div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onClick={() => setLang(lang === 'uz' ? 'ru' : 'uz')} style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '6px 12px', borderRadius: 20, border: '1px solid #ddd', background: '#fff', cursor: 'pointer' }}>
            <Globe size={16} /> {lang.toUpperCase()}
          </button>
          <button onClick={() => setIsAdmin(!isAdmin)} style={{ padding: '6px 12px', borderRadius: 20, border: 'none', background: isAdmin ? '#7c3aed' : '#ede9fe', color: isAdmin ? '#fff' : '#7c3aed', cursor: 'pointer', fontWeight: 600 }}>
            <Settings size={16} style={{ verticalAlign: 'middle' }} /> {isAdmin ? 'Menyu' : 'Admin'}
          </button>
        </div>
      </header>

      {isAdmin ? (
        /* Admin Panel */
        <div style={{ padding: 16 }}>
          <h3>Yangi taom qo‘shish</h3>
          <form onSubmit={handleAddProduct} style={{ display: 'flex', flexDirection: 'column', gap: 10, background: '#fff', padding: 16, borderRadius: 12 }}>
            <input placeholder="Taom nomi (UZ)" value={newItem.name_uz} onChange={(e) => setNewItem({ ...newItem, name_uz: e.target.value })} style={{ padding: 10, borderRadius: 8, border: '1px solid #ddd' }} />
            <input placeholder="Название (RU)" value={newItem.name_ru} onChange={(e) => setNewItem({ ...newItem, name_ru: e.target.value })} style={{ padding: 10, borderRadius: 8, border: '1px solid #ddd' }} />
            <input type="number" placeholder="Narxi (so'm)" value={newItem.price} onChange={(e) => setNewItem({ ...newItem, price: e.target.value })} style={{ padding: 10, borderRadius: 8, border: '1px solid #ddd' }} />
            <select value={newItem.category} onChange={(e) => setNewItem({ ...newItem, category: e.target.value })} style={{ padding: 10, borderRadius: 8, border: '1px solid #ddd' }}>
              <option value="salads">Salatlar</option>
              <option value="hot">Issiq taomlar</option>
              <option value="drinks">Ichimliklar</option>
            </select>
            <button type="submit" style={{ padding: 12, borderRadius: 10, border: 'none', background: '#7c3aed', color: '#fff', fontWeight: 700, cursor: 'pointer' }}>
              + Menyuga qo‘shish
            </button>
          </form>
        </div>
      ) : (
        /* Mijoz Menyusi */
        <div style={{ padding: 16 }}>
          <div style={{ background: '#ede9fe', color: '#5b21b6', padding: '8px 14px', borderRadius: 10, fontSize: 13, fontWeight: 600, marginBottom: 14 }}>
            {lang === 'uz' ? '📍 Stol #5 • Rayhon Milliy Taomlar' : '📍 Стол №5 • Ресторан Райхон'}
          </div>

          {/* Kategoriyalar */}
          <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 12 }}>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCat(cat.id)}
                style={{
                  padding: '8px 16px',
                  borderRadius: 20,
                  border: 'none',
                  whiteSpace: 'nowrap',
                  background: activeCat === cat.id ? '#7c3aed' : '#fff',
                  color: activeCat === cat.id ? '#fff' : '#333',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {cat[lang]}
              </button>
            ))}
          </div>

          {/* Taomlar ro'yxati */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {filteredMenu.map((item) => (
              <div key={item.id} style={{ background: '#fff', borderRadius: 16, overflow: 'hidden', boxShadow: '0 2px 6px rgba(0,0,0,0.04)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <img src={item.img} alt={item.name_uz} style={{ width: '100%', height: 110, objectFit: 'cover' }} />
                  <div style={{ padding: 10 }}>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{lang === 'uz' ? item.name_uz : item.name_ru}</div>
                    <div style={{ fontSize: 12, color: '#888', marginTop: 2 }}>{item.weight}</div>
                  </div>
                </div>
                <div style={{ padding: '0 10px 10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 700, fontSize: 13 }}>{item.price.toLocaleString()} so‘m</span>
                  {cart[item.id] ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, background: '#f3f4f6', borderRadius: 20, padding: '2px 6px' }}>
                      <button onClick={() => updateCart(item.id, -1)} style={{ border: 'none', background: 'none', cursor: 'pointer' }}><Minus size={14} /></button>
                      <span style={{ fontSize: 13, fontWeight: 700 }}>{cart[item.id]}</span>
                      <button onClick={() => updateCart(item.id, 1)} style={{ border: 'none', background: 'none', cursor: 'pointer' }}><Plus size={14} /></button>
                    </div>
                  ) : (
                    <button onClick={() => updateCart(item.id, 1)} style={{ background: '#7c3aed', color: '#fff', border: 'none', borderRadius: '50%', width: 28, height: 28, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Plus size={16} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Savatcha tugmasi */}
      {totalItems > 0 && !isAdmin && (
        <div style={{ position: 'fixed', bottom: 16, left: '50%', transform: 'translateX(-50%)', width: '90%', maxWidth: 440 }}>
          <button
            onClick={() => setIsCartOpen(true)}
            style={{ width: '100%', background: '#7c3aed', color: '#fff', border: 'none', borderRadius: 16, padding: '14px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 700, fontSize: 16, boxShadow: '0 8px 20px rgba(124,58,237,0.35)', cursor: 'pointer' }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><ShoppingBag size={20} /> {lang === 'uz' ? 'Savatcha' : 'Корзина'} ({totalItems})</span>
            <span>{totalSum.toLocaleString()} so‘m</span>
          </button>
        </div>
      )}

      {/* Buyurtma oynasi */}
      {isCartOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', zIndex: 50 }}>
          <div style={{ background: '#fff', width: '100%', maxWidth: 480, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 20 }}>
            {orderSent ? (
              <div style={{ textAlign: 'center', padding: '24px 0' }}>
                <CheckCircle size={48} color="#10b981" style={{ margin: '0 auto' }} />
                <h3>{lang === 'uz' ? 'Buyurtmangiz qabul qilindi!' : 'Ваш заказ принят!'}</h3>
                <button onClick={() => { setOrderSent(false); setIsCartOpen(false); setCart({}); }} style={{ marginTop: 12, padding: '10px 24px', borderRadius: 12, border: 'none', background: '#7c3aed', color: '#fff', fontWeight: 600 }}>OK</button>
              </div>
            ) : (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
                  <h3 style={{ margin: 0 }}>{lang === 'uz' ? 'Buyurtmani tasdiqlash' : 'Оформление заказа'}</h3>
                  <button onClick={() => setIsCartOpen(false)} style={{ border: 'none', background: 'none', fontSize: 18, cursor: 'pointer' }}>✕</button>
                </div>
                <div style={{ marginBottom: 16, fontSize: 15, fontWeight: 700 }}>
                  {lang === 'uz' ? 'Jami:' : 'Итого:'} {totalSum.toLocaleString()} so‘m
                </div>
                <button onClick={() => setOrderSent(true)} style={{ width: '100%', padding: 14, borderRadius: 14, border: 'none', background: '#7c3aed', color: '#fff', fontWeight: 700, fontSize: 16, cursor: 'pointer' }}>
                  {lang === 'uz' ? 'Buyurtma berish' : 'Заказать'}
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
