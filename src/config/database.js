const mysql = require('mysql2/promise');
require('dotenv').config();

class Database {
    constructor() {
        this.pool = null;
    }

    async connect() {
        try {
            this.pool = mysql.createPool({
                host: process.env.DB_HOST,
                user: process.env.DB_USER,
                password: process.env.DB_PASSWORD,
                database: process.env.DB_NAME,
                port: process.env.DB_PORT,
                waitForConnections: true,
                connectionLimit: 10,
                queueLimit: 0
            });

            const connection = await this.pool.getConnection();
            console.log('Conectado a MySQL exitosamente');
            connection.release();
            return this.pool;
        } catch (error) {
            console.error('Error al conectar a MySQL:', error.message);
            throw error;
        }
    }

    getPool() {
        return this.pool;
    }
}

module.exports = new Database();