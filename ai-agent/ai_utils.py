# AI utility functions for SwapCycle
# This file contains helper functions for the AI agent

import random
from typing import List, Dict, Any

def calculate_match_score(user_preferences: Dict[str, Any], item: Dict[str, Any]) -> float:
    """
    Calculate a match score between user preferences and an item.
    This is a dummy implementation.
    """
    score = 0.5  # Base score
    
    # Simulate preference matching
    if user_preferences.get('category') == item.get('category'):
        score += 0.3
    
    if user_preferences.get('item_type') == item.get('item_type'):
        score += 0.2
    
    # Add some randomness to make it more realistic
    score += random.uniform(-0.1, 0.1)
    
    return max(0.0, min(1.0, score))

def get_user_preferences(user_id: int) -> Dict[str, Any]:
    """
    Get user preferences from database.
    This is a dummy implementation.
    """
    # In a real app, this would query the database
    preferences = {
        'category': random.choice(['Books', 'Electronics', 'Sports', 'Appliances']),
        'item_type': random.choice(['sell', 'rent', 'swap']),
        'max_price': random.randint(50, 200)
    }
    return preferences

def filter_items_by_preferences(items: List[Dict], preferences: Dict[str, Any]) -> List[Dict]:
    """
    Filter items based on user preferences.
    """
    filtered_items = []
    
    for item in items:
        # Basic filtering logic
        if preferences.get('category') and item.get('category') != preferences.get('category'):
            continue
            
        if preferences.get('item_type') and item.get('item_type') != preferences.get('item_type'):
            continue
            
        if preferences.get('max_price') and item.get('price') and item.get('price') > preferences.get('max_price'):
            continue
            
        filtered_items.append(item)
    
    return filtered_items

def generate_reminder_message(item: Dict[str, Any], days_until_due: int) -> str:
    """
    Generate a reminder message for an item.
    """
    if days_until_due <= 0:
        return f"⚠️ {item['title']} is overdue! Please return it immediately."
    elif days_until_due <= 3:
        return f"🚨 {item['title']} is due in {days_until_due} days. Don't forget to return it!"
    else:
        return f"📅 {item['title']} is due in {days_until_due} days."