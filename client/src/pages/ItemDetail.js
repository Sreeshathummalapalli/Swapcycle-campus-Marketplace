import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../services/AuthContext';

const ItemDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showContactForm, setShowContactForm] = useState(false);
  const [contactMessage, setContactMessage] = useState('');
  const [contactSent, setContactSent] = useState(false);

  const fetchItem = useCallback(async () => {
    try {
      const response = await api.get(`/items/${id}`);
      setItem(response.data);
      setContactMessage(getDefaultMessage(response.data));
    } catch (err) {
      setError('Failed to load item details');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchItem();
  }, [fetchItem]);

  const getDefaultMessage = (item) => {
    const action = item.item_type === 'sale' ? 'purchase' : 
                  item.item_type === 'rent' ? 'rent' : 'swap with';
    return `Hi! I'm interested in your ${item.title}. I'd like to ${action} this item. Could you please provide more details?`;
  };

  const handleContactSeller = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      const response = await api.post('/messages/contact-seller', {
        itemId: item.id,
        sellerId: item.user_id,
        message: contactMessage
      });
      
      if (response.data.success) {
        setContactSent(true);
        setTimeout(() => {
          setShowContactForm(false);
          setContactSent(false);
        }, 3000);
      }
    } catch (err) {
      console.error('Failed to send message:', err);
      setError('Failed to send message. Please try again.');
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case 'sale':
        return 'from-green-500 to-emerald-500';
      case 'rent':
        return 'from-blue-500 to-cyan-500';
      case 'swap':
        return 'from-purple-500 to-pink-500';
      default:
        return 'from-gray-500 to-gray-600';
    }
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Electronics': 'from-purple-500 to-pink-500',
      'Books': 'from-blue-500 to-indigo-500',
      'Clothing': 'from-green-500 to-teal-500',
      'Furniture': 'from-orange-500 to-red-500',
      'Sports': 'from-yellow-500 to-orange-500',
      'Accessories': 'from-pink-500 to-rose-500',
      'Appliances': 'from-indigo-500 to-purple-500',
      'Equipment': 'from-cyan-500 to-blue-500'
    };
    return colors[category] || 'from-gray-500 to-gray-600';
  };

  const getActionText = (type) => {
    switch (type) {
      case 'sale':
        return 'Buy Now';
      case 'rent':
        return 'Rent This';
      case 'swap':
        return 'Propose Swap';
      default:
        return 'Contact Seller';
    }
  };

  const getActionIcon = (type) => {
    switch (type) {
      case 'sale':
        return '💰';
      case 'rent':
        return '📅';
      case 'swap':
        return '🔄';
      default:
        return '📧';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-black text-lg">Loading item details...</p>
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
            onClick={() => navigate('/')}
            className="mt-4 px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">📦</div>
          <p className="text-black text-lg">Item not found</p>
          <button 
            onClick={() => navigate('/')}
            className="mt-4 px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Back Button */}
        <button 
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center space-x-2 text-black/80 hover:text-black transition-colors"
        >
          <span>←</span>
          <span>Back</span>
        </button>

        <div className="glass rounded-2xl p-8">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start mb-8">
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-black mb-4">{item.title}</h1>
              <div className="flex flex-wrap gap-3 mb-4">
                <span className={`px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r ${getCategoryColor(item.category)} text-white`}>
                  {item.category}
                </span>
                <span className={`px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r ${getTypeColor(item.item_type)} text-white`}>
                  For {item.item_type.charAt(0).toUpperCase() + item.item_type.slice(1)}
                </span>
              </div>
            </div>
            
            {item.price && (
              <div className="text-right lg:ml-8">
                <div className="text-sm text-black/60 mb-1">Price</div>
                <div className="text-4xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                  ₹{item.price.toLocaleString()}
                </div>
              </div>
            )}
          </div>

          {/* Description */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-black mb-4">Description</h2>
            <p className="text-black/80 text-lg leading-relaxed">{item.description}</p>
          </div>

          {/* Seller Info */}
          <div className="mb-8 p-6 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-xl border border-white/20">
            <h3 className="text-xl font-bold text-black mb-4">Seller Information</h3>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <span className="text-white text-lg font-bold">
                  {item.seller_name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div>
                <div className="text-lg font-semibold text-black">{item.seller_name}</div>
                <div className="text-black/60">Campus Seller</div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => setShowContactForm(true)}
              className={`flex-1 px-8 py-4 bg-gradient-to-r ${getTypeColor(item.item_type)} text-white rounded-xl font-semibold text-lg hover:shadow-lg transition-all hover-lift flex items-center justify-center space-x-2`}
            >
              <span>{getActionIcon(item.item_type)}</span>
              <span>{getActionText(item.item_type)}</span>
            </button>
            
            <button
              onClick={() => setShowContactForm(true)}
              className="px-8 py-4 bg-white/90 text-black rounded-xl font-semibold text-lg hover:bg-white transition-all hover-lift flex items-center justify-center space-x-2"
            >
              <span>💬</span>
              <span>Message Seller</span>
            </button>
          </div>
        </div>

        {/* Contact Form Modal */}
        {showContactForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="glass rounded-2xl p-8 max-w-md w-full">
              <h3 className="text-2xl font-bold text-black mb-4">Contact Seller</h3>
              
              {contactSent ? (
                <div className="text-center">
                  <div className="text-6xl mb-4">✅</div>
                  <p className="text-black text-lg mb-4">Message sent successfully!</p>
                  <p className="text-black/60">The seller will contact you soon.</p>
                </div>
              ) : (
                <>
                  <div className="mb-4">
                    <label className="block text-black font-semibold mb-2">Your Message:</label>
                    <textarea
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      className="w-full p-3 rounded-lg border border-white/20 bg-white/90 text-black resize-none"
                      rows="4"
                      placeholder="Write your message to the seller..."
                    />
                  </div>
                  
                  <div className="flex gap-3">
                    <button
                      onClick={handleContactSeller}
                      className="flex-1 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                    >
                      Send Message
                    </button>
                    <button
                      onClick={() => setShowContactForm(false)}
                      className="px-6 py-3 bg-white/90 text-black rounded-lg font-semibold hover:bg-white transition-all"
                    >
                      Cancel
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ItemDetail;
