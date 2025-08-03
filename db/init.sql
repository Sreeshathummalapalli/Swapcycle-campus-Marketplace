
-- SwapCycle Database Schema
-- PostgreSQL initialization script

-- Create database (run this separately if needed)
-- CREATE DATABASE swapcycle;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Items table
CREATE TABLE IF NOT EXISTS items (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
    title VARCHAR(100) NOT NULL,
    description TEXT,
    category VARCHAR(50) NOT NULL,
    price DECIMAL(10,2),
    item_type VARCHAR(20) NOT NULL CHECK (item_type IN ('sell', 'rent', 'swap')),
    status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'sold', 'rented', 'swapped')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample data
INSERT INTO users (username, email, password_hash) VALUES
('john_doe', 'john@example.com', '$2b$10$dummy_hash_for_testing'),
('jane_smith', 'jane@example.com', '$2b$10$dummy_hash_for_testing'),
('mike_wilson', 'mike@example.com', '$2b$10$dummy_hash_for_testing');

INSERT INTO items (user_id, title, description, category, price, item_type) VALUES
(1, 'Calculus Textbook', 'Calculus: Early Transcendentals, 8th Edition. Used but in good condition.', 'Books', 2500.00, 'sale'),
(1, 'Bike for Rent', 'Mountain bike available for weekly rental. Perfect for campus transportation.', 'Transportation', 1500.00, 'rent'),
(2, 'Gaming Laptop', 'Gaming laptop with RTX 3060. Looking to swap for a MacBook.', 'Electronics', NULL, 'swap'),
(2, 'Coffee Maker', 'Small coffee maker, perfect for dorm room. Selling cheap.', 'Appliances', 2000.00, 'sale'),
(3, 'Basketball', 'Indoor/outdoor basketball. Good condition.', 'Sports', 1000.00, 'sale'),
(3, 'Desk Chair', 'Ergonomic office chair. Available for monthly rental.', 'Furniture', 3000.00, 'rent');