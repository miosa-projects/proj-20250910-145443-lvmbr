const { Pool } = require('pg');
const config = require('config');
const { db } = config.get('db');

const pool = new Pool(db);

module.exports = { pool };