const database = require('../config/database');

class ProductoModel {
    constructor() {
        this.table = 'productos';
    }

    async obtenerTodos() {
        try {
            const pool = database.getPool();
            const [rows] = await pool.query(`SELECT * FROM ${this.table}`);
            return rows;
        } catch (error) {
            throw new Error('Error al obtener productos: ' + error.message);
        }
    }

    async obtenerPorId(id) {
        try {
            const pool = database.getPool();
            const [rows] = await pool.query(
                `SELECT * FROM ${this.table} WHERE id = ?`,
                [id]
            );
            return rows[0];
        } catch (error) {
            throw new Error('Error al obtener producto: ' + error.message);
        }
    }

    async crear(datos) {
        try {
            const pool = database.getPool();
            const { nombre, descripcion, precio, stock } = datos;
            const [result] = await pool.query(
                `INSERT INTO ${this.table} (nombre, descripcion, precio, stock) VALUES (?, ?, ?, ?)`,
                [nombre, descripcion, precio, stock]
            );
            return {
                id: result.insertId,
                ...datos
            };
        } catch (error) {
            throw new Error('Error al crear producto: ' + error.message);
        }
    }

    async actualizar(id, datos) {
        try {
            const pool = database.getPool();
            const { nombre, descripcion, precio, stock } = datos;
            const [result] = await pool.query(
                `UPDATE ${this.table} SET nombre = ?, descripcion = ?, precio = ?, stock = ? WHERE id = ?`,
                [nombre, descripcion, precio, stock, id]
            );
            return result.affectedRows > 0;
        } catch (error) {
            throw new Error('Error al actualizar producto: ' + error.message);
        }
    }

    async eliminar(id) {
        try {
            const pool = database.getPool();
            const [result] = await pool.query(
                `DELETE FROM ${this.table} WHERE id = ?`,
                [id]
            );
            return result.affectedRows > 0;
        } catch (error) {
            throw new Error('Error al eliminar producto: ' + error.message);
        }
    }
}

module.exports = ProductoModel;