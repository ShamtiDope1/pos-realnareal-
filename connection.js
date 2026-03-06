const {Pool} = require('pg');


const dbConfig = {
host: 'localhost',
user: 'postgres',
password: 'sham',
port: 5432,
database: 'POS'
};


console.log('Connecting to PostgreSQL database:', dbConfig.database);

const pool = new Pool(dbConfig);

// Wrapper function for queries with logging
module.exports = async (text, params) => {
  try {
    console.log('Executing query:', text, 'with params:', params);
    const result = await pool.query(text, params);
    console.log('Query result rows:', result.rows);
    return result.rows;
  } catch (err) {
    console.error('Database error:', err);
    throw err; // This will still propagate to your route
  }
};

