import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../services/AuthContext';
import api from '../services/api';

const Home = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalItems: 0,
    newMessages: 0,
    myItems: 0
  });
  const [loading, setLoading] = useState(true);

  const fetchStats = useCallback(async () => {
    try {
      const itemsResponse = await api.get('/items');
      const items = itemsResponse.data;
      
      let newMessages = 0;
      let myItems = 0;
      
      if (user) {
        try {
          const messagesResponse = await api.get('/messages/received');
          newMessages = messagesResponse.data.filter(msg => !msg.read).length;
          myItems = items.filter(item => item.user_id === user.id).length;
        } catch (err) {
          console.log('Could not fetch user-specific data');
        }
      }
      
      setStats({
        totalItems: items.length,
        newMessages,
        myItems
      });
    } catch (err) {
      console.error('Failed to fetch stats:', err);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  const navigationCards = [
    {
      title: 'Browse Items',
      description: 'Discover amazing items from fellow students',
      icon: '🛍️',
      gradient: 'from-purple-500 to-pink-500',
      action: () => navigate('/items'),
      stat: `${stats.totalItems} items available`
    },
    {
      title: 'AI Matches',
      description: 'Get personalized recommendations just for you',
      icon: '🤖',
      gradient: 'from-blue-500 to-cyan-500',
      action: () => navigate('/ai-matches'),
      stat: 'Smart recommendations',
      requireAuth: true
    },
    {
      title: 'Messages',
      description: 'View conversations with buyers and sellers',
      icon: '💬',
      gradient: 'from-green-500 to-emerald-500',
      action: () => navigate('/messages'),
      stat: stats.newMessages > 0 ? `${stats.newMessages} new messages` : 'No new messages',
      badge: stats.newMessages > 0 ? stats.newMessages : null,
      requireAuth: true
    },
    {
      title: 'Post Item',
      description: 'Sell, rent, or swap your items with others',
      icon: '📝',
      gradient: 'from-orange-500 to-red-500',
      action: () => navigate('/post-item'),
      stat: user ? `You have ${stats.myItems} active items` : 'Share what you have',
      requireAuth: true
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-black text-lg">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="animated-gradient py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-white mb-4">
            Welcome to SwapCycle
          </h1>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Your campus marketplace for buying, selling, renting, and swapping items with fellow students!
          </p>
          
          {user ? (
            <div className="flex justify-center space-x-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3">
                <span className="text-white font-semibold">Welcome back, {user.username}!</span>
              </div>
              {stats.newMessages > 0 && (
                <div className="bg-red-500/80 backdrop-blur-sm rounded-lg px-6 py-3">
                  <span className="text-white font-semibold">{stats.newMessages} new messages</span>
                </div>
              )}
            </div>
          ) : (
            <div className="flex justify-center space-x-4">
              <button
                onClick={() => navigate('/login')}
                className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3 text-white font-semibold hover:bg-white/30 transition-all"
              >
                Sign In
              </button>
              <button
                onClick={() => navigate('/register')}
                className="bg-white text-black rounded-lg px-6 py-3 font-semibold hover:bg-white/90 transition-all"
              >
                Get Started
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Navigation Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-black mb-4">What would you like to do?</h2>
          <p className="text-xl text-black/80">Choose from the options below to get started</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {navigationCards.map((card, index) => {
            const isDisabled = card.requireAuth && !user;
            
            return (
              <div
                key={index}
                onClick={() => {
                  if (isDisabled) {
                    navigate('/login');
                  } else {
                    card.action();
                  }
                }}
                className={`glass rounded-2xl p-8 hover-lift cursor-pointer transition-all duration-200 border border-white/20 relative ${
                  isDisabled ? 'opacity-75' : 'hover:shadow-xl'
                }`}
              >
                {card.badge && (
                  <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                    {card.badge}
                  </div>
                )}
                
                <div className={`w-16 h-16 bg-gradient-to-r ${card.gradient} rounded-2xl flex items-center justify-center text-3xl mb-6 mx-auto`}>
                  {card.icon}
                </div>
                
                <h3 className="text-2xl font-bold text-black mb-3 text-center">
                  {card.title}
                </h3>
                
                <p className="text-black/80 text-center mb-4 leading-relaxed">
                  {card.description}
                </p>
                
                <div className="text-center">
                  <span className="text-sm text-black/60 font-medium">
                    {card.stat}
                  </span>
                </div>
                
                {isDisabled && (
                  <div className="absolute inset-0 bg-black/10 rounded-2xl flex items-center justify-center">
                    <span className="bg-black/80 text-white px-3 py-1 rounded-lg text-sm font-medium">
                      Login Required
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-black mb-2">{stats.totalItems}</div>
              <div className="text-black/80">Items Available</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-black mb-2">100%</div>
              <div className="text-black/80">Student Verified</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-black mb-2">24/7</div>
              <div className="text-black/80">Always Open</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
