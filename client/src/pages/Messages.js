import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../services/AuthContext';

const Messages = () => {
  const { user } = useAuth();
  const [receivedMessages, setReceivedMessages] = useState([]);
  const [sentMessages, setSentMessages] = useState([]);
  const [activeTab, setActiveTab] = useState('received');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user) {
      fetchMessages();
    }
  }, [user]);

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const [receivedResponse, sentResponse] = await Promise.all([
        api.get('/messages/received'),
        api.get('/messages/sent')
      ]);
      
      setReceivedMessages(receivedResponse.data);
      setSentMessages(sentResponse.data);
    } catch (err) {
      setError('Failed to load messages');
      console.error('Messages fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (messageId) => {
    try {
      await api.put(`/messages/${messageId}/read`);
      // Update the message in state
      setReceivedMessages(prev => 
        prev.map(msg => 
          msg.id === messageId ? { ...msg, read: true } : msg
        )
      );
    } catch (err) {
      console.error('Failed to mark as read:', err);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return 'Today';
    if (diffDays === 2) return 'Yesterday';
    if (diffDays <= 7) return `${diffDays - 1} days ago`;
    
    return date.toLocaleDateString();
  };

  const MessageCard = ({ message, type }) => (
    <div 
      className={`glass rounded-xl p-6 border ${
        !message.read && type === 'received' 
          ? 'border-blue-400 bg-blue-50/20' 
          : 'border-white/20'
      } hover-lift transition-all duration-200`}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
            <span className="text-white font-bold">
              {type === 'received' ? '📨' : '📤'}
            </span>
          </div>
          <div>
            <div className="font-semibold text-black">
              {type === 'received' ? 'Message from Buyer' : 'Message to Seller'}
            </div>
            <div className="text-sm text-black/60">
              Item ID: #{message.itemId} • {formatDate(message.timestamp)}
            </div>
          </div>
        </div>
        
        {!message.read && type === 'received' && (
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
            <span className="text-xs text-blue-600 font-medium">New</span>
          </div>
        )}
      </div>
      
      <div className="bg-white/50 rounded-lg p-4 mb-4">
        <p className="text-black leading-relaxed">{message.message}</p>
      </div>
      
      {type === 'received' && (
        <div className="flex gap-3">
          <button
            onClick={() => handleReply(message)}
            className="flex-1 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg font-medium hover:shadow-lg transition-all flex items-center justify-center space-x-2"
          >
            <span>📧</span>
            <span>Reply</span>
          </button>
          {!message.read && (
            <button
              onClick={() => markAsRead(message.id)}
              className="px-4 py-2 bg-white/90 text-black rounded-lg font-medium hover:bg-white transition-all"
            >
              Mark Read
            </button>
          )}
        </div>
      )}
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-black text-lg">Loading messages...</p>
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
            onClick={fetchMessages}
            className="mt-4 px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition-all"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const currentMessages = activeTab === 'received' ? receivedMessages : sentMessages;
  const unreadCount = receivedMessages.filter(msg => !msg.read).length;

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-black mb-4">
            💬 Messages
          </h1>
          <p className="text-xl text-black/80 mb-6">
            Manage your conversations with buyers and sellers
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-8">
          <div className="bg-white/20 backdrop-blur-sm rounded-lg p-1 flex">
            <button
              onClick={() => setActiveTab('received')}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 ${
                activeTab === 'received'
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg'
                  : 'text-black hover:bg-white/50'
              }`}
            >
              <span>📨</span>
              <span>Received</span>
              {unreadCount > 0 && (
                <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                  {unreadCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('sent')}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 flex items-center space-x-2 ${
                activeTab === 'sent'
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                  : 'text-black hover:bg-white/50'
              }`}
            >
              <span>📤</span>
              <span>Sent</span>
            </button>
          </div>
        </div>

        {/* Messages List */}
        {currentMessages.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">
              {activeTab === 'received' ? '📭' : '📤'}
            </div>
            <h3 className="text-2xl font-bold text-black mb-2">
              No {activeTab} messages
            </h3>
            <p className="text-black/60 mb-6">
              {activeTab === 'received' 
                ? "You haven't received any messages yet. Post some items to start getting inquiries!"
                : "You haven't sent any messages yet. Browse items and contact sellers to get started!"
              }
            </p>
            <button
              onClick={() => window.location.href = activeTab === 'received' ? '/post-item' : '/items'}
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all hover-lift"
            >
              {activeTab === 'received' ? 'Post an Item' : 'Browse Items'}
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {currentMessages.map((message) => (
              <MessageCard 
                key={message.id} 
                message={message} 
                type={activeTab}
              />
            ))}
          </div>
        )}

        {/* Stats */}
        {currentMessages.length > 0 && (
          <div className="mt-12 text-center">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-4 inline-block">
              <span className="text-black font-semibold">
                {currentMessages.length} {activeTab} message{currentMessages.length !== 1 ? 's' : ''}
                {activeTab === 'received' && unreadCount > 0 && (
                  <span className="text-blue-600"> • {unreadCount} unread</span>
                )}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Messages;
