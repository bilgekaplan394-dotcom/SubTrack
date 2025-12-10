import React, { useState, useEffect } from 'react';
import { Plus, Trash2, CreditCard, Calendar, PieChart, TrendingUp, AlertCircle, Check, Crown, X } from 'lucide-react';

export default function SubTrackApp() {
  const [subscriptions, setSubscriptions] = useState([
    { id: 1, name: 'Netflix', price: 199.99, date: 15, category: 'Eğlence', cycle: 'Aylık' },
    { id: 2, name: 'Spotify', price: 59.99, date: 20, category: 'Müzik', cycle: 'Aylık' },
    { id: 3, name: 'Amazon Prime', price: 39.00, date: 5, category: 'Alışveriş', cycle: 'Aylık' },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showPremium, setShowPremium] = useState(false);
  
  const [newSub, setNewSub] = useState({
    name: '',
    price: '',
    date: '',
    category: 'Diğer',
    cycle: 'Aylık'
  });

  const categories = ['Eğlence', 'Müzik', 'İş', 'Alışveriş', 'Yazılım', 'Diğer'];

  // Toplam Hesaplama
  const totalMonthly = subscriptions.reduce((acc, sub) => {
    return sub.cycle === 'Aylık' ? acc + parseFloat(sub.price) : acc + (parseFloat(sub.price) / 12);
  }, 0);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(amount);
  };

  const handleAddSub = (e) => {
    e.preventDefault();
    if (!newSub.name || !newSub.price) return;
    
    setSubscriptions([...subscriptions, { ...newSub, id: Date.now(), price: parseFloat(newSub.price) }]);
    setNewSub({ name: '', price: '', date: '', category: 'Diğer', cycle: 'Aylık' });
    setIsModalOpen(false);
  };

  const handleDelete = (id) => {
    setSubscriptions(subscriptions.filter(s => s.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans p-4 md:p-8">
      
      {/* Header */}
      <div className="max-w-4xl mx-auto flex justify-between items-center mb-8">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-500 p-2.5 rounded-xl shadow-lg shadow-emerald-500/20">
            <CreditCard size={24} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">SubTrack</h1>
            <p className="text-slate-500 text-xs font-medium tracking-wide">ABONELİK YÖNETİCİSİ</p>
          </div>
        </div>
        <button 
          onClick={() => setShowPremium(true)}
          className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-lg text-sm font-semibold transition-colors border border-slate-700 flex items-center gap-2"
        >
          <Crown size={16} className="text-amber-400" /> Pro
        </button>
      </div>

      <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-6">
        
        {/* Dashboard Cards */}
        <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-emerald-600 to-teal-800 p-6 rounded-2xl shadow-xl text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-20">
              <TrendingUp size={64} />
            </div>
            <p className="text-emerald-100 text-sm font-medium mb-1">Toplam Aylık Gider</p>
            <h2 className="text-4xl font-bold tracking-tight">{formatCurrency(totalMonthly)}</h2>
            <p className="text-xs text-emerald-200 mt-2 bg-white/10 inline-block px-2 py-1 rounded">Yıllık tahmini: {formatCurrency(totalMonthly * 12)}</p>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-2xl flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-2 text-slate-400">
              <PieChart size={20} /> <span className="text-sm font-medium">Toplam Abonelik</span>
            </div>
            <span className="text-3xl font-bold text-white">{subscriptions.length}</span>
            <span className="text-xs text-slate-500 mt-1">Aktif servis</span>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 p-6 rounded-2xl flex flex-col justify-center">
             <div className="flex items-center gap-3 mb-2 text-slate-400">
              <Calendar size={20} /> <span className="text-sm font-medium">Sıradaki Ödeme</span>
            </div>
            <div className="text-lg font-bold text-white truncate">Netflix</div>
            <span className="text-xs text-emerald-400 mt-1">15'inde yenileniyor</span>
          </div>
        </div>

        {/* Main Content - List */}
        <div className="md:col-span-3">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-800 flex justify-between items-center">
              <h3 className="font-bold text-lg text-slate-200">Aboneliklerim</h3>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 shadow-lg shadow-emerald-900/20"
              >
                <Plus size={18} /> Yeni Ekle
              </button>
            </div>
            
            <div className="divide-y divide-slate-800">
              {subscriptions.length === 0 ? (
                <div className="p-12 text-center text-slate-500">
                  <CreditCard size={48} className="mx-auto mb-4 opacity-20" />
                  <p>Henüz hiç abonelik eklenmemiş.</p>
                </div>
              ) : (
                subscriptions.map(sub => (
                  <div key={sub.id} className="p-4 flex items-center justify-between hover:bg-slate-800/50 transition-colors group">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-lg font-bold text-slate-400 border border-slate-700">
                        {sub.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-200">{sub.name}</h4>
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <span className="bg-slate-800 px-2 py-0.5 rounded border border-slate-700">{sub.category}</span>
                          <span>• {sub.cycle}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <div className="font-bold text-slate-200">{formatCurrency(sub.price)}</div>
                        <div className="text-xs text-slate-500">Her ayın {sub.date}. günü</div>
                      </div>
                      <button 
                        onClick={() => handleDelete(sub.id)}
                        className="text-slate-600 hover:text-rose-500 transition-colors opacity-0 group-hover:opacity-100 p-2"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

      </div>

      {/* Add Subscription Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-slate-700 w-full max-w-md rounded-2xl p-6 shadow-2xl relative">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-slate-500 hover:text-white"
            >
              <X size={20} />
            </button>
            
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Plus className="text-emerald-500" /> Abonelik Ekle
            </h2>
            
            <form onSubmit={handleAddSub} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Servis Adı</label>
                <input 
                  type="text" 
                  required
                  placeholder="Örn: Youtube Premium"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                  value={newSub.name}
                  onChange={e => setNewSub({...newSub, name: e.target.value})}
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Fiyat (₺)</label>
                  <input 
                    type="number" 
                    required
                    step="0.01"
                    placeholder="29.99"
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                    value={newSub.price}
                    onChange={e => setNewSub({...newSub, price: e.target.value})}
                  />
                </div>
                <div>
                   <label className="block text-xs font-medium text-slate-400 mb-1">Ödeme Günü</label>
                   <input 
                    type="number" 
                    max="31"
                    min="1"
                    placeholder="1"
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-emerald-500 transition-colors"
                    value={newSub.date}
                    onChange={e => setNewSub({...newSub, date: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Kategori</label>
                <div className="grid grid-cols-3 gap-2">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setNewSub({...newSub, category: cat})}
                      className={`text-xs py-2 rounded-lg border transition-all ${newSub.category === cat ? 'bg-emerald-600 border-emerald-500 text-white' : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-500'}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 rounded-xl mt-4 transition-colors">
                Kaydet
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Premium Modal */}
      {showPremium && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-50">
          <div className="bg-gradient-to-b from-slate-800 to-slate-900 border border-amber-500/30 w-full max-w-sm rounded-3xl p-8 text-center relative shadow-2xl shadow-amber-900/20">
             <button 
              onClick={() => setShowPremium(false)}
              className="absolute top-4 right-4 text-slate-500 hover:text-white"
            >
              <X size={24} />
            </button>
            
            <div className="w-16 h-16 bg-gradient-to-tr from-amber-300 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-amber-500/20">
              <Crown size={32} className="text-white" />
            </div>
            
            <h3 className="text-2xl font-bold text-white mb-2">SubTrack Pro</h3>
            <p className="text-slate-400 mb-8 text-sm">Finansal özgürlüğüne giden yolda tüm araçlara sahip ol.</p>
            
            <ul className="text-left space-y-4 mb-8">
              <li className="flex items-center gap-3 text-slate-300 text-sm">
                <Check size={16} className="text-emerald-500" /> Sınırsız abonelik ekleme
              </li>
              <li className="flex items-center gap-3 text-slate-300 text-sm">
                <Check size={16} className="text-emerald-500" /> E-posta hatırlatıcıları
              </li>
              <li className="flex items-center gap-3 text-slate-300 text-sm">
                <Check size={16} className="text-emerald-500" /> Detaylı harcama grafikleri
              </li>
            </ul>

            <button className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white font-bold py-3.5 rounded-xl transition-all transform active:scale-95 shadow-lg">
              Yükselt (₺399/ömür boyu)
            </button>
          </div>
        </div>
      )}

    </div>
  );
}