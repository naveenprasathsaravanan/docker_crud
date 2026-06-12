require('dotenv').config();
const mysql = require('mysql2');

const db = mysql.createPool({
    host: process.env.db_host,
    user: process.env.db_user,
    password: process.env.db_password,
    database: process.env.db_name,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

console.log("Database pool created");
module.exports = db;