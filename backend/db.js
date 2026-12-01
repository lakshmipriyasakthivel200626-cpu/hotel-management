const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'hotel_management',
    password: 'Laks@2006',
    port: 5432,
});

module.exports = pool;