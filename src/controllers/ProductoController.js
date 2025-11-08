const ProductoModel = require('../models/ProductoModel');

class ProductoController {
    constructor() {
        this.productoModel = new ProductoModel();
    }

    async obtenerTodos(req, res) {
        try {
            const productos = await this.productoModel.obtenerTodos();
            res.status(200).json({
                success: true,
                mensaje: 'Productos obtenidos correctamente',
                data: productos
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                mensaje: 'Error al obtener productos',
                error: error.message
            });
        }
    }

    async obtenerPorId(req, res) {
        try {
            const { id } = req.params;
            const producto = await this.productoModel.obtenerPorId(id);
            
            if (!producto) {
                return res.status(404).json({
                    success: false,
                    mensaje: 'Producto no encontrado'
                });
            }

            res.status(200).json({
                success: true,
                mensaje: 'Producto encontrado',
                data: producto
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                mensaje: 'Error al obtener producto',
                error: error.message
            });
        }
    }

    async crear(req, res) {
        try {
            const { nombre, descripcion, precio, stock } = req.body;

            if (!nombre || !precio) {
                return res.status(400).json({
                    success: false,
                    mensaje: 'Nombre y precio son obligatorios'
                });
            }

            const nuevoProducto = await this.productoModel.crear({
                nombre,
                descripcion,
                precio,
                stock: stock || 0
            });

            res.status(201).json({
                success: true,
                mensaje: 'Producto creado exitosamente',
                data: nuevoProducto
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                mensaje: 'Error al crear producto',
                error: error.message
            });
        }
    }

    async actualizar(req, res) {
        try {
            const { id } = req.params;
            const { nombre, descripcion, precio, stock } = req.body;

            const productoExiste = await this.productoModel.obtenerPorId(id);
            if (!productoExiste) {
                return res.status(404).json({
                    success: false,
                    mensaje: 'Producto no encontrado'
                });
            }

            const actualizado = await this.productoModel.actualizar(id, {
                nombre,
                descripcion,
                precio,
                stock
            });

            if (actualizado) {
                res.status(200).json({
                    success: true,
                    mensaje: 'Producto actualizado exitosamente'
                });
            }
        } catch (error) {
            res.status(500).json({
                success: false,
                mensaje: 'Error al actualizar producto',
                error: error.message
            });
        }
    }

    async eliminar(req, res) {
        try {
            const { id } = req.params;

            const productoExiste = await this.productoModel.obtenerPorId(id);
            if (!productoExiste) {
                return res.status(404).json({
                    success: false,
                    mensaje: 'Producto no encontrado'
                });
            }

            const eliminado = await this.productoModel.eliminar(id);
            if (eliminado) {
                res.status(200).json({
                    success: true,
                    mensaje: 'Producto eliminado exitosamente'
                });
            }
        } catch (error) {
            res.status(500).json({
                success: false,
                mensaje: 'Error al eliminar producto',
                error: error.message
            });
        }
    }
}

module.exports = ProductoController;