require('dotenv').config({ path: '../dev.env' });
const pool = require('./models/db');

console.log('🔍 Testing database connection...');

pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('❌ Database connection failed:', err);
    process.exit(1);
  } else {
    console.log('✅ Database connected successfully!');
    console.log('Current time:', res.rows[0].now);
    
    // Test if our tables exist
    pool.query('SELECT * FROM users LIMIT 1', (err, res) => {
      if (err) {
        console.error('❌ Users table not found:', err.message);
      } else {
        console.log('✅ Users table exists and accessible');
      }
      
      pool.query('SELECT * FROM items LIMIT 1', (err, res) => {
        if (err) {
          console.error('❌ Items table not found:', err.message);
        } else {
          console.log('✅ Items table exists and accessible');
        }
        
        pool.end();
        console.log('🎉 Database test completed!');
      });
    });
  }
}); 