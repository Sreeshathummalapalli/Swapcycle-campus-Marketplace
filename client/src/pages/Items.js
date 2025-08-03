import React, { useState, useEffect, useCallback } from 'react';
import api from '../services/api';
import ItemCard from '../components/ItemCard';

const Items = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const fetchItems = useCallback(async () => {
    try {
      const response = await api.get('/items');
      setItems(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch items');
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const filteredItems = items.filter(item => {
    const matchesFilter = filter === 'all' || item.item_type === filter;
    const matchesSearch = searchTerm === '' || 
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.category.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesFilter && matchesSearch;
  });

  const getFilterColor = (filterType) => {
    switch (filterType) {
      case 'all':
        return 'from-purple-500 to-pink-500';
      case 'sale':
        return 'from-green-500 to-emerald-500';
      case 'rent':
        return 'from-blue-500 to-cyan-500';
      case 'swap':
        return 'from-orange-500 to-red-500';
      default:
        return 'from-gray-500 to-gray-600';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-black text-lg">Loading amazing items...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-400 text-6xl mb-4">⚠️</div>
          <p className="text-black text-lg">{error}</p>
          <button 
            onClick={fetchItems}
            className="mt-4 px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-black mb-4">
            Campus Marketplace
          </h1>
          <p className="text-xl text-black/80 mb-6 max-w-2xl mx-auto">
            Discover amazing items from fellow students. Buy, rent, or swap anything you need!
          </p>
          
          {/* Stats */}
          <div className="flex justify-center space-x-6 mb-8">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3">
              <span className="text-black font-semibold">{items.length} Total Items</span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3">
              <span className="text-black font-semibold">{filteredItems.length} Showing</span>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="max-w-md mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Search items, categories, descriptions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 pl-12 rounded-xl bg-white/90 text-black placeholder-black/50 border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
                <span className="text-black/50">🔍</span>
              </div>
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-black/50 hover:text-black"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Filter Section */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {[
            { key: 'all', label: 'All Items', icon: '📦' },
            { key: 'sale', label: 'For Sale', icon: '💰' },
            { key: 'rent', label: 'For Rent', icon: '📅' },
            { key: 'swap', label: 'For Swap', icon: '🔄' }
          ].map((filterOption) => (
            <button
              key={filterOption.key}
              onClick={() => setFilter(filterOption.key)}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 hover-lift flex items-center space-x-2 ${
                filter === filterOption.key
                  ? `bg-gradient-to-r ${getFilterColor(filterOption.key)} text-white shadow-lg`
                  : 'bg-white/90 text-black hover:bg-white'
              }`}
            >
              <span>{filterOption.icon}</span>
              <span>{filterOption.label}</span>
            </button>
          ))}
        </div>

        {/* Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">
              {searchTerm ? '🔍' : '📦'}
            </div>
            <h3 className="text-2xl font-bold text-black mb-2">
              {searchTerm ? 'No items found' : 'No items available'}
            </h3>
            <p className="text-black/60 mb-4">
              {searchTerm 
                ? `No items match "${searchTerm}". Try a different search term.`
                : 'Be the first to post an item in this category!'
              }
            </p>
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all"
              >
                Clear Search
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        )}

        {/* Load More Button (for future pagination) */}
        {filteredItems.length > 0 && filteredItems.length >= 20 && (
          <div className="text-center mt-12">
            <button className="px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all hover-lift">
              Load More Items
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Items;
