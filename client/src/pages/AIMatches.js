import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import ItemCard from '../components/ItemCard';

const AIMatches = () => {
  const [matches, setMatches] = useState([]);
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('matches');

  const AI_API_URL = process.env.REACT_APP_AI_API_URL || 'http://localhost:8000';

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch AI matches
      console.log('Fetching matches from:', `${AI_API_URL}/ai/match`);
      const matchesResponse = await axios.get(`${AI_API_URL}/ai/match`);
      setMatches(matchesResponse.data.matches || []);

      // Fetch reminders
      console.log('Fetching reminders from:', `${AI_API_URL}/ai/reminder`);
      const remindersResponse = await axios.get(`${AI_API_URL}/ai/reminder`);
      setReminders(remindersResponse.data.reminders || []);

    } catch (err) {
      console.error('Error fetching AI data:', err);
      if (err.code === 'ECONNREFUSED' || err.message.includes('Network Error')) {
        setError('AI Agent is not running. Please start the AI agent on port 8000.');
      } else if (err.response) {
        setError(`AI Agent error: ${err.response.status} - ${err.response.data?.message || 'Unknown error'}`);
      } else {
        setError('Failed to load AI recommendations. Check if AI agent is running.');
      }
    } finally {
      setLoading(false);
    }
  }, [AI_API_URL]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-black text-lg">Loading AI recommendations...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-400 text-6xl mb-4">⚠️</div>
          <p className="text-black text-lg mb-4">{error}</p>
          <button 
            onClick={fetchData}
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-200"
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
            AI Recommendations
          </h1>
          <p className="text-black/60 text-lg">
            Discover personalized matches and track your rentals
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="flex justify-center space-x-4">
            <button
              onClick={() => setActiveTab('matches')}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                activeTab === 'matches'
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg'
                  : 'bg-white/90 text-black hover:bg-white'
              }`}
            >
              Recommended Matches ({matches.length})
            </button>
            <button
              onClick={() => setActiveTab('reminders')}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                activeTab === 'reminders'
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg'
                  : 'bg-white/90 text-black hover:bg-white'
              }`}
            >
              Rental Reminders ({reminders.length})
            </button>
          </div>
        </div>

        {/* Content */}
        {activeTab === 'matches' ? (
          <div>
            <div className="mb-8 text-center">
              <h2 className="text-2xl font-bold text-black mb-2">
                Recommended for You
              </h2>
              <p className="text-black/60">
                Based on your preferences and browsing history
              </p>
            </div>

            {matches.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">🤖</div>
                <h3 className="text-2xl font-bold text-black mb-2">No recommendations yet</h3>
                <p className="text-black/60">Try posting an item or browsing more!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {matches.map((item) => (
                  <ItemCard key={item.id} item={item} showMatchScore={true} />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div>
            <div className="mb-8 text-center">
              <h2 className="text-2xl font-bold text-black mb-2">
                Rental Reminders
              </h2>
              <p className="text-black/60">
                Items that need to be returned soon
              </p>
            </div>

            {reminders.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">📅</div>
                <h3 className="text-2xl font-bold text-black mb-2">No rental reminders</h3>
                <p className="text-black/60">You're all caught up!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {reminders.map((item) => (
                  <div key={item.id} className="glass rounded-xl p-6 border border-white/20">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-black mb-2">
                          {item.title}
                        </h3>
                        <p className="text-black/80 text-sm">
                          {item.description}
                        </p>
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-blue-500 to-cyan-500 text-white">
                        {item.category}
                      </span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-4">
                        <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                          <span className="text-white text-sm font-bold">
                            {item.seller_name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <span className="text-black/80 text-sm">{item.seller_name}</span>
                      </div>
                      
                      <div className="text-right">
                        <div className={`text-sm font-medium ${
                          item.days_left <= 3 ? 'text-red-600' : 'text-yellow-600'
                        }`}>
                          {item.days_left <= 0 
                            ? 'Overdue!' 
                            : `Due in ${item.days_left} days`
                          }
                        </div>
                        <div className="text-xs text-black/60">
                          Return by: {item.rental_end}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AIMatches; 