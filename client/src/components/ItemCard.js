import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../services/AuthContext';

const ItemCard = ({ item, showMatchScore = false }) => {
  const navigate = useNavigate();
  const { user } = useAuth();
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

  const handleViewDetails = () => {
    navigate(`/item/${item.id}`);
  };

  const handleQuickAction = (e) => {
    e.stopPropagation();
    if (!user) {
      navigate('/login');
      return;
    }
    navigate(`/item/${item.id}`);
  };

  const getActionText = (type) => {
    switch (type) {
      case 'sale':
        return 'Buy';
      case 'rent':
        return 'Rent';
      case 'swap':
        return 'Swap';
      default:
        return 'View';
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
        return '👁️';
    }
  };

  return (
    <div 
      className="glass rounded-xl p-6 hover-lift border border-white/20 cursor-pointer transition-all duration-200 hover:shadow-xl"
      onClick={handleViewDetails}
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-black mb-2">{item.title}</h3>
        {showMatchScore && item.match_score && (
          <div className="text-right">
            <div className="text-sm text-black/80 mb-1">Match Score</div>
            <div className="text-2xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              {item.match_score}%
            </div>
          </div>
        )}
      </div>
      
      <p className="text-black/80 mb-4 line-clamp-2">{item.description}</p>
      
      <div className="flex flex-wrap gap-2 mb-4">
        <span className={`px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${getCategoryColor(item.category)} text-white`}>
          {item.category}
        </span>
        <span className={`px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r ${getTypeColor(item.item_type)} text-white`}>
          {item.item_type.charAt(0).toUpperCase() + item.item_type.slice(1)}
        </span>
      </div>
      
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-bold">
              {item.seller_name.charAt(0).toUpperCase()}
            </span>
          </div>
          <span className="text-black/80 text-sm">{item.seller_name}</span>
        </div>
        
        {item.price && (
          <div className="text-right">
            <div className="text-sm text-black/60">Price</div>
            <div className="text-xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
              ₹{item.price}
            </div>
          </div>
        )}
      </div>
      
      {showMatchScore && item.reason && (
        <div className="mt-4 p-3 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg border border-white/20">
          <div className="text-sm text-black/80 mb-1">💡 Why this matches:</div>
          <div className="text-black text-sm">{item.reason}</div>
        </div>
      )}
      
      {showMatchScore && item.match_score && (
        <div className="mt-4">
          <div className="flex justify-between text-sm text-black/80 mb-1">
            <span>Match Score</span>
            <span>{item.match_score}%</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-green-400 to-emerald-400 h-2 rounded-full transition-all duration-300"
              style={{ width: `${item.match_score}%` }}
            ></div>
          </div>
        </div>
      )}
      
      {/* Quick Action Button */}
      <div className="mt-4 flex gap-2">
        <button
          onClick={handleQuickAction}
          className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all duration-200 bg-gradient-to-r ${getTypeColor(item.item_type)} text-white hover:shadow-lg flex items-center justify-center space-x-2`}
        >
          <span>{getActionIcon(item.item_type)}</span>
          <span>{getActionText(item.item_type)}</span>
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleViewDetails();
          }}
          className="px-4 py-2 rounded-lg font-medium transition-all duration-200 bg-white/90 text-black hover:bg-white hover:shadow-lg"
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default ItemCard; 